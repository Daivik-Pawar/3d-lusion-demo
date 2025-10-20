import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.module.js";
import { gsap } from "https://cdn.jsdelivr.net/npm/gsap@3.14.1/all.min.js";
import { ScrollTrigger } from "https://cdn.jsdelivr.net/npm/gsap@3.14.1/ScrollTrigger.min.js";

gsap.registerPlugin(ScrollTrigger);

const container = document.getElementById("app");

// Canvas
const canvasContainer = document.createElement("div");
canvasContainer.id = "canvas-container";
container.appendChild(canvasContainer);

// Sections
const colors = ["#111","#222","#333"];
colors.forEach((c,i)=>{
  const sec = document.createElement("section");
  sec.style.background = c;
  sec.textContent = i===0?"Welcome to 3D Experience":i===1?"Scroll & Interact":"Next Level Animations";
  container.appendChild(sec);
});

// Scene
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(75, window.innerWidth/window.innerHeight,0.1,1000);
const renderer = new THREE.WebGLRenderer({antialias:true,alpha:true});
renderer.setSize(window.innerWidth,window.innerHeight);
canvasContainer.appendChild(renderer.domElement);

const geometry = new THREE.TorusKnotGeometry(1,0.3,128,32);
const material = new THREE.MeshStandardMaterial({color:0xff0055,roughness:0.5,metalness:0.7});
const knot = new THREE.Mesh(geometry,material);
scene.add(knot);

const ambientLight = new THREE.AmbientLight(0xffffff,0.5);
scene.add(ambientLight);
const pointLight = new THREE.PointLight(0xff00ff,1);
pointLight.position.set(5,5,5);
scene.add(pointLight);

camera.position.z = 5;

function animate(){
  requestAnimationFrame(animate);
  knot.rotation.x += 0.01;
  knot.rotation.y += 0.01;
  renderer.render(scene,camera);
}
animate();

// Scroll animations
gsap.to(knot.rotation,{x:Math.PI*2, scrollTrigger:{trigger:"section:nth-child(2)",start:"top center",end:"bottom center",scrub:true}});
gsap.to(knot.position,{z:-3, scrollTrigger:{trigger:"section:nth-child(3)",start:"top center",end:"bottom center",scrub:true}});

// Mouse interaction
window.addEventListener("mousemove",(e)=>{
  knot.rotation.y = (e.clientX/window.innerWidth-0.5)*Math.PI;
  knot.rotation.x = (e.clientY/window.innerHeight-0.5)*Math.PI;
});

// Responsive
window.addEventListener("resize",()=>{
  camera.aspect = window.innerWidth/window.innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(window.innerWidth,window.innerHeight);
});
