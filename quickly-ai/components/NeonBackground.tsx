"use client";
import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function NeonBackground() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const canvas = ref.current!;
    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(60, innerWidth / innerHeight, .1, 100);
    camera.position.z = 7;
    const ring = new THREE.Mesh(
      new THREE.TorusGeometry(2.4, .045, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0x22d3ee })
    );
    const ring2 = new THREE.Mesh(
      new THREE.TorusGeometry(3.1, .03, 16, 120),
      new THREE.MeshBasicMaterial({ color: 0xff00ff })
    );
    ring2.rotation.x = Math.PI / 3;
    scene.add(ring, ring2);
    const resize = () => {
      renderer.setSize(innerWidth, innerHeight);
      camera.aspect = innerWidth / innerHeight;
      camera.updateProjectionMatrix();
    };
    resize();
    addEventListener("resize", resize);
    let raf = 0;
    const tick = () => {
      ring.rotation.z += .003; ring2.rotation.z -= .002;
      renderer.render(scene, camera); raf = requestAnimationFrame(tick);
    };
    tick();
    return () => { cancelAnimationFrame(raf); removeEventListener("resize", resize); renderer.dispose(); };
  }, []);
  return <canvas ref={ref} className="pointer-events-none fixed inset-0 -z-10 opacity-45" />;
}
