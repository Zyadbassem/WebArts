import { useFrame } from "@react-three/fiber";
import { Group } from "three";
import React from "react";

export default function useRotator({
  group,
}: {
  group: React.RefObject<Group> | null;
}) {
  useFrame(({ clock }) => {
    if (group && group.current) {
      group.current.rotation.y = clock.getElapsedTime() * 0.1;
    }
  });
}
