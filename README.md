קיבלת!
הנה README.md מסודר לדוגמה לספריית **Greenhouse Components**
כולל דוקומנטציה קצרה לשימוש, הסבר על כל רכיב, קטעי קוד וקרדיט למבנה שכתבת.

---

````markdown
# 🏡 Greenhouse Components Library

ספריית רכיבים תלת־ממדיים ל־React + TypeScript + @react-three/fiber  
הדמיית חממה מודולרית – עם אריחי קרקע, מרצפות, עציצים, שיחים, טפטפות, שבילים וכל מה שחממה צריכה!

---

## 🚀 התקנה

```bash
npm install three @react-three/fiber @react-three/drei
````

---

## 📦 מבנה רכיבים

כל רכיב מיוצג בקובץ TypeScript עצמאי תחת `components/Greenhouse/`
כל רכיב משתמש בחומר סטנדרטי (meshStandardMaterial) עם props נוחים.

---

### 1. GroundTile

```tsx
import GroundTile from "./components/Greenhouse/GroundTile";

<GroundTile x={0} z={0} tileType="soil" size={1.1} height={0.13} />
```

---

### 2. PathTile

```tsx
import PathTile from "./components/Greenhouse/PathTile";

// textureUrl - קובץ PNG/JPG של המרצפת (לשים תחת public/textures)
<PathTile x={0} z={0} textureUrl="/textures/path_tile.png" size={1.1} />
```

---

### 3. PlantPot

```tsx
import PlantPot from "./components/Greenhouse/PlantPot";

<PlantPot x={0} z={0} potRadius={0.38} potHeight={0.42} />
```

---

### 4. BlueberryPlant

```tsx
import BlueberryPlant from "./components/Greenhouse/BlueberryPlant";

<BlueberryPlant x={0} z={0} size={1.04} />
```

---

### 5. DripTube

```tsx
import DripTube from "./components/Greenhouse/DripTube";

<DripTube x={0} z={0} type="tube" length={4} />
<DripTube x={1.2} z={0} type="dripper" showDrop />
```

---

## 🌱 שילוב כל הרכיבים - דוגמה ל־Grid חממה

```tsx
import { Canvas } from "@react-three/fiber";
import { OrbitControls } from "@react-three/drei";
import BlueberryGrid from "./components/Greenhouse/BlueberryGrid";

function App() {
  return (
    <Canvas camera={{ position: [7, 9, 14], fov: 38 }}>
      <ambientLight intensity={0.67} />
      <directionalLight position={[10, 12, 6]} intensity={1.18} castShadow />
      <BlueberryGrid />
      <OrbitControls makeDefault target={[0, 0.8, 0]} />
    </Canvas>
  );
}
```

---

## 📂 קבצי רכיבים (דוגמה)

* `GroundTile.tsx` – אריח אדמה/שביל
* `PathTile.tsx` – מרצפת שביל (עם טקסטורה)
* `PlantPot.tsx` – עציץ מודולרי
* `BlueberryPlant.tsx` – שיח אוכמניות
* `DripTube.tsx` – טפטפת (Tube/Dripper/Cap/Tee)
* `BlueberryGrid.tsx` – גריד חממה עם שורות צמחים ושבילים (דוגמה מלאה)

---

## 🎨 עיצוב

* כל החומרים משתמשים ב־`meshStandardMaterial` עם `attach="material"` ו־`args`.
* ניתן לשלב עם OrbitControls של drei.
* לא לשכוח להוסיף את קובץ הטקסטורה של המרצפת (`/public/textures/path_tile.png`).

---

## 📢 קרדיט

מפותח ע"י צוות חממה דיגיטלית
כל הקוד פתוח לשימוש חופשי!

---

## 🤖 בהצלחה, ותהנו מהגידול!

```

---

רוצה גם דוגמה מלאה לכל קובץ בקוד?  
או תיעוד אנגלי?  
או הסבר שימוש "צעד אחר צעד" (דמו רץ)?  
אשמח לשדרג! 🌱
```
