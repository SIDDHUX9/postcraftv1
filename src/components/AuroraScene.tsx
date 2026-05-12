import { useEffect, useRef } from "react";
import * as THREE from "three";

export function AuroraScene({ className = "" }: { className?: string }) {
    const containerRef = useRef<HTMLDivElement | null>(null);

    useEffect(() => {
        const container = containerRef.current;
        if (!container) return;

        const scene = new THREE.Scene();
        scene.fog = new THREE.Fog("#0a1e49", 4, 12);

        const camera = new THREE.PerspectiveCamera(52, 1, 0.1, 100);
        camera.position.set(0, 0, 5);

        const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.6));
        renderer.setClearColor(0x000000, 0);
        container.appendChild(renderer.domElement);

        const resize = () => {
            const { clientWidth, clientHeight } = container;
            renderer.setSize(clientWidth, clientHeight, false);
            camera.aspect = clientWidth / clientHeight;
            camera.updateProjectionMatrix();
        };

        resize();
        window.addEventListener("resize", resize);

        const ambientLight = new THREE.AmbientLight(0x9bcfff, 0.32);
        scene.add(ambientLight);

        const pointLightA = new THREE.PointLight(0x7ec2ff, 12, 14);
        pointLightA.position.set(3, 2, 3);
        scene.add(pointLightA);

        const pointLightB = new THREE.PointLight(0x4eb0ff, 9, 12);
        pointLightB.position.set(-3, -1, 2);
        scene.add(pointLightB);

        const pointLightC = new THREE.PointLight(0xb6deff, 5, 10);
        pointLightC.position.set(0, 3, -2);
        scene.add(pointLightC);

        const group = new THREE.Group();
        scene.add(group);

        const coreGeometry = new THREE.IcosahedronGeometry(0.62, 1);
        const coreMaterial = new THREE.MeshStandardMaterial({
            color: 0x69b3ff,
            emissive: 0x2a74ff,
            emissiveIntensity: 0.45,
            metalness: 0.45,
            roughness: 0.1,
            transparent: true,
            opacity: 0.3,
        });
        const core = new THREE.Mesh(coreGeometry, coreMaterial);
        core.position.set(0.2, 0.05, -0.25);
        group.add(core);

        const knotGeometry = new THREE.TorusKnotGeometry(0.5, 0.08, 160, 18);
        const knotMaterial = new THREE.MeshStandardMaterial({
            color: 0x2d7fff,
            emissive: 0x1f6cff,
            emissiveIntensity: 0.32,
            metalness: 0.5,
            roughness: 0.25,
            transparent: true,
            opacity: 0.22,
        });
        const knot = new THREE.Mesh(knotGeometry, knotMaterial);
        knot.position.set(0, -0.95, -1.65);
        knot.rotation.set(0.25, 0.3, 0.4);
        group.add(knot);

        const ringMaterialA = new THREE.MeshBasicMaterial({ color: 0x39b3ff, transparent: true, opacity: 0.2 });
        const ringMaterialB = new THREE.MeshBasicMaterial({ color: 0x61c9ff, transparent: true, opacity: 0.16 });
        const ringMaterialC = new THREE.MeshBasicMaterial({ color: 0x7ebeff, transparent: true, opacity: 0.12 });

        const ringA = new THREE.Mesh(new THREE.TorusGeometry(1.32, 0.032, 16, 100), ringMaterialA);
        ringA.rotation.set(0.95, 0.3, 0.15);
        group.add(ringA);

        const ringB = new THREE.Mesh(new THREE.TorusGeometry(1.84, 0.028, 16, 120), ringMaterialB);
        ringB.rotation.set(0.15, -0.55, 0.5);
        group.add(ringB);

        const ringC = new THREE.Mesh(new THREE.TorusGeometry(2.4, 0.024, 16, 130), ringMaterialC);
        ringC.rotation.set(1.1, 0.18, -0.4);
        group.add(ringC);

        const pointCount = 2000;
        const positions = new Float32Array(pointCount * 3);
        for (let i = 0; i < pointCount; i += 1) {
            const index = i * 3;
            const radius = 2 + Math.random() * 5;
            const theta = Math.random() * Math.PI * 2;
            const phi = Math.acos(2 * Math.random() - 1);

            positions[index] = radius * Math.sin(phi) * Math.cos(theta);
            positions[index + 1] = radius * Math.cos(phi) * 0.6;
            positions[index + 2] = radius * Math.sin(phi) * Math.sin(theta);
        }

        const particlesGeometry = new THREE.BufferGeometry();
        particlesGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
        const particlesMaterial = new THREE.PointsMaterial({
            color: 0x2c7ef9,
            size: 0.014,
            transparent: true,
            opacity: 0.46,
            depthWrite: false,
            sizeAttenuation: true,
        });
        const particles = new THREE.Points(particlesGeometry, particlesMaterial);
        scene.add(particles);

        const clock = new THREE.Clock();
        let frame = 0;
        const animate = () => {
            const elapsed = clock.getElapsedTime();

            group.rotation.y = elapsed * 0.17;
            group.rotation.z = Math.sin(elapsed * 0.22) * 0.1;

            core.rotation.x = Math.sin(elapsed * 0.22) * 0.28;
            core.rotation.y = elapsed * 0.35;
            core.position.y = Math.sin(elapsed * 0.6) * 0.08;

            knot.rotation.y = elapsed * 0.12;
            knot.rotation.x = Math.sin(elapsed * 0.2) * 0.12;

            particles.rotation.y = elapsed * 0.02;
            particles.rotation.x = Math.sin(elapsed * 0.14) * 0.12;

            renderer.render(scene, camera);
            frame = window.requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.cancelAnimationFrame(frame);
            window.removeEventListener("resize", resize);
            coreGeometry.dispose();
            coreMaterial.dispose();
            knotGeometry.dispose();
            knotMaterial.dispose();
            ringA.geometry.dispose();
            ringB.geometry.dispose();
            ringC.geometry.dispose();
            ringMaterialA.dispose();
            ringMaterialB.dispose();
            ringMaterialC.dispose();
            particlesGeometry.dispose();
            particlesMaterial.dispose();
            renderer.dispose();
            if (renderer.domElement.parentNode === container) {
                container.removeChild(renderer.domElement);
            }
        };
    }, []);

    return (
        <div className={`pointer-events-none absolute inset-0 ${className}`} aria-hidden>
            <div ref={containerRef} className="absolute inset-0" />
            <div className="absolute inset-0 bg-gradient-to-b from-background/25 via-background/55 to-background/92" />
        </div>
    );
}
