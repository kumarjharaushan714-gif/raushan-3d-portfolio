import * as THREE from "three";

// Cinematic 3D particle field
const canvas = document.querySelector("#scene");
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(65, window.innerWidth / window.innerHeight, 0.1, 100);
camera.position.z = 8;

const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
renderer.setSize(window.innerWidth, window.innerHeight);

const count = 1600;
const positions = new Float32Array(count * 3);
const colors = new Float32Array(count * 3);
const blue = new THREE.Color("#3d9dff");
const pale = new THREE.Color("#b5e7ff");

for (let i = 0; i < count; i++) {
  const i3 = i * 3;
  positions[i3] = (Math.random() - 0.5) * 22;
  positions[i3 + 1] = (Math.random() - 0.5) * 13;
  positions[i3 + 2] = (Math.random() - 0.5) * 12;
  const c = blue.clone().lerp(pale, Math.random() * 0.65);
  colors[i3] = c.r; colors[i3 + 1] = c.g; colors[i3 + 2] = c.b;
}

const geometry = new THREE.BufferGeometry();
geometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
geometry.setAttribute("color", new THREE.BufferAttribute(colors, 3));
const material = new THREE.PointsMaterial({ size: 0.025, vertexColors: true, transparent: true, opacity: 0.85, sizeAttenuation: true });
const particles = new THREE.Points(geometry, material);
scene.add(particles);

const ringGeometry = new THREE.TorusGeometry(2.8, 0.006, 8, 180);
const ringMaterial = new THREE.MeshBasicMaterial({ color: "#368ee8", transparent: true, opacity: 0.28 });
const ring = new THREE.Mesh(ringGeometry, ringMaterial);
ring.position.set(3.1, 0.15, -2);
ring.rotation.set(0.8, 0.25, -0.35);
scene.add(ring);

let pointerX = 0, pointerY = 0;
window.addEventListener("pointermove", (event) => {
  pointerX = (event.clientX / window.innerWidth - 0.5) * 2;
  pointerY = (event.clientY / window.innerHeight - 0.5) * 2;
  const glow = document.querySelector("#cursorGlow");
  glow.style.left = `${event.clientX}px`;
  glow.style.top = `${event.clientY}px`;
});

function animate() {
  requestAnimationFrame(animate);
  particles.rotation.y += 0.00035;
  particles.rotation.x += 0.00012;
  particles.position.x += (pointerX * 0.22 - particles.position.x) * 0.015;
  particles.position.y += (-pointerY * 0.16 - particles.position.y) * 0.015;
  ring.rotation.z += 0.0018;
  ring.rotation.x += 0.0004;
  renderer.render(scene, camera);
}
animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

// Mobile navigation
const menuToggle = document.querySelector("#menuToggle");
const nav = document.querySelector("nav");
menuToggle.addEventListener("click", () => nav.classList.toggle("open"));
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));

// Gentle scroll reveal
const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("is-visible");
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll(".skill-card, .project-card, .stats-row, .about-description").forEach(el => {
  el.style.opacity = "0";
  el.style.transform = "translateY(22px)";
  el.style.transition = "opacity .7s ease, transform .7s ease";
  revealObserver.observe(el);
});
