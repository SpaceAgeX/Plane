# Plane

A small Three.js scene built with Vite that renders a simple stylized P-51-inspired plane model and lets you explore it with orbit controls plus keyboard movement.

## Features

- Procedurally assembled plane model made from Three.js primitives
- Orbit camera controls for rotating and zooming around the scene
- Keyboard movement for flying the camera through the scene
- Basic lighting, shadows, and ground plane for depth

## Tech Stack

- [Three.js](https://threejs.org/)
- [Vite](https://vitejs.dev/)

## Getting Started

### Prerequisites

- Node.js 18+ recommended
- npm

### Install

```bash
npm install
```

### Run the development server

```bash
npm run dev
```

Vite will start a local dev server and print the URL in the terminal.

### Build for production

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## Controls

### Mouse

- Left mouse: pan
- Middle mouse / scroll: zoom
- Right mouse: rotate

### Keyboard

- `W`: move forward
- `S`: move backward
- `A`: move left
- `D`: move right
- `Shift`: move up
- `Ctrl`: move down

## Project Structure

```text
src/
  Plane.js    // Plane model definition
  camera.js   // Camera + orbit controls setup
  main.js     // Scene, lighting, input, and render loop
public/
  vite.svg
```

## Notes

- The plane is created from primitive meshes such as cylinders, boxes, spheres, and cones.
- Shadows are enabled on the renderer and on the plane meshes.
- Camera movement is separate from orbit controls, so you can both inspect and navigate the scene.
