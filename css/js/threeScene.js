/*==========================================================
    MEDIX LUX
    THREE.JS SCENE
    PART 1
==========================================================*/

//----------------------------------------------------------
// Scene
//----------------------------------------------------------

const scene = new THREE.Scene();

scene.fog = new THREE.FogExp2(
    0x04070C,
    0.03
);

//----------------------------------------------------------
// Camera
//----------------------------------------------------------

const camera = new THREE.PerspectiveCamera(
    60,
    window.innerWidth / window.innerHeight,
    0.1,
    1000
);

camera.position.set(0,0,18);

//----------------------------------------------------------
// Renderer
//----------------------------------------------------------

const renderer = new THREE.WebGLRenderer({

    alpha:true,

    antialias:true,

    powerPreference:"high-performance"

});

renderer.setPixelRatio(
    Math.min(window.devicePixelRatio,2)
);

renderer.setSize(
    window.innerWidth,
    window.innerHeight
);

renderer.outputEncoding =
THREE.sRGBEncoding;

renderer.domElement.style.position="fixed";

renderer.domElement.style.top="0";

renderer.domElement.style.left="0";

renderer.domElement.style.zIndex="-2";

renderer.domElement.style.pointerEvents="none";

document.body.prepend(
    renderer.domElement
);

//----------------------------------------------------------
// Lights
//----------------------------------------------------------

const ambientLight =
new THREE.AmbientLight(
    0x00D4FF,
    1.8
);

scene.add(ambientLight);

const pointLight =
new THREE.PointLight(
    0xffffff,
    2,
    120
);

pointLight.position.set(
    10,
    12,
    12
);

scene.add(pointLight);

const pointLight2 =
new THREE.PointLight(
    0x00D4FF,
    1.5,
    100
);

pointLight2.position.set(
    -12,
    -8,
    8
);

scene.add(pointLight2);

//----------------------------------------------------------
// Materials
//----------------------------------------------------------

const cyanMaterial =
new THREE.MeshPhysicalMaterial({

    color:0x00D4FF,

    emissive:0x00D4FF,

    emissiveIntensity:2,

    roughness:.15,

    metalness:.8,

    transmission:.25,

    transparent:true

});

const whiteMaterial =
new THREE.MeshPhysicalMaterial({

    color:0xffffff,

    emissive:0xffffff,

    emissiveIntensity:.5,

    roughness:.1,

    metalness:.7

});

//----------------------------------------------------------
// DNA HELIX
//----------------------------------------------------------

const dnaGroup =
new THREE.Group();

scene.add(dnaGroup);

const atomGeometry =
new THREE.SphereGeometry(
    .09,
    20,
    20
);

const helixRadius = 1.3;

const helixHeight = .14;

const turns = 180;

for(let i=0;i<turns;i++){

    const angle = i*.33;

    const y=(i-turns/2)*helixHeight;

    const x1=Math.cos(angle)*helixRadius;

    const z1=Math.sin(angle)*helixRadius;

    const x2=Math.cos(angle+Math.PI)*helixRadius;

    const z2=Math.sin(angle+Math.PI)*helixRadius;

    //---------------------------------------

    const atom1 =
    new THREE.Mesh(
        atomGeometry,
        cyanMaterial
    );

    atom1.position.set(
        x1,
        y,
        z1
    );

    dnaGroup.add(atom1);

    //---------------------------------------

    const atom2 =
    new THREE.Mesh(
        atomGeometry,
        whiteMaterial
    );

    atom2.position.set(
        x2,
        y,
        z2
    );

    dnaGroup.add(atom2);

    //---------------------------------------
    // DNA Bond
    //---------------------------------------

    const distance =
    atom1.position.distanceTo(
        atom2.position
    );

    const bond =
    new THREE.Mesh(

        new THREE.CylinderGeometry(
            .015,
            .015,
            distance,
            10
        ),

        new THREE.MeshBasicMaterial({

            color:0x00D4FF

        })

    );

    bond.position.copy(atom1.position);

    bond.position.lerp(
        atom2.position,
        .5
    );

    bond.lookAt(atom2.position);

    bond.rotateX(Math.PI/2);

    dnaGroup.add(bond);

}

dnaGroup.position.set(
    -6,
    0,
    -6
);

//----------------------------------------------------------
// Floating Halo
//----------------------------------------------------------

const haloGroup =
new THREE.Group();

scene.add(haloGroup);

for(let i=0;i<4;i++){

    const ring =
    new THREE.Mesh(

        new THREE.TorusGeometry(

            2.5+i*.5,

            .03,

            20,

            150

        ),

        new THREE.MeshBasicMaterial({

            color:0x00D4FF,

            transparent:true,

            opacity:.45,

            wireframe:true

        })

    );

    ring.rotation.x=Math.PI/2;

    haloGroup.add(ring);

}

haloGroup.position.set(
    -6,
    0,
    -6
);
/*==========================================================
        PART 2
        STARFIELD + MEDICAL OBJECTS
==========================================================*/

//----------------------------------------------------------
// STARFIELD
//----------------------------------------------------------

const starGeometry = new THREE.BufferGeometry();

const starVertices = [];

for (let i = 0; i < 5000; i++) {

    starVertices.push(

        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 250,
        (Math.random() - 0.5) * 250

    );

}

starGeometry.setAttribute(

    "position",

    new THREE.Float32BufferAttribute(

        starVertices,

        3

    )

);

const starMaterial = new THREE.PointsMaterial({

    color:0xffffff,

    size:0.22,

    transparent:true,

    opacity:.85

});

const stars = new THREE.Points(

    starGeometry,

    starMaterial

);

scene.add(stars);

//----------------------------------------------------------
// MEDICAL CROSS
//----------------------------------------------------------

const medicalCross = new THREE.Group();

const crossMaterial = new THREE.MeshPhysicalMaterial({

    color:0xffffff,

    emissive:0x00D4FF,

    emissiveIntensity:2,

    roughness:.15,

    metalness:.9

});

const verticalBar = new THREE.Mesh(

    new THREE.BoxGeometry(

        .45,
        3,
        .45

    ),

    crossMaterial

);

const horizontalBar = new THREE.Mesh(

    new THREE.BoxGeometry(

        3,
        .45,
        .45

    ),

    crossMaterial

);

medicalCross.add(verticalBar);

medicalCross.add(horizontalBar);

medicalCross.position.set(

    6,
    2,
    -7

);

scene.add(medicalCross);

//----------------------------------------------------------
// ENERGY ORBS
//----------------------------------------------------------

const orbGroup = new THREE.Group();

scene.add(orbGroup);

const orbGeometry = new THREE.SphereGeometry(.15,20,20);

for(let i=0;i<30;i++){

    const orb = new THREE.Mesh(

        orbGeometry,

        new THREE.MeshStandardMaterial({

            color:0x00D4FF,

            emissive:0x00D4FF,

            emissiveIntensity:3,

            transparent:true,

            opacity:.9

        })

    );

    orb.position.set(

        (Math.random()-.5)*35,

        (Math.random()-.5)*20,

        (Math.random()-.5)*20

    );

    orb.userData.speed =

        Math.random()*.02+.004;

    orb.userData.offset =

        Math.random()*Math.PI*2;

    orbGroup.add(orb);

}

//----------------------------------------------------------
// FLOATING MEDICAL PARTICLES
//----------------------------------------------------------

const particleGroup = new THREE.Group();

scene.add(particleGroup);

const particleGeometry =

new THREE.SphereGeometry(

    .04,
    10,
    10

);

for(let i=0;i<220;i++){

    const particle = new THREE.Mesh(

        particleGeometry,

        new THREE.MeshBasicMaterial({

            color:0x00D4FF,

            transparent:true,

            opacity:.7

        })

    );

    particle.position.set(

        (Math.random()-.5)*50,

        (Math.random()-.5)*25,

        (Math.random()-.5)*25

    );

    particle.userData.speed =

        Math.random()*.01+.002;

    particleGroup.add(particle);

}

//----------------------------------------------------------
// SATELLITE RINGS
//----------------------------------------------------------

const satelliteGroup = new THREE.Group();

scene.add(satelliteGroup);

for(let i=0;i<6;i++){

    const ring = new THREE.Mesh(

        new THREE.TorusGeometry(

            1.8+i*.45,

            .02,

            16,

            120

        ),

        new THREE.MeshBasicMaterial({

            color:0x00D4FF,

            transparent:true,

            opacity:.35,

            wireframe:true

        })

    );

    ring.rotation.x=Math.PI/2;

    ring.rotation.y=i*.5;

    satelliteGroup.add(ring);

}

satelliteGroup.position.set(

    6,

    2,

    -7

);

//----------------------------------------------------------
// GLOWING ENERGY CORE
//----------------------------------------------------------

const core = new THREE.Mesh(

    new THREE.IcosahedronGeometry(

        .5,
        1

    ),

    new THREE.MeshStandardMaterial({

        color:0xffffff,

        emissive:0x00D4FF,

        emissiveIntensity:3,

        metalness:.9,

        roughness:.1

    })

);

core.position.set(

    0,

    -2,

    -5

);

scene.add(core);

//----------------------------------------------------------
// BACKGROUND AMBIENT GLOW
//----------------------------------------------------------

const glow = new THREE.PointLight(

    0x00D4FF,

    4,

    100

);

glow.position.set(

    0,

    0,

    15

);

scene.add(glow);

//----------------------------------------------------------
// CLOCK
//----------------------------------------------------------

const clock = new THREE.Clock();
/*==========================================================
        PART 3
        ANIMATION ENGINE
==========================================================*/

//----------------------------------------------------------
// Mouse Interaction
//----------------------------------------------------------

const mouse = {
    x: 0,
    y: 0
};

window.addEventListener("mousemove", (event) => {

    mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
    mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;

});

//----------------------------------------------------------
// Floating Motion Helper
//----------------------------------------------------------

function floatingMotion(object, speed, distance) {

    object.position.y += Math.sin(clock.elapsedTime * speed) * distance;

}

//----------------------------------------------------------
// Animation Loop
//----------------------------------------------------------

function animate() {

    requestAnimationFrame(animate);

    const elapsed = clock.getElapsedTime();

    /*==============================
            CAMERA
    ==============================*/

    camera.position.x += (mouse.x * 2.5 - camera.position.x) * 0.03;

    camera.position.y += (mouse.y * 1.5 - camera.position.y) * 0.03;

    camera.lookAt(scene.position);

    /*==============================
            DNA
    ==============================*/

    dnaGroup.rotation.y += 0.006;

    dnaGroup.rotation.z =
        Math.sin(elapsed * .8) * .15;

    dnaGroup.position.y =
        Math.sin(elapsed * .8) * .5;

    /*==============================
            HALO
    ==============================*/

    haloGroup.rotation.z += .003;

    haloGroup.rotation.y += .002;

    haloGroup.scale.setScalar(

        1 + Math.sin(elapsed * 2) * .03

    );

    /*==============================
            STARS
    ==============================*/

    stars.rotation.y += .00025;

    stars.rotation.x += .00005;

    /*==============================
        MEDICAL CROSS
    ==============================*/

    medicalCross.rotation.y += .004;

    medicalCross.rotation.x =
        Math.sin(elapsed) * .2;

    medicalCross.position.y =
        2 + Math.sin(elapsed * 1.4) * .4;

    /*==============================
            CORE
    ==============================*/

    core.rotation.x += .01;

    core.rotation.y += .008;

    const pulse =

        1 + Math.sin(elapsed * 3) * .12;

    core.scale.set(

        pulse,

        pulse,

        pulse

    );

    /*==============================
        SATELLITE RINGS
    ==============================*/

    satelliteGroup.rotation.z += .004;

    satelliteGroup.rotation.y += .002;

    /*==============================
            ORBS
    ==============================*/

    orbGroup.children.forEach((orb, index) => {

        orb.position.y +=

            Math.sin(

                elapsed * orb.userData.speed * 40 +

                orb.userData.offset

            ) * .015;

        orb.rotation.x += .01;

        orb.rotation.y += .01;

    });

    /*==============================
            PARTICLES
    ==============================*/

    particleGroup.children.forEach((particle, index) => {

        particle.position.y += particle.userData.speed;

        particle.position.x +=

            Math.sin(

                elapsed +

                index

            ) * .002;

        if (particle.position.y > 15) {

            particle.position.y = -15;

        }

    });

    /*==============================
        LIGHT ANIMATION
    ==============================*/

    pointLight.intensity =

        2 + Math.sin(elapsed * 2) * .4;

    pointLight2.intensity =

        1.5 + Math.cos(elapsed * 2) * .3;

    glow.intensity =

        4 + Math.sin(elapsed * 2.5);

    /*==============================
        RENDER
    ==============================*/

    renderer.render(

        scene,

        camera

    );

}

animate();

/*==========================================================
        WINDOW RESIZE
==========================================================*/

window.addEventListener("resize", () => {

    camera.aspect =

        window.innerWidth /

        window.innerHeight;

    camera.updateProjectionMatrix();

    renderer.setSize(

        window.innerWidth,

        window.innerHeight

    );

});

/*==========================================================
        PERFORMANCE
==========================================================*/

renderer.setAnimationLoop(animate);