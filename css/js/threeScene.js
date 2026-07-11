// ==========================================
// THREE.JS - MEDICAL NETWORK BACKGROUND
// ==========================================

(function() {

    const container = document.getElementById('three-bg');
    if (!container) return;

    // Scene Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.set(0, 0, 30);

    const renderer = new THREE.WebGLRenderer({ 
        alpha: true, 
        antialias: true 
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    container.appendChild(renderer.domElement);

    // Particles
    const particlesGeometry = new THREE.BufferGeometry();
    const count = 1200;
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    for (let i = 0; i < count * 3; i++) {
        positions[i] = (Math.random() - 0.5) * 60;
        colors[i] = Math.random() > 0.5 ? 0 : 0.83; // Cyanish tint
        if (i % 3 === 1) colors[i] = 0.83; // G
        if (i % 3 === 2) colors[i] = 1.0;  // B
    }

    particlesGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particlesGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    const particlesMaterial = new THREE.PointsMaterial({
        size: 0.15,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending,
        vertexColors: true,
    });

    const particlesMesh = new THREE.Points(particlesGeometry, particlesMaterial);
    scene.add(particlesMesh);

    // Connecting Lines
    const linesGeometry = new THREE.BufferGeometry();
    const linePositions = [];
    const posArray = particlesGeometry.attributes.position.array;

    for (let i = 0; i < count; i++) {
        for (let j = i + 1; j < count; j++) {
            const dx = posArray[i*3] - posArray[j*3];
            const dy = posArray[i*3+1] - posArray[j*3+1];
            const dz = posArray[i*3+2] - posArray[j*3+2];
            const dist = Math.sqrt(dx*dx + dy*dy + dz*dz);
            if (dist < 5) {
                linePositions.push(posArray[i*3], posArray[i*3+1], posArray[i*3+2]);
                linePositions.push(posArray[j*3], posArray[j*3+1], posArray[j*3+2]);
            }
        }
    }

    linesGeometry.setAttribute('position', new THREE.Float32BufferAttribute(linePositions, 3));
    const linesMaterial = new THREE.LineBasicMaterial({
        color: 0x00D4FF,
        transparent: true,
        opacity: 0.15,
        blending: THREE.AdditiveBlending,
    });
    const linesMesh = new THREE.LineSegments(linesGeometry, linesMaterial);
    scene.add(linesMesh);

    // Animation Loop
    let mouseX = 0, mouseY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth - 0.5) * 0.5;
        mouseY = (e.clientY / window.innerHeight - 0.5) * 0.5;
    });

    function animate() {
        requestAnimationFrame(animate);

        particlesMesh.rotation.x += 0.0002;
        particlesMesh.rotation.y += 0.0005;

        linesMesh.rotation.x = particlesMesh.rotation.x;
        linesMesh.rotation.y = particlesMesh.rotation.y;

        // Parallax follow mouse
        particlesMesh.position.x = mouseX * 1.5;
        particlesMesh.position.y = -mouseY * 1.5;
        linesMesh.position.x = mouseX * 1.5;
        linesMesh.position.y = -mouseY * 1.5;

        renderer.render(scene, camera);
    }

    animate();

    // Resize Handler
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });

})();