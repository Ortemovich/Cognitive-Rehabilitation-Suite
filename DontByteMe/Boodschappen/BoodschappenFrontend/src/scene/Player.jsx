import React, { useRef, useEffect } from "react";
import { useThree, useFrame } from "@react-three/fiber";
import { PointerLockControls } from "@react-three/drei";
import * as THREE from "three";
import { useShoppingCart } from "../hooks/useShoppingCart";

export default function Player({ layout }) {
  const { camera, gl, scene } = useThree();
  //velocity does not reset between renders
  const velocity = useRef(new THREE.Vector3());
  const direction = new THREE.Vector3();
  //increase/decrease player speed
  const speed = 5;
  const keys = useRef({});

  //collision detection const
  const allMeshes = useRef([]);
  const playerHeight = 1.6;
  const playerWidth = 0.5;
  const raycaster = useRef(new THREE.Raycaster());

  //select raycaster const
  const itemMeshes = useRef([]);
  const raycasterSelect = useRef(new THREE.Raycaster());

  //shopping cart hook
  const { addItemToCart } = useShoppingCart();

  useEffect(() => {
    //get the current key pressed
    const onKeyDown = (e) => (keys.current[e.code] = true);
    const onKeyUp = (e) => (keys.current[e.code] = false);
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, []);

  //set player position
  useEffect(() => {
    if (layout) {
      const factor = 5; //same factor as in level.jsx
      const gridWidth = layout[0].length;
      const gridLength = layout.length;
      layout.forEach((row, i) => {
        for (let j = 0; j < row.length; j++) {
          if (row[j] === "P") {
            //offset grid
            const startX = -(gridWidth * factor) / 2 + factor / 2;
            const startZ = -(gridLength * factor) / 2 + factor / 2;
            camera.position.set(
              startX + j * factor,
              playerHeight,
              startZ + i * factor
            );
            camera.rotation.y = Math.PI / 2; // player kijkt in de juiste richting bij spawn
            // exit loop after finding player
            break;
          }
        }
      });
    }
  }, [camera, layout]);

  // add all mesh objects to allMeshes
  useEffect(() => {
    allMeshes.current = [];
    scene.traverse((object) => {
      if (object.isMesh && !object.userData?.noCollide) {
        allMeshes.current.push(object);
      }
    });
    //add items to itemsMeshes
    itemMeshes.current = allMeshes.current.filter((mesh) => mesh.name);
  }, [scene]);

  // select mesh onmousedown
  useEffect(() => {
    const onClick = () => {

      // Als de cursor vrij is (pointerLockElement is null), 
      // dan mag de raycaster geen items oppakken.
      if (!document.pointerLockElement) return;
      // camera position
      const origin = camera.position.clone();
      //add cameraDirection to direction
      const direction = new THREE.Vector3();
      camera.getWorldDirection(direction);
      // normalize for raycaster
      raycasterSelect.current.set(origin, direction.normalize());
      //max range of mesh
      raycasterSelect.current.far = 3;
      //get intersected meshes
      const intersects = raycasterSelect.current.intersectObjects(
        itemMeshes.current,
        //recursive?
        false
      );
      // no intersecting
      if (!intersects.length) return;
      // intersecting object has no name
      if (!intersects[0].object.name) return;
      //get closest intersected mesh
      const selectedMesh = intersects[0].object;
      //add item to cart
      addItemToCart(selectedMesh.name, selectedMesh.myId);
    };
    // add event listener to window for double click
    window.addEventListener("mousedown", onClick);
    // cleanup
    return () => window.removeEventListener("mousedown", onClick);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [camera, addItemToCart]);

  useFrame((_, dt) => {
    direction.set(0, 0, 0);
    if (keys.current["KeyW"]) direction.z -= 1;
    if (keys.current["KeyS"]) direction.z += 1;
    if (keys.current["KeyA"]) direction.x -= 1;
    if (keys.current["KeyD"]) direction.x += 1;

    //going diagonal doesnt make player faster
    direction.normalize();
    //adjust movement to camera facing direction
    direction.applyEuler(camera.rotation);
    //remove vertical movement
    direction.y = 0;
    //adjust speed without y
    direction.normalize();

    //lerp smoothens movement
    //multiplyScalar account for speed
    //dt time between frames
    velocity.current.lerp(direction.multiplyScalar(speed * dt), 0.3);

    const move = velocity.current.clone();

    if (move.length() > 0) {
      //raycaster from middle player
      const middle = new THREE.Vector3(
        camera.position.x,
        playerHeight / 2,
        camera.position.z
      );
      //raycaster starts from middle, goes in "move" direction
      raycaster.current.set(middle, move.clone());
      //far: farthest point i want to check
      raycaster.current.far = move.length() + playerWidth;
      //intersects = array of meshes within far^^
      //false: recursive false
      const intersects = raycaster.current.intersectObjects(
        allMeshes.current,
        false
      );

      if (intersects.length > 0) {
        //intersects[0] = closest object
        const closest = intersects[0];
        if (closest.distance <= playerWidth) {
          move.set(0, 0, 0);
          //restrict lenght of move
        } else if (closest.distance < move.length() + playerWidth) {
          move.setLength(closest.distance - playerWidth);
        }
      }
      camera.position.add(move);
    }
  });
  //for mouse movement
  return <PointerLockControls domElement={gl.domElement} />;
}
