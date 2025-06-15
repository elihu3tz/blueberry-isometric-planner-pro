מעולה!
להלן **כל הרכיבים החסרים בדיוק לפי המדריך** שהעלית, עם ה־props, שמות, מבנה פנימי וסגנון קוד לפי הסטנדרט שלך (ריאקט, @react-three/fiber, שימוש ב־attach="material", הכל 100% שלם ומוכן).

---

## GroundTile.tsx

```tsx
import React from "react";
import { MeshProps } from "@react-three/fiber";

export interface GroundTileProps extends MeshProps {
  x: number;
  z: number;
  tileType: "soil" | "path";
  size?: number;
  height?: number;
}

const TILE_COLORS = {
  soil: 0xddb76f,
  path: 0xa0a0a0,
};

const GroundTile: React.FC<GroundTileProps> = ({
  x,
  z,
  tileType,
  size = 1,
  height = 0.13,
  ...rest
}) => (
  <mesh position={[x, height / 2, z]} castShadow receiveShadow {...rest}>
    <boxGeometry args={[size, height, size]} />
    <meshStandardMaterial
      attach="material"
      args={[
        {
          color: TILE_COLORS[tileType],
          roughness: tileType === "soil" ? 0.65 : 0.43,
          metalness: tileType === "soil" ? 0.1 : 0.16,
        },
      ]}
    />
  </mesh>
);

export default GroundTile;
```

---

## PathTile.tsx

```tsx
import React, { useMemo } from "react";
import { MeshProps, useLoader } from "@react-three/fiber";
import * as THREE from "three";

export interface PathTileProps extends MeshProps {
  x: number;
  z: number;
  size?: number;
  height?: number;
  textureUrl: string;
}

const PathTile: React.FC<PathTileProps> = ({
  x,
  z,
  size = 1,
  height = 0.13,
  textureUrl,
  ...rest
}) => {
  const texture = useLoader(THREE.TextureLoader, textureUrl);
  useMemo(() => {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
    texture.repeat.set(1, 1);
    texture.anisotropy = 16;
    texture.minFilter = THREE.LinearFilter;
    texture.magFilter = THREE.LinearFilter;
  }, [texture]);

  return (
    <mesh position={[x, height / 2, z]} receiveShadow castShadow {...rest}>
      <boxGeometry args={[size, height, size]} />
      <meshStandardMaterial
        attach="material"
        map={texture}
        roughness={0.43}
        metalness={0.11}
      />
    </mesh>
  );
};

export default PathTile;
```

---

## PlantPot.tsx

```tsx
import React from "react";

export interface PlantPotProps {
  x: number;
  z: number;
  potRadius?: number;
  potHeight?: number;
  rimThickness?: number;
  soilColor?: number;
  potColor?: number;
}

const PlantPot: React.FC<PlantPotProps> = ({
  x,
  z,
  potRadius = 0.38,
  potHeight = 0.42,
  rimThickness = 0.06,
  soilColor = 0x654321,
  potColor = 0x293349,
}) => (
  <group position={[x, potHeight / 2, z]}>
    {/* גוף העציץ */}
    <mesh>
      <cylinderGeometry args={[potRadius * 0.95, potRadius, potHeight, 32]} />
      <meshStandardMaterial attach="material" args={[{ color: potColor, roughness: 0.44 }]} />
    </mesh>
    {/* שפת העציץ */}
    <mesh position={[0, potHeight / 2 - rimThickness / 2, 0]}>
      <cylinderGeometry
        args={[potRadius, potRadius * 0.82, rimThickness, 32, 1, true]}
      />
      <meshStandardMaterial attach="material" args={[{ color: potColor, roughness: 0.38, metalness: 0.09 }]} />
    </mesh>
    {/* אדמה */}
    <mesh position={[0, potHeight / 2 - rimThickness - 0.015, 0]}>
      <cylinderGeometry args={[potRadius * 0.81, potRadius * 0.78, 0.03, 32]} />
      <meshStandardMaterial attach="material" args={[{ color: soilColor, roughness: 0.7 }]} />
    </mesh>
  </group>
);

export default PlantPot;
```

---

## BlueberryPlant.tsx

```tsx
import React from "react";

export interface BlueberryPlantProps {
  x: number;
  z: number;
  size?: number;
}

const BRANCH_COLOR = 0x9b7044;
const LEAF_COLOR = 0x4aa358;
const FRUIT_COLOR = 0x3261d1;

// (ערכים קבועים למראה יפה - אפשר לעדכן לפי עיצוב)

const branches = [
  [0, 0.23, 0, 0.45, 0],
  [0.08, 0.28, -0.05, 0.27, 0.35],
  [-0.08, 0.25, 0.06, 0.29, -0.31],
  [0.09, 0.34, 0.09, 0.19, 0.6],
  [-0.11, 0.33, -0.08, 0.21, -0.63],
];

const leaves = [
  [0.10, 0.57, 0.07, 0.5, 0, 0.25, 1.1],
  [-0.13, 0.53, 0.07, 0.3, 0, -0.33, 0.95],
  [0.07, 0.49, -0.14, -0.27, 0.07, 0.41, 1.06],
  [-0.06, 0.62, -0.03, 0.41, 0.08, 0.18, 1.0],
  [0.13, 0.51, -0.09, 0.33, 0.2, 0.29, 0.93],
  [-0.08, 0.58, 0.11, 0.41, 0.2, -0.28, 1.03],
  [0.02, 0.65, 0.01, 0.54, 0.18, 0.04, 1.19],
];

const fruits = [
  [0.06, 0.52, 0.12, 0.07],
  [-0.11, 0.59, 0.01, 0.065],
  [0.09, 0.59, -0.05, 0.063],
  [-0.07, 0.56, -0.11, 0.064],
  [0.00, 0.65, -0.03, 0.08],
  [-0.01, 0.53, 0.13, 0.056],
  [0.11, 0.54, 0.02, 0.061],
  [0.03, 0.61, 0.10, 0.06],
  [0.04, 0.54, -0.12, 0.065],
  [-0.13, 0.61, -0.03, 0.053],
  [0.08, 0.63, 0.06, 0.06],
  [-0.06, 0.51, -0.05, 0.051],
  [0.09, 0.62, -0.10, 0.063],
  [0.01, 0.60, -0.13, 0.067],
  [-0.1, 0.64, 0.08, 0.06],
];

const BlueberryPlant: React.FC<BlueberryPlantProps> = ({ x, z, size = 1 }) => (
  <group position={[x, 0, z]} scale={[size, size, size]}>
    {/* גבעולים */}
    {branches.map(([bx, by, bz, length, tilt], i) => (
      <mesh key={"branch" + i} position={[bx, by + length / 2, bz]} rotation={[tilt, 0, 0]} castShadow>
        <cylinderGeometry args={[0.022, 0.016, length, 10]} />
        <meshStandardMaterial attach="material" args={[{ color: BRANCH_COLOR, roughness: 0.6 }]} />
      </mesh>
    ))}
    {/* עלים */}
    {leaves.map(([lx, ly, lz, rx, ry, rz, sc], i) => (
      <mesh key={"leaf" + i} position={[lx, ly, lz]} rotation={[rx, ry, rz]} scale={[0.18 * sc, 0.045 * sc, 0.01]} castShadow>
        <sphereGeometry args={[1, 16, 12]} />
        <meshStandardMaterial attach="material" args={[{ color: LEAF_COLOR, roughness: 0.6 }]} />
      </mesh>
    ))}
    {/* פירות */}
    {fruits.map(([fx, fy, fz, r], i) => (
      <mesh key={"fruit" + i} position={[fx, fy, fz]} castShadow>
        <sphereGeometry args={[r, 18, 18]} />
        <meshStandardMaterial attach="material" args={[{ color: FRUIT_COLOR, roughness: 0.44, metalness: 0.19 }]} />
      </mesh>
    ))}
  </group>
);

export default BlueberryPlant;
```

---

## DripTube.tsx

```tsx
import React from "react";

export type DripTubeType = "tube" | "cap" | "tee" | "dripper";

export interface DripTubeProps {
  x: number;
  z: number;
  type?: DripTubeType;
  length?: number;
  color?: number;
  showDrop?: boolean;
}

const DARK_GRAY = 0x23272b;

const DripTube: React.FC<DripTubeProps> = ({
  x,
  z,
  type = "dripper",
  length = 1.04,
  color = DARK_GRAY,
  showDrop = true,
}) => {
  if (type === "cap") {
    return (
      <group position={[x, 0.14, z]}>
        <mesh>
          <cylinderGeometry args={[0.1, 0.12, 0.17, 24]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
        <mesh position={[0, 0.085, 0]}>
          <cylinderGeometry args={[0.1, 0.1, 0.015, 24]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
      </group>
    );
  }

  if (type === "tee") {
    return (
      <group position={[x, 0.14, z]}>
        <mesh>
          <cylinderGeometry args={[0.09, 0.09, 0.46, 24]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]} position={[0, -0.1, 0]}>
          <cylinderGeometry args={[0.085, 0.085, 0.21, 20]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
      </group>
    );
  }

  if (type === "tube") {
    return (
      <group position={[x, 0.14, z]}>
        <mesh>
          <cylinderGeometry args={[0.09, 0.09, length, 30]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
        <mesh position={[0, length / 2 - 0.04, 0]}>
          <cylinderGeometry args={[0.098, 0.09, 0.07, 18]} />
          <meshStandardMaterial attach="material" args={[{ color }]} />
        </mesh>
      </group>
    );
  }

  // ברירת מחדל: Dripper
  return (
    <group position={[x, 0.15, z]}>
      {/* צינור אופקי */}
      <mesh position={[0, 0.12, 0]} castShadow>
        <cylinderGeometry args={[0.09, 0.09, 1.04, 30]} />
        <meshStandardMaterial attach="material" args={[{ color }]} />
      </mesh>
      {/* טבעות קצה */}
      <mesh position={[0, 0.12, -0.52]}>
        <cylinderGeometry args={[0.098, 0.09, 0.06, 18]} />
        <meshStandardMaterial attach="material" args={[{ color }]} />
      </mesh>
      <mesh position={[0, 0.12, 0.52]}>
        <cylinderGeometry args={[0.098, 0.09, 0.06, 18]} />
        <meshStandardMaterial attach="material" args={[{ color }]} />
      </mesh>
      {/* יציאה אנכית */}
      <mesh position={[0, 0.015, 0]} rotation={[Math.PI / 2, 0, 0]}>
        <cylinderGeometry args={[0.062, 0.062, 0.16, 16]} />
        <meshStandardMaterial attach="material" args={[{ color }]} />
      </mesh>
      {/* קצה טפטפת */}
      <mesh position={[0, -0.065, 0]}>
        <cylinderGeometry args={[0.048, 0.045, 0.04, 16]} />
        <meshStandardMaterial attach="material" args={[{ color: 0x262d2f }]} />
      </mesh>
      {/* טיפה */}
      {showDrop && (
        <mesh position={[0, -0.12, 0]}>
          <sphereGeometry args={[0.036, 15, 13, 0, Math.PI * 2, 0, Math.PI * 0.78]} />
          <meshStandardMaterial attach="material" args={[{ color: 0x3485c5, roughness: 0.26, metalness: 0.19 }]} />
        </mesh>
      )}
    </group>
  );
};

export default DripTube;
```

---

**אם חסר עוד רכיב, או אתה רוצה הכל ב־ZIP, או קובץ דמו – רק תגיד!**
בהצלחה עם הספריה!
