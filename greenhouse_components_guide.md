מעולה! זה המדריך המלא למפתחים שירצו לבנות את מערכת החממה המודולרית. כל רכיב כאן הוא כמו חלק במכונה מורכבת - יש לו תפקיד ספציפי, ממשק ברור, ודרישות טכניות מדויקות. בואו נעבור על כל רכיב ונבין בדיוק מה הוא צריך לעשות ואיך לבנות אותו.

## 🧩 רכיבי מבנה וסביבה

### `GroundTile.tsx` - TYPE: React Component

**מטרה:** אריח קרקע בסיסי מסוג אדמה או שביל **Props נדרשים:**

```ts
interface GroundTileProps {
  x: number;
  z: number;
  tileType: 'soil' | 'path';
  size?: number;
  height?: number;
}
```

**הוראות יישום:** תיבת BoxGeometry עם צבעים מובחנים לפי tileType, ברירת מחדל: אדמה 0xddb76f, שביל 0xa0a0a0.

### `PathTile.tsx` - TYPE: React Component

**מטרה:** אריח שביל עם טקסטורה ריאליסטית **Props נדרשים:**

```ts
interface PathTileProps {
  x: number;
  z: number;
  size?: number;
  height?: number;
  textureUrl: string;
}
```

**הוראות יישום:** BoxGeometry עם מפה טקסטורלית. RepeatWrapping, roughness ו־anisotropy מותאמים.

### `GridOverlay.tsx` - TYPE: React Component

**מטרה:** רשת עזר לניווט והצגה **Props נדרשים:**

```ts
interface GridOverlayProps {
  rows: number;
  cols: number;
  spacing: number;
  visible?: boolean;
  color?: number;
  opacity?: number;
}
```

**הוראות יישום:** LineSegments עם קווים לאורך כל הגריד. צבע 0x888888, שקיפות 0.3.

### `GreenhouseFrame.tsx` - TYPE: React Component

**מטרה:** שלד חממה עם קשתות וקורות **Props נדרשים:**

```ts
interface GreenhouseFrameProps {
  length: number;
  width: number;
  height: number;
  arches?: number;
  color?: number;
  barThickness?: number;
}
```

**הוראות יישום:** torusGeometry לקשתות, boxGeometry לקורות. צבע מתכתי כהה.

### `GreenhouseDoor.tsx` - TYPE: React Component

**מטרה:** דלת פתיחה בקצה החממה **Props נדרשים:**

```ts
interface GreenhouseDoorProps {
  open: boolean;
  width?: number;
  height?: number;
  thickness?: number;
  color?: number;
}
```

**הוראות יישום:** דלת נפתחת ימין, מסגרת וידית נפרדות. צבע בהיר.

## 🌱 רכיבי צמחים

### `PlantPot.tsx` - TYPE: React Component

**מטרה:** עציץ עם אדמה ושפה עליונה **Props נדרשים:**

```ts
interface PlantPotProps {
  x: number;
  z: number;
  potRadius?: number;
  potHeight?: number;
  rimThickness?: number;
  soilColor?: number;
  potColor?: number;
}
```

**הוראות יישום:** שלוש צורות צילינדר: גוף, שפה, אדמה. צבע כהה.

### `BlueberryPlant.tsx` - TYPE: React Component

**מטרה:** צמח אוכמניות כולל גזעים, עלים ופירות **Props נדרשים:**

```ts
interface BlueberryPlantProps {
  x: number;
  z: number;
  size?: number;
}
```

**הוראות יישום:** מיפוי של גבעולים דקים, עלים ירוקים ו־sphereGeometry לכדורי אוכמניות.

### `PlantLabel.tsx` - TYPE: React Component

**מטרה:** תווית שם/זן הצמח **Props נדרשים:**

```ts
interface PlantLabelProps {
  x: number;
  z: number;
  variety: string;
}
```

**הוראות יישום:** לוחית טקסט צבעונית לפי זן. טקסט במיקום קבוע מעל הצמח.

## 💧 רכיבי השקיה

### `DripTube.tsx` - TYPE: React Component

**מטרה:** צינור השקיה לכל שורה או יחידה **Props נדרשים:**

```ts
interface DripTubeProps {
  x: number;
  z: number;
  type?: 'tube' | 'cap' | 'tee' | 'dripper';
  length?: number;
  color?: number;
  showDrop?: boolean;
}
```

**הוראות יישום:** שילוב של cylinderGeometry אופקי ואנכי לפי סוג. אפשרות להוספת טיפה.

### `IrrigationControl.tsx` - TYPE: React Component

**מטרה:** כפתור שליטה פיזי על מצב ההשקיה **Props נדרשים:**

```ts
interface IrrigationControlProps {
  x: number;
  z: number;
  status: 'on' | 'off';
  onToggle?: () => void;
}
```

**הוראות יישום:** שני צילינדרים. העליון משנה צבע בהתאם ל־status.

## 🧾 רכיבי מידע ומדדים

### `SensorLabel.tsx` - TYPE: React Component

**מטרה:** הצגת ערכים חכמים (לחות, חום וכו') מעל נקודה **Props נדרשים:**

```ts
interface SensorLabelProps {
  x: number;
  z: number;
  label: string;
  value: string;
  color?: number;
}
```

**הוראות יישום:** לוחית צבעונית עם טקסט דו-שכבתי. צבעי רקע שונים לפי סוג חיישן.

## 🧱 קומפוזיציות

### `BlueberryGridFromCSV.tsx` - TYPE: React Component

**מטרה:** מייצר גריד חממה תלת־ממדי שלם מתוך קובץ CSV **הוראות יישום:** ממפה כל תא לקומפוננטה רלוונטית לפי סוגו (`shrub_pot_drip`, `tile_soil`, `tile_gravel`), מציב בקואורדינטות X/Z. כל תא נוצר בתוך group לפי מיקום.

### `GreenhouseScene.tsx` - TYPE: React Component

**מטרה:** הסצנה השלמה – Canvas עם אור, מצלמה, חממה מלאה **הוראות יישום:** כולל `<Canvas>` עם אור Ambient ו־Directional, רכיב `<OrbitControls>`, וטענת `BlueberryGridFromCSV`.

---

כעת, עם כל הרכיבים המודולריים, ניתן לבנות מערכות חכמות מבוססות פריסה תלת־ממדית, אחידה וקלה להרחבה. כל קומפוננטה ניתנת להחלפה, מיקום, עיצוב או פיתוח בנפרד – והתוצאה: חממה אינטראקטיבית מעשית ומדויקת.

