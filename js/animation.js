// =========================================================
// FILE: js/animation.js
// Restored Original ThreeJS Network Particle Animation
// =========================================================

document.addEventListener("DOMContentLoaded", () => {
  const container = document.getElementById("canvas-container");
  if (!container) return;

  // Setup Scene
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(
    75,
    container.clientWidth / container.clientHeight,
    0.1,
    1000,
  );
  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true });

  renderer.setSize(container.clientWidth, container.clientHeight);
  renderer.setPixelRatio(window.devicePixelRatio);
  container.appendChild(renderer.domElement);

  // Create Network Particles
  const geometry = new THREE.BufferGeometry();
  const particlesCount = 400;
  const posArray = new Float32Array(particlesCount * 3);

  for (let i = 0; i < particlesCount * 3; i++) {
    // Spread particles
    posArray[i] = (Math.random() - 0.5) * 20;
  }

  geometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));

  // Particle Material (Teal color)
  const material = new THREE.PointsMaterial({
    size: 0.04,
    color: 0x14b8a6,
    transparent: true,
    opacity: 0.8,
    blending: THREE.AdditiveBlending,
  });

  const particlesMesh = new THREE.Points(geometry, material);
  scene.add(particlesMesh);

  // Connect Lines (The Network Effect)
  const lineMaterial = new THREE.LineBasicMaterial({
    color: 0x0d9488,
    transparent: true,
    opacity: 0.15,
  });
  const lineGeometry = new THREE.BufferGeometry();
  lineGeometry.setAttribute("position", new THREE.BufferAttribute(posArray, 3));
  const linesMesh = new THREE.LineSegments(lineGeometry, lineMaterial);
  scene.add(linesMesh);

  camera.position.z = 5;

  // Mouse Interaction Tracking
  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener("mousemove", (event) => {
    mouseX = (event.clientX - window.innerWidth / 2) * 0.0005;
    mouseY = (event.clientY - window.innerHeight / 2) * 0.0005;
  });

  const clock = new THREE.Clock();

  // Animation Loop
  function animate() {
    requestAnimationFrame(animate);
    const elapsedTime = clock.getElapsedTime();

    // Slow ambient rotation
    particlesMesh.rotation.y += 0.0005;
    particlesMesh.rotation.x += 0.0002;
    linesMesh.rotation.y += 0.0005;
    linesMesh.rotation.x += 0.0002;

    // Smooth Mouse follow rotation
    particlesMesh.rotation.y += 0.05 * (mouseX - particlesMesh.rotation.y);
    particlesMesh.rotation.x += 0.05 * (mouseY - particlesMesh.rotation.x);
    linesMesh.rotation.y += 0.05 * (mouseX - linesMesh.rotation.y);
    linesMesh.rotation.x += 0.05 * (mouseY - linesMesh.rotation.x);

    renderer.render(scene, camera);
  }

  animate();

  // Responsive Canvas Resizing
  window.addEventListener("resize", () => {
    if (!container) return;
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
  });
});
