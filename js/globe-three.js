import * as THREE from '../three.js-master/build/three.module.js';

const shell = document.getElementById('tours-globe');
const mount = document.getElementById('three-globe');
const canvas = document.getElementById('globe-canvas');
const pinsLayer = document.getElementById('globe-pins');
const list = document.getElementById('globe-recommendations');
const kicker = document.getElementById('globe-panel-kicker');
const title = document.getElementById('globe-panel-title');
const text = document.getElementById('globe-panel-text');
const link = document.getElementById('globe-panel-link');

if (shell && mount && canvas && pinsLayer && list && window.THREE === undefined) {
    initThreeGlobe();
}

function initThreeGlobe() {
    const tours = window.TOURS || {};
    const prefs = window.MoodTripPreferences;
    const recommendedIds = ['1', '2', '3'];
    let selectedId = '';

    const destinations = [
        { id: '1', label: 'Paris', lat: 48.8566, lng: 2.3522 },
        { id: '2', label: 'Bali', lat: -8.3405, lng: 115.0920 },
        { id: '3', label: 'Tokyo', lat: 35.6762, lng: 139.6503 },
        { id: '10', label: 'Cricova', lat: 47.1389, lng: 28.8619 },
        { id: '20', label: 'Alpii Elvețieni', lat: 46.0207, lng: 7.7491 }
    ];

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0.15, 6.1);

    const renderer = new THREE.WebGLRenderer({
        canvas,
        antialias: true,
        alpha: true
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;

    const globe = new THREE.Group();
    scene.add(globe);

    const textureLoader = new THREE.TextureLoader();
    const dayMap = textureLoader.load('three.js-master/examples/textures/planets/earth_day_4096.jpg');
    const normalMap = textureLoader.load('three.js-master/examples/textures/planets/earth_normal_2048.jpg');
    const specularMap = textureLoader.load('three.js-master/examples/textures/planets/earth_specular_2048.jpg');
    const cloudsMap = textureLoader.load('three.js-master/examples/textures/planets/earth_clouds_1024.png');
    const lightsMap = textureLoader.load('three.js-master/examples/textures/planets/earth_lights_2048.png');

    dayMap.colorSpace = THREE.SRGBColorSpace;
    cloudsMap.colorSpace = THREE.SRGBColorSpace;
    lightsMap.colorSpace = THREE.SRGBColorSpace;

    const earthMaterial = new THREE.MeshPhongMaterial({
        map: dayMap,
        normalMap,
        normalScale: new THREE.Vector2(0.55, 0.55),
        specularMap,
        specular: new THREE.Color(0x255f8f),
        shininess: 18
    });
    const earth = new THREE.Mesh(new THREE.SphereGeometry(2, 96, 96), earthMaterial);
    globe.add(earth);

    const nightLights = new THREE.Mesh(
        new THREE.SphereGeometry(2.006, 96, 96),
        new THREE.MeshBasicMaterial({
            map: lightsMap,
            transparent: true,
            opacity: 0.55,
            blending: THREE.AdditiveBlending,
            depthWrite: false
        })
    );
    globe.add(nightLights);

    const atmosphere = new THREE.Mesh(
        new THREE.SphereGeometry(2.045, 96, 96),
        new THREE.MeshBasicMaterial({
            color: 0x7bd8ff,
            transparent: true,
            opacity: 0.14,
            blending: THREE.AdditiveBlending
        })
    );
    globe.add(atmosphere);

    const clouds = new THREE.Mesh(
        new THREE.SphereGeometry(2.055, 96, 96),
        new THREE.MeshLambertMaterial({
            map: cloudsMap,
            transparent: true,
            opacity: 0.36,
            depthWrite: false
        })
    );
    globe.add(clouds);

    scene.add(new THREE.AmbientLight(0xffffff, 1.05));
    const sun = new THREE.DirectionalLight(0xffffff, 2.2);
    sun.position.set(-3.5, 4.2, 6);
    scene.add(sun);
    const rim = new THREE.DirectionalLight(0x8ed8ff, 1.2);
    rim.position.set(4, -1, -3);
    scene.add(rim);

    let isDragging = false;
    let lastPointer = { x: 0, y: 0 };
    let autoRotate = true;

    const pinObjects = destinations.map(destination => {
        const point = latLngToVector3(destination.lat, destination.lng, 2.08);
        const marker = new THREE.Object3D();
        marker.position.copy(point);
        globe.add(marker);

        const button = document.createElement('button');
        button.type = 'button';
        button.className = 'globe-pin';
        button.dataset.tourId = destination.id;
        button.setAttribute('aria-label', destination.label);
        button.innerHTML = '<span></span>';
        button.addEventListener('click', () => showTour(destination.id));
        pinsLayer.appendChild(button);

        return { ...destination, marker, button };
    });

    function getTour(id) {
        return tours[id] || tours.default || {};
    }

    function renderRecommendations(ids = recommendedIds) {
        list.innerHTML = '';
        ids.forEach(id => {
            const tour = getTour(id);
            const copy = prefs.getTourCopy(id, tour);
            const item = document.createElement('a');
            item.className = 'globe-rec-card';
            item.href = `tour-details.php?id=${encodeURIComponent(id)}`;

            const img = document.createElement('img');
            img.src = tour.image;
            img.alt = copy.title || tour.title;
            img.loading = 'lazy';

            const body = document.createElement('span');
            const name = document.createElement('strong');
            name.textContent = copy.title || tour.title;
            const meta = document.createElement('span');
            meta.textContent = `${copy.cardLocation || tour.location} · ${prefs.formatCurrency(tour.price)}`;

            body.append(name, meta);
            item.append(img, body);
            list.appendChild(item);
        });
    }

    function showRecommendations() {
        selectedId = '';
        pinObjects.forEach(pin => pin.button.classList.remove('active'));
        kicker.textContent = prefs.t('home.globeRecommended');
        title.textContent = prefs.t('home.globeTitle');
        text.textContent = prefs.t('home.globeText');
        link.href = 'tours.php';
        link.textContent = prefs.t('common.seeAllTours');
        renderRecommendations(recommendedIds);
    }

    function showTour(id) {
        const tour = getTour(id);
        const copy = prefs.getTourCopy(id, tour);
        selectedId = id;
        pinObjects.forEach(pin => pin.button.classList.toggle('active', pin.id === id));
        kicker.textContent = prefs.t('home.globeSelected');
        title.textContent = copy.title || tour.title;
        text.textContent = copy.description || tour.description?.[0] || '';
        link.href = `tour-details.php?id=${encodeURIComponent(id)}`;
        link.textContent = prefs.t('common.details');
        renderRecommendations([id]);
    }

    function resize() {
        const rect = mount.getBoundingClientRect();
        const size = Math.max(280, Math.min(rect.width, rect.height || rect.width));
        renderer.setSize(size, size, false);
        camera.aspect = 1;
        camera.updateProjectionMatrix();
    }

    function updatePins() {
        const rect = canvas.getBoundingClientRect();
        const cameraWorld = new THREE.Vector3();
        camera.getWorldPosition(cameraWorld);

        pinObjects.forEach(pin => {
            const world = new THREE.Vector3();
            pin.marker.getWorldPosition(world);
            const normal = world.clone().normalize();
            const toCamera = cameraWorld.clone().sub(world).normalize();
            const visible = normal.dot(toCamera) > 0.12;
            const projected = world.clone().project(camera);

            pin.button.style.left = `${((projected.x + 1) / 2) * rect.width}px`;
            pin.button.style.top = `${((-projected.y + 1) / 2) * rect.height}px`;
            pin.button.style.opacity = visible ? '1' : '0';
            pin.button.style.pointerEvents = visible ? 'auto' : 'none';
        });
    }

    function animate() {
        if (autoRotate) globe.rotation.y += 0.0032;
        clouds.rotation.y += 0.0009;
        nightLights.rotation.copy(earth.rotation);
        renderer.render(scene, camera);
        updatePins();
        requestAnimationFrame(animate);
    }

    canvas.addEventListener('pointerdown', event => {
        isDragging = true;
        autoRotate = false;
        lastPointer = { x: event.clientX, y: event.clientY };
        canvas.setPointerCapture?.(event.pointerId);
    });

    canvas.addEventListener('pointermove', event => {
        if (!isDragging) return;
        const deltaX = event.clientX - lastPointer.x;
        const deltaY = event.clientY - lastPointer.y;
        globe.rotation.y += deltaX * 0.006;
        globe.rotation.x += deltaY * 0.004;
        globe.rotation.x = THREE.MathUtils.clamp(globe.rotation.x, -0.75, 0.75);
        lastPointer = { x: event.clientX, y: event.clientY };
    });

    const stopDrag = () => {
        isDragging = false;
        window.setTimeout(() => {
            autoRotate = true;
        }, 1800);
    };

    canvas.addEventListener('pointerup', stopDrag);
    canvas.addEventListener('pointercancel', stopDrag);

    window.addEventListener('resize', resize);
    window.addEventListener('moodtrip:preferences-changed', () => {
        if (selectedId) showTour(selectedId);
        else showRecommendations();
    });

    resize();
    showRecommendations();
    animate();
}

function latLngToVector3(lat, lng, radius) {
    const phi = THREE.MathUtils.degToRad(90 - lat);
    const theta = THREE.MathUtils.degToRad(lng + 180);
    return new THREE.Vector3(
        -radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi),
        radius * Math.sin(phi) * Math.sin(theta)
    );
}
