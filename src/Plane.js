import * as THREE from "three";

export class plane {
  constructor() {
    this.mesh = new THREE.Group();
    this.mesh.name = "p51Plane";

    const bodyMat = new THREE.MeshStandardMaterial({ color: 0x6f7d8a, metalness: 0.25, roughness: 0.65 });
    const wingMat = new THREE.MeshStandardMaterial({ color: 0xb8bec6, metalness: 0.2, roughness: 0.7 });
    const accentMat = new THREE.MeshStandardMaterial({ color: 0xff0000, metalness: 0.15, roughness: 0.75 });
    const propMat = new THREE.MeshStandardMaterial({ color: 0x202020, metalness: 0.15, roughness: 0.8 });
    const cockpitMat = new THREE.MeshStandardMaterial({ color: 0x4a90e2, metalness: 0.1, roughness: 0.9, transparent: true, opacity: 0.8 });

    const fuselage = new THREE.Mesh(new THREE.CylinderGeometry(0.25, 0.4, 3.0, 16), bodyMat);
    fuselage.rotation.z = Math.PI / 2;
    fuselage.position.set(0, 0.8, 0);
    this.mesh.add(fuselage);

    const cockpit = new THREE.Mesh(new THREE.SphereGeometry(0.35, 16, 16), cockpitMat);
    cockpit.scale.set(1, 0.75, 0.6);
    cockpit.position.set(0, 1.0, 0);
    this.mesh.add(cockpit);

    const propellerBase = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.1, 0.2, 16), propMat);
    propellerBase.rotation.z = Math.PI / 2;
    propellerBase.position.set(1.6, 0.8, 0);
    this.mesh.add(propellerBase);

    //there will be 3 blades, each rotated by 120 degrees, and the tips of the blades will be red boxes
    //Make sure they are rotated on the x axis and that the bottom of the blade is at the center of the propeller base
    //note that the blades should be slightly angled to give the impression of movement
    for (let i = 0; i < 3; i++) {
      const blade = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.5, 0.1), propMat);
      blade.position.set(1.75, 0.8, 0);
      blade.rotation.z = -Math.PI / 2 + (i * (2 * Math.PI / 3));
      blade.rotation.x = Math.PI / 12; // slight angle for motion effect
      this.mesh.add(blade);

      const tip = new THREE.Mesh(new THREE.BoxGeometry(0.1, 0.1, 0.1), accentMat);
      tip.position.set(1.75 + 0.25 * Math.cos(blade.rotation.z), 0.8 + 0.25 * Math.sin(blade.rotation.z), 0);
      this.mesh.add(tip);
    }

    const nose = new THREE.Mesh(new THREE.ConeGeometry(0.1, 0.1, 16), propMat);
    nose.rotation.z = -Math.PI / 2;
    nose.position.set(1.755, 0.8, 0);
    this.mesh.add(nose);

    

    this.mesh.traverse((child) => {
      if (child.isMesh) {
        child.castShadow = true;
        child.receiveShadow = true;
      }
    });
  }
}
