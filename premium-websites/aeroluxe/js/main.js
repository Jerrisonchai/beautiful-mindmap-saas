// Initialize Lenis for smooth scrolling
const lenis = new Lenis({
  duration: 1.2,
  easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)), // https://www.desmos.com/calculator/brs54l4xou
  direction: 'vertical',
  gestureDirection: 'vertical',
  smooth: true,
  mouseMultiplier: 1,
  smoothTouch: false,
  touchMultiplier: 2,
  infinite: false,
});

// Update ScrollTrigger to use Lenis's scroll updates (will setup in next step)
function raf(time) {
  lenis.raf(time);
  requestAnimationFrame(raf);
}

requestAnimationFrame(raf);

// Initialize Lucide Icons and GSAP Animations
// Three.js 3D Aircraft Animation
function initThreeJS() {
    const canvasContainer = document.getElementById('canvas-container');
    if (!canvasContainer) return;

    const scene = new THREE.Scene();

    // Add Fog for depth
    scene.fog = new THREE.FogExp2(0x1E3A5F, 0.002);

    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    camera.position.z = 15;
    camera.position.y = 2;

    const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    canvasContainer.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 0.8);
    directionalLight.position.set(10, 20, 10);
    scene.add(directionalLight);

    // Procedural Aircraft Group
    const aircraftGroup = new THREE.Group();

    // Material
    const jetMaterial = new THREE.MeshStandardMaterial({
        color: 0xffffff,
        metalness: 0.1,
        roughness: 0.2
    });

    // Fuselage
    const fuselageGeometry = new THREE.CylinderGeometry(0.5, 0.5, 6, 32);
    fuselageGeometry.rotateZ(Math.PI / 2);
    const fuselage = new THREE.Mesh(fuselageGeometry, jetMaterial);

    // Nose
    const noseGeometry = new THREE.SphereGeometry(0.5, 32, 16);
    noseGeometry.scale(2, 1, 1);
    const nose = new THREE.Mesh(noseGeometry, jetMaterial);
    nose.position.x = 3;

    // Tail cone
    const tailConeGeometry = new THREE.ConeGeometry(0.5, 1.5, 32);
    tailConeGeometry.rotateZ(-Math.PI / 2);
    const tailCone = new THREE.Mesh(tailConeGeometry, jetMaterial);
    tailCone.position.x = -3.75;

    // Wings
    const wingShape = new THREE.Shape();
    wingShape.moveTo(0, 0);
    wingShape.lineTo(1.5, -3);
    wingShape.lineTo(0.5, -3);
    wingShape.lineTo(-1, 0);
    wingShape.lineTo(0, 0);

    const extrudeSettings = { depth: 0.1, bevelEnabled: true, bevelSegments: 2, steps: 1, bevelSize: 0.05, bevelThickness: 0.05 };
    const wingGeometry = new THREE.ExtrudeGeometry(wingShape, extrudeSettings);

    const rightWing = new THREE.Mesh(wingGeometry, jetMaterial);
    rightWing.rotation.x = Math.PI / 2;
    rightWing.position.set(0, -0.2, 0);

    const leftWing = new THREE.Mesh(wingGeometry, jetMaterial);
    leftWing.rotation.x = -Math.PI / 2;
    leftWing.position.set(0, -0.2, 0);
    // Adjust scale for left wing to mirror correctly
    leftWing.scale.z = -1;

    // Tail fin
    const finShape = new THREE.Shape();
    finShape.moveTo(0, 0);
    finShape.lineTo(-1, 1.5);
    finShape.lineTo(-1.5, 1.5);
    finShape.lineTo(-1.2, 0);
    finShape.lineTo(0, 0);

    const finGeometry = new THREE.ExtrudeGeometry(finShape, extrudeSettings);
    const tailFin = new THREE.Mesh(finGeometry, jetMaterial);
    tailFin.position.set(-3, 0.4, -0.05);

    aircraftGroup.add(fuselage, nose, tailCone, rightWing, leftWing, tailFin);

    // Position Aircraft
    aircraftGroup.position.set(-15, 0, 0);
    aircraftGroup.rotation.y = Math.PI / 6; // Angle slightly towards camera
    scene.add(aircraftGroup);

    // Procedural Clouds
    const cloudsGroup = new THREE.Group();
    const cloudMaterial = new THREE.MeshLambertMaterial({
        color: 0xffffff,
        transparent: true,
        opacity: 0.6
    });

    for(let i=0; i<30; i++) {
        const cloudGeometry = new THREE.SphereGeometry(Math.random() * 2 + 1, 16, 16);
        const cloud = new THREE.Mesh(cloudGeometry, cloudMaterial);

        // Random clustering to form larger clouds
        const cluster = new THREE.Group();
        cluster.add(cloud);

        for(let j=0; j<3; j++) {
            const puffGeo = new THREE.SphereGeometry(Math.random() * 1.5 + 0.5, 16, 16);
            const puff = new THREE.Mesh(puffGeo, cloudMaterial);
            puff.position.set(
                (Math.random() - 0.5) * 2,
                (Math.random() - 0.5) * 1,
                (Math.random() - 0.5) * 2
            );
            cluster.add(puff);
        }

        cluster.position.set(
            Math.random() * 100 - 50,
            Math.random() * 20 - 10,
            Math.random() * -50 - 10
        );
        cloudsGroup.add(cluster);
    }
    scene.add(cloudsGroup);

    // Animation Loop
    let time = 0;
    function animate() {
        requestAnimationFrame(animate);

        time += 0.01;

        // Aircraft motion
        aircraftGroup.position.x += 0.05;
        if(aircraftGroup.position.x > 20) {
            aircraftGroup.position.x = -20;
        }

        // Gentle bobbing
        aircraftGroup.position.y = Math.sin(time * 2) * 0.5;
        // Subtle banking
        aircraftGroup.rotation.z = Math.sin(time) * 0.1;

        // Cloud motion
        cloudsGroup.children.forEach(cloud => {
            cloud.position.x -= 0.02;
            if (cloud.position.x < -50) {
                cloud.position.x = 50;
            }
        });

        renderer.render(scene, camera);
    }
    animate();

    // Handle Resize
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
    });
}

document.addEventListener('DOMContentLoaded', () => {
    lucide.createIcons();
    initThreeJS();

    // GSAP Configuration
    gsap.registerPlugin(ScrollTrigger);

    // Sync Lenis scroll with GSAP ScrollTrigger
    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time)=>{
      lenis.raf(time * 1000);
    });

    gsap.ticker.lagSmoothing(0);

    // Navbar Transition on Scroll
    const navbar = document.querySelector('.navbar');
    if (navbar) {
        ScrollTrigger.create({
            start: 'top -50',
            end: 99999,
            toggleClass: {className: 'scrolled', targets: navbar}
        });
    }

    // Staggered Cards Animation
    const cards = gsap.utils.toArray('.card');
    if (cards.length > 0) {
        // Find containers of cards to trigger individually instead of all at once based on first card
        // Group cards by their parent container
        const containers = [...new Set(cards.map(c => c.parentElement))];

        containers.forEach(container => {
            const containerCards = Array.from(container.querySelectorAll('.card'));
            if (containerCards.length > 0) {
                gsap.fromTo(containerCards,
                    { autoAlpha: 0, y: 50 },
                    {
                        scrollTrigger: {
                            trigger: container,
                            start: 'top 85%',
                        },
                        autoAlpha: 1,
                        y: 0,
                        duration: 0.8,
                        stagger: 0.15,
                        ease: "power3.out"
                    }
                );
            }
        });
    }

    // Generic Fade-in elements
    const fadeElements = gsap.utils.toArray('.gsap-reveal:not(.card)');
    fadeElements.forEach((el) => {
        gsap.fromTo(el,
            { autoAlpha: 0, y: 30 },
            {
                scrollTrigger: {
                    trigger: el,
                    start: 'top 85%',
                    toggleActions: "play none none none"
                },
                autoAlpha: 1,
                y: 0,
                duration: 1,
                ease: "power2.out"
            }
        );
    });
});
