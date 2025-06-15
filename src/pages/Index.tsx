
import React, { useState, useEffect, useMemo } from "react";

// ==== Isometric Math Functions (exact as specified) ====
function calculateIsometricPosition(x: number, z: number) {
  const TILE_WIDTH = 64;
  const TILE_HEIGHT = 32;
  const CENTER_OFFSET_X = 400;
  const CENTER_OFFSET_Y = 50;
  // 30° isometric projection
  const screenX = (x - z) * (TILE_WIDTH / 2) + CENTER_OFFSET_X;
  const screenY = (x + z) * (TILE_HEIGHT / 2) + CENTER_OFFSET_Y;
  return { screenX, screenY };
}
function calculateLayeredPosition(x: number, z: number, layer: string) {
  const base = calculateIsometricPosition(x, z);
  const layerOffsets: Record<string, { deltaY: number; zIndex: number }> = {
    tiles: { deltaY: 0, zIndex: 0 },
    irrigation: { deltaY: -8, zIndex: 10 },
    plants: { deltaY: -24, zIndex: 20 },
    structure: { deltaY: -40, zIndex: 40 },
    labels: { deltaY: -32, zIndex: 50 },
    utility: { deltaY: -16, zIndex: 30 },
  };
  const offset = layerOffsets[layer] || { deltaY: 0, zIndex: 0 };
  return {
    screenX: base.screenX,
    screenY: base.screenY + offset.deltaY,
    zIndex: offset.zIndex,
  };
}

// ==== Inline SVG Sprite Library (all SVGs embedded, convert to data URLs) ====
const inlineSVGSprites: Record<string, string> = {
  "tile-soil": `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="soil" x="0" y="0" width="8" height="8" patternUnits="userSpaceOnUse">
        <rect width="8" height="8" fill="#8B4513"/>
        <circle cx="2" cy="2" r="1" fill="#A0522D"/>
        <circle cx="6" cy="6" r="1" fill="#D2691E"/>
      </pattern>
    </defs>
    <path d="M32 4 L60 20 L32 36 L4 20 Z" fill="url(#soil)" stroke="#654321" stroke-width="2"/>
    <path d="M4 20 L32 36 L32 60 L4 44 Z" fill="#654321" opacity="0.8"/>
    <path d="M32 36 L60 20 L60 44 L32 60 Z" fill="#5D4037" opacity="0.6"/>
  </svg>`,
  "tile-gravel": `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <pattern id="gravel" x="0" y="0" width="6" height="6" patternUnits="userSpaceOnUse">
        <rect width="6" height="6" fill="#9E9E9E"/>
        <circle cx="1" cy="1" r="0.5" fill="#BDBDBD"/>
        <circle cx="4" cy="3" r="0.5" fill="#757575"/>
        <circle cx="2" cy="5" r="0.5" fill="#E0E0E0"/>
      </pattern>
    </defs>
    <path d="M32 4 L60 20 L32 36 L4 20 Z" fill="url(#gravel)" stroke="#616161" stroke-width="2"/>
    <path d="M4 20 L32 36 L32 60 L4 44 Z" fill="#757575" opacity="0.8"/>
    <path d="M32 36 L60 20 L60 44 L32 60 Z" fill="#616161" opacity="0.6"/>
  </svg>`,
  "shrub-titan": `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="titan-bush" cx="50%" cy="40%" r="60%">
        <stop offset="0%" style="stop-color:#4CAF50"/>
        <stop offset="70%" style="stop-color:#2E7D32"/>
        <stop offset="100%" style="stop-color:#1B5E20"/>
      </radialGradient>
      <filter id="plant-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.4"/>
      </filter>
    </defs>
    <ellipse cx="32" cy="56" rx="20" ry="6" fill="#8D6E63" filter="url(#plant-shadow)"/>
    <ellipse cx="32" cy="30" rx="22" ry="28" fill="url(#titan-bush)" filter="url(#plant-shadow)"/>
    <circle cx="24" cy="22" r="2.5" fill="#1565C0" opacity="0.9"/>
    <circle cx="40" cy="18" r="2" fill="#0D47A1" opacity="0.9"/>
    <circle cx="32" cy="34" r="2" fill="#1976D2" opacity="0.9"/>
    <circle cx="20" cy="36" r="1.5" fill="#1565C0" opacity="0.8"/>
    <circle cx="44" cy="30" r="2" fill="#0D47A1" opacity="0.8"/>
    <ellipse cx="18" cy="25" rx="4" ry="8" fill="#66BB6A" opacity="0.7"/>
    <ellipse cx="46" cy="25" rx="4" ry="8" fill="#66BB6A" opacity="0.7"/>
  </svg>`,
  "shrub-biloxi": `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="biloxi-bush" cx="50%" cy="40%" r="60%">
        <stop offset="0%" style="stop-color:#388E3C"/>
        <stop offset="70%" style="stop-color:#2E7D32"/>
        <stop offset="100%" style="stop-color:#1B5E20"/>
      </radialGradient>
      <filter id="plant-shadow" x="-20%" y="-20%" width="140%" height="140%">
        <feDropShadow dx="2" dy="4" stdDeviation="3" flood-color="#000" flood-opacity="0.4"/>
      </filter>
    </defs>
    <ellipse cx="32" cy="56" rx="18" ry="6" fill="#8D6E63" filter="url(#plant-shadow)"/>
    <ellipse cx="32" cy="35" rx="18" ry="22" fill="url(#biloxi-bush)" filter="url(#plant-shadow)"/>
    <circle cx="26" cy="28" r="2" fill="#7B1FA2" opacity="0.9"/>
    <circle cx="38" cy="25" r="1.5" fill="#8E24AA" opacity="0.9"/>
    <circle cx="32" cy="38" r="1.5" fill="#9C27B0" opacity="0.9"/>
    <circle cx="22" cy="40" r="1" fill="#7B1FA2" opacity="0.8"/>
    <circle cx="42" cy="35" r="1.5" fill="#8E24AA" opacity="0.8"/>
    <ellipse cx="20" cy="30" rx="3" ry="6" fill="#66BB6A" opacity="0.7"/>
    <ellipse cx="44" cy="30" rx="3" ry="6" fill="#66BB6A" opacity="0.7"/>
  </svg>`,
  "dripper-module": `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect x="12" y="8" width="8" height="12" fill="#2196F3" rx="1"/>
    <rect x="13" y="9" width="6" height="10" fill="#42A5F5" rx="1"/>
    <rect x="14" y="6" width="4" height="4" fill="#1976D2"/>
    <circle cx="16" cy="8" r="1" fill="#0D47A1"/>
    <rect x="15" y="18" width="2" height="6" fill="#1565C0"/>
    <circle cx="16" cy="24" r="1" fill="#0D47A1"/>
    <path d="M16 26 Q14 28 16 30 Q18 28 16 26" fill="#03A9F4" opacity="0.8"/>
    <text x="16" y="4" font-family="Arial" font-size="3" fill="#1976D2" text-anchor="middle">4L/h</text>
  </svg>`,
  "drip-pipe-horizontal": `<svg width="64" height="16" viewBox="0 0 64 16" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="6" rx="30" ry="3" fill="#424242"/>
    <rect x="2" y="3" width="60" height="6" fill="#616161"/>
    <ellipse cx="32" cy="9" rx="30" ry="3" fill="#757575"/>
    <rect x="0" y="4" width="4" height="4" fill="#37474F"/>
    <rect x="60" y="4" width="4" height="4" fill="#37474F"/>
    <circle cx="16" cy="12" r="1" fill="#2196F3"/>
    <circle cx="32" cy="12" r="1" fill="#2196F3"/>
    <circle cx="48" cy="12" r="1" fill="#2196F3"/>
  </svg>`,
  "pipe-main-line": `<svg width="64" height="24" viewBox="0 0 64 24" xmlns="http://www.w3.org/2000/svg">
    <ellipse cx="32" cy="8" rx="30" ry="4" fill="#37474F"/>
    <rect x="2" y="4" width="60" height="8" fill="#546E7A"/>
    <ellipse cx="32" cy="12" rx="30" ry="4" fill="#607D8B"/>
    <circle cx="16" cy="8" r="3" fill="#263238"/>
    <circle cx="16" cy="8" r="2" fill="#ECEFF1"/>
    <line x1="16" y1="8" x2="17" y2="6" stroke="#F44336" stroke-width="1"/>
    <rect x="30" y="2" width="4" height="8" fill="#FF9800"/>
    <circle cx="32" cy="6" r="2" fill="#FFC107"/>
    <text x="16" y="18" font-family="Arial" font-size="4" fill="#37474F" text-anchor="middle">2.5 BAR</text>
  </svg>`,
  "structure-frame": `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="10" width="4" height="45" fill="#78909C"/>
    <rect x="52" y="10" width="4" height="45" fill="#78909C"/>
    <path d="M8 15 L56 15 L60 12 L12 12 Z" fill="#90A4AE"/>
    <path d="M8 30 L56 30 L60 27 L12 27 Z" fill="#90A4AE"/>
    <path d="M8 45 L56 45 L60 42 L12 42 Z" fill="#90A4AE"/>
    <line x1="12" y1="15" x2="52" y2="45" stroke="#607D8B" stroke-width="2"/>
    <line x1="52" y1="15" x2="12" y2="45" stroke="#607D8B" stroke-width="2"/>
  </svg>`,
  "utility-sensor": `<svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
    <rect x="8" y="8" width="16" height="12" fill="#37474F" rx="2"/>
    <rect x="9" y="9" width="14" height="10" fill="#546E7A" rx="1"/>
    <circle cx="16" cy="14" r="4" fill="#263238"/>
    <circle cx="16" cy="14" r="3" fill="#90CAF9"/>
    <circle cx="16" cy="14" r="1" fill="#1976D2"/>
    <rect x="14" y="20" width="4" height="8" fill="#424242"/>
    <circle cx="12" cy="11" r="1" fill="#4CAF50"/>
    <circle cx="20" cy="11" r="1" fill="#2196F3"/>
  </svg>`,
  "plant-label-titan": `<svg width="48" height="16" viewBox="0 0 48 16" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="48" height="16" fill="#f7b731" rx="2"/>
    <rect x="1" y="1" width="46" height="14" fill="#FFD700" rx="1"/>
    <text x="24" y="10" font-family="Arial" font-size="8" font-weight="bold" fill="#8B4513" text-anchor="middle">TITAN</text>
  </svg>`,
  "plant-label-biloxi": `<svg width="48" height="16" viewBox="0 0 48 16" xmlns="http://www.w3.org/2000/svg">
    <rect x="0" y="0" width="48" height="16" fill="#5f27cd" rx="2"/>
    <rect x="1" y="1" width="46" height="14" fill="#9C27B0" rx="1"/>
    <text x="24" y="10" font-family="Arial" font-size="8" font-weight="bold" fill="white" text-anchor="middle">BILOXI</text>
  </svg>`,
  fallback: `<svg width="64" height="64" viewBox="0 0 64 64" xmlns="http://www.w3.org/2000/svg">
    <rect x="4" y="4" width="56" height="56" fill="#F3F4F6" stroke="#D1D5DB" stroke-width="2" rx="4"/>
    <path d="M20 20 L44 44 M44 20 L20 44" stroke="#9CA3AF" stroke-width="3"/>
    <text x="32" y="54" font-family="Arial" font-size="8" fill="#6B7280" text-anchor="middle">MISSING</text>
  </svg>`,
};
const spriteDataUrls = Object.fromEntries(
  Object.entries(inlineSVGSprites).map(([key, svg]) => [
    key,
    `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
  ])
);

// ==== TypeScript Type Definitions ====
interface FullyDefinedComponent {
  id: string;
  coordinate: string;
  type: string;
  category: 'tile' | 'plant' | 'irrigation' | 'structure' | 'label' | 'utility';
  layer: string;
  sprite: string;
  visible: boolean;
  zIndex: number;
  label?: string;
  position: {
    x: number;
    z: number;
    screenX: number;
    screenY: number;
  };
  constraints: string[];
  constraintViolations?: ConstraintViolation[];
  description?: string;
  dimensions?: { width: number; height: number; depth?: number };
  properties?: Record<string, any>;
}
interface ConstraintViolation {
  constraint: string;
  message: string;
  severity: 'error' | 'warning' | 'info';
  suggestedFix?: string;
}

// ==== Constraint Engine ====
interface ConstraintRule {
  name: string;
  validator: (
    component: FullyDefinedComponent,
    allComponents: FullyDefinedComponent[]
  ) => ConstraintResult;
  description: string;
  category: 'spatial' | 'dependency' | 'zone' | 'business';
}
interface ConstraintResult {
  valid: boolean;
  message?: string;
  severity: 'error' | 'warning' | 'info';
  suggestedFix?: string;
  autoFix?: () => Partial<FullyDefinedComponent>;
}

const constraintRules: Record<string, ConstraintRule> = {
  snapToGrid: {
    name: 'snapToGrid',
    category: 'spatial',
    description: "Component must align to grid intersections",
    validator: (component) => {
      const { x, z } = component.position;
      const valid = Number.isInteger(x) && Number.isInteger(z);
      return {
        valid,
        message: valid ? undefined : 'Component must snap to grid intersections',
        severity: 'error',
        suggestedFix: `Move to nearest grid point (${Math.round(x)}, ${Math.round(z)})`,
        autoFix: () => ({ position: { ...component.position, x: Math.round(x), z: Math.round(z) } })
      };
    }
  },
  withinBounds: {
    name: 'withinBounds',
    category: 'spatial',
    description: "Component must be within grid boundaries",
    validator: (component) => {
      const { x, z } = component.position;
      const valid = x >= 0 && x < 20 && z >= 0 && z < 10;
      return {
        valid,
        message: valid ? undefined : `Position (${x}, ${z}) is outside grid boundaries (0-19, 0-9)`,
        severity: 'error',
        suggestedFix: 'Move component within grid boundaries'
      };
    }
  },
  noOverlap: {
    name: 'noOverlap',
    category: 'spatial',
    description: "Components of same category cannot overlap",
    validator: (component, allComponents) => {
      const overlapping = allComponents.filter(c =>
        c.id !== component.id &&
        c.position.x === component.position.x &&
        c.position.z === component.position.z &&
        c.category === component.category
      );
      return {
        valid: overlapping.length === 0,
        message: overlapping.length > 0 ? `Overlaps with ${overlapping.map(c => c.id).join(', ')}` : undefined,
        severity: 'error',
        suggestedFix: 'Move to adjacent empty cell'
      };
    }
  },
  titanZoneOnly: {
    name: 'titanZoneOnly',
    category: 'zone',
    description: 'Titan plants restricted to rows A-F (0-5)',
    validator: (component) => {
      if (component.type !== 'Titan Plant') return { valid: true, severity: 'info' };
      const { z } = component.position;
      const valid = z >= 0 && z <= 5;
      return {
        valid,
        message: valid ? undefined : 'Titan plants only allowed in rows A-F (0-5)',
        severity: 'error',
        suggestedFix: 'Move to Titan zone (rows 0-5) or change to Biloxi variety'
      };
    }
  },
  biloxiZoneOnly: {
    name: 'biloxiZoneOnly',
    category: 'zone',
    description: 'Biloxi plants restricted to rows G-J (6-9)',
    validator: (component) => {
      if (component.type !== 'Biloxi Plant') return { valid: true, severity: 'info' };
      const { z } = component.position;
      const valid = z >= 6 && z <= 9;
      return {
        valid,
        message: valid ? undefined : 'Biloxi plants only allowed in rows G-J (6-9)',
        severity: 'error',
        suggestedFix: 'Move to Biloxi zone (rows 6-9) or change to Titan variety'
      };
    }
  },
  requiresSoil: {
    name: 'requiresSoil',
    category: 'dependency',
    description: 'Plants require soil tile at same position',
    validator: (component, allComponents) => {
      if (component.category !== 'plant') return { valid: true, severity: 'info' };
      const { x, z } = component.position;
      const soilTile = allComponents.find(c =>
        c.category === 'tile' &&
        c.type.includes('Soil') &&
        c.position.x === x &&
        c.position.z === z
      );
      return {
        valid: !!soilTile,
        message: soilTile ? undefined : 'Plant requires soil tile at same position',
        severity: 'error',
        suggestedFix: `Add soil tile at (${x}, ${z})`
      };
    }
  },
  attachToPlant: {
    name: 'attachToPlant',
    category: 'dependency',
    description: 'Irrigation components must attach to plants',
    validator: (component, allComponents) => {
      if (component.type !== 'Dripper Module') return { valid: true, severity: 'info' };
      const { x, z } = component.position;
      const plant = allComponents.find(c =>
        c.category === 'plant' &&
        c.position.x === x &&
        c.position.z === z
      );
      return {
        valid: !!plant,
        message: plant ? undefined : 'Dripper must be attached to a plant at same position',
        severity: 'error',
        suggestedFix: `Add plant at (${x}, ${z}) or move dripper to plant location`
      };
    }
  },
};

// ===== Validation System =====
function validateComponent(component: FullyDefinedComponent, allComponents: FullyDefinedComponent[]): ConstraintViolation[] {
  const violations: ConstraintViolation[] = [];
  component.constraints.forEach(constraintName => {
    const rule = constraintRules[constraintName];
    if (rule) {
      const result = rule.validator(component, allComponents);
      if (!result.valid) {
        violations.push({
          constraint: constraintName,
          message: result.message || 'Constraint violation',
          severity: result.severity,
          suggestedFix: result.suggestedFix,
        });
      }
    }
  });
  return violations;
}

// ==== Advanced Layer Management System ====
interface LayerDefinition {
  name: string;
  icon: string;
  color: string;
  zIndexBase: number;
  visible: boolean;
  locked: boolean;
  opacity: number;
  description: string;
  renderOrder: number;
}
const layerSystem: Record<string, LayerDefinition> = {
  tiles: {
    name: 'Base Tiles',
    icon: '🟫',
    color: '#8B4513',
    zIndexBase: 0,
    visible: true,
    locked: false,
    opacity: 1.0,
    description: 'Soil and pathway foundation',
    renderOrder: 1,
  },
  irrigation: {
    name: 'Irrigation System',
    icon: '💧',
    color: '#3B82F6',
    zIndexBase: 10,
    visible: true,
    locked: false,
    opacity: 0.8,
    description: 'Water distribution network',
    renderOrder: 2,
  },
  plants: {
    name: 'Plant Layer',
    icon: '🌱',
    color: '#22C55E',
    zIndexBase: 20,
    visible: true,
    locked: false,
    opacity: 1.0,
    description: 'Blueberry bushes and vegetation',
    renderOrder: 3,
  },
  structure: {
    name: 'Greenhouse Structure',
    icon: '🏗️',
    color: '#6B7280',
    zIndexBase: 40,
    visible: false,
    locked: false,
    opacity: 0.6,
    description: 'Structural framework and supports',
    renderOrder: 4,
  },
  labels: {
    name: 'Labels & Markers',
    icon: '🏷️',
    color: '#F59E0B',
    zIndexBase: 50,
    visible: false,
    locked: false,
    opacity: 1.0,
    description: 'Zone labels and identification',
    renderOrder: 5,
  },
  utility: {
    name: 'Utilities & Sensors',
    icon: '⚡',
    color: '#8B5CF6',
    zIndexBase: 30,
    visible: false,
    locked: false,
    opacity: 0.9,
    description: 'Environmental monitoring equipment',
    renderOrder: 6,
  },
};

// ==== Sample Data Generation ====
function generateSampleFarmData(): { components: FullyDefinedComponent[]; metadata: any } {
  const components: FullyDefinedComponent[] = [];
  const GRID_WIDTH = 20;
  const GRID_HEIGHT = 10;
  const coordToId = (x: number, z: number) => String.fromCharCode(65 + z) + (x + 1);

  // 1. Soil Tiles
  for (let x = 0; x < GRID_WIDTH; x++) {
    for (let z = 0; z < GRID_HEIGHT; z++) {
      const coordinate = coordToId(x, z);
      const position = calculateIsometricPosition(x, z);
      components.push({
        id: `tile-${coordinate}`,
        coordinate,
        type: 'Soil Tile',
        category: 'tile',
        layer: 'tiles',
        sprite: 'tile-soil',
        constraints: ['snapToGrid', 'withinBounds'],
        position: { x, z, ...position },
        visible: true,
        zIndex: 0
      });
    }
  }
  // 2. Titan plants (A-F, every other)
  for (let x = 1; x < GRID_WIDTH; x += 2) {
    for (let z = 1; z <= 5; z += 2) {
      const coordinate = coordToId(x, z);
      const position = calculateLayeredPosition(x, z, "plants");
      components.push({
        id: `plant-${coordinate}`,
        coordinate,
        type: "Titan Plant",
        category: "plant",
        layer: "plants",
        sprite: "shrub-titan",
        constraints: ['snapToGrid', 'withinBounds', 'requiresSoil', 'titanZoneOnly'],
        position: { x, z, ...position },
        visible: true,
        zIndex: position.zIndex,
        label: coordinate,
        properties: {
          variety: "Northern Highbush",
          matureHeight: "1.2-1.8m",
          harvestSeason: "mid-summer",
          plantedDate: "2024-03-15"
        }
      });
      // Dripper for each plant
      const dripperPosition = calculateLayeredPosition(x, z, "irrigation");
      components.push({
        id: `dripper-${coordinate}`,
        coordinate,
        type: "Dripper Module",
        category: "irrigation",
        layer: "irrigation",
        sprite: "dripper-module",
        constraints: ['snapToGrid', 'attachToPlant'],
        position: { x, z, ...dripperPosition },
        visible: true,
        zIndex: dripperPosition.zIndex,
        properties: {
          flowRate: "4L/hour",
          pressure: "2.5 bar",
          status: "active"
        }
      });
    }
  }
  // 3. Biloxi plants (G-J, every other)
  for (let x = 1; x < GRID_WIDTH; x += 2) {
    for (let z = 7; z <= 9; z += 2) {
      const coordinate = coordToId(x, z);
      const position = calculateLayeredPosition(x, z, "plants");
      components.push({
        id: `plant-${coordinate}`,
        coordinate,
        type: "Biloxi Plant",
        category: "plant",
        layer: "plants",
        sprite: "shrub-biloxi",
        constraints: ['snapToGrid', 'withinBounds', 'requiresSoil', 'biloxiZoneOnly'],
        position: { x, z, ...position },
        visible: true,
        zIndex: position.zIndex,
        label: coordinate,
        properties: {
          variety: "Southern Highbush",
          matureHeight: "1.0-1.5m",
          harvestSeason: "early summer",
          plantedDate: "2024-03-20"
        }
      });
      // Dripper for each plant
      const dripperPosition = calculateLayeredPosition(x, z, "irrigation");
      components.push({
        id: `dripper-${coordinate}`,
        coordinate,
        type: "Dripper Module",
        category: "irrigation",
        layer: "irrigation",
        sprite: "dripper-module",
        constraints: ['snapToGrid', 'attachToPlant'],
        position: { x, z, ...dripperPosition },
        visible: true,
        zIndex: dripperPosition.zIndex,
        properties: {
          flowRate: "4L/hour",
          pressure: "2.5 bar",
          status: "active"
        }
      });
    }
  }
  // 4. Irrigation infrastructure
  for (let z = 1; z <= 9; z += 2) {
    for (let x = 0; x < GRID_WIDTH; x += 4) {
      const coordinate = coordToId(x, z);
      const position = calculateLayeredPosition(x, z, "irrigation");
      components.push({
        id: `pipe-h-${coordinate}`,
        coordinate,
        type: "Horizontal Pipe",
        category: "irrigation",
        layer: "irrigation",
        sprite: "drip-pipe-horizontal",
        constraints: ['snapToGrid', 'withinBounds'],
        position: { x, z, ...position },
        visible: true,
        zIndex: position.zIndex,
        properties: {
          diameter: "25mm",
          material: "PE",
          maxFlow: "50L/min"
        }
      });
    }
  }
  // 5. Main supply lines
  for (let z = 0; z < GRID_HEIGHT; z += 2) {
    const coordinate = coordToId(0, z);
    const position = calculateLayeredPosition(0, z, "irrigation");
    components.push({
      id: `main-${coordinate}`,
      coordinate,
      type: "Main Pipeline",
      category: "irrigation",
      layer: "irrigation",
      sprite: "pipe-main-line",
      constraints: ['snapToGrid', 'withinBounds'],
      position: { x: 0, z, ...position },
      visible: true,
      zIndex: position.zIndex,
      properties: {
        diameter: "50mm",
        pressure: "2.5 bar",
        material: "PVC",
        capacity: "200L/min"
      }
    });
  }
  // 6. Structure frame
  for (let x = 6; x < GRID_WIDTH; x += 6) {
    for (let z = 0; z < GRID_HEIGHT; z += 5) {
      const coordinate = coordToId(x, z);
      const position = calculateLayeredPosition(x, z, "structure");
      components.push({
        id: `structure-${coordinate}`,
        coordinate,
        type: "Support Frame",
        category: "structure",
        layer: "structure",
        sprite: "structure-frame",
        constraints: ['snapToGrid', 'withinBounds'],
        position: { x, z, ...position },
        visible: true,
        zIndex: position.zIndex,
        properties: {
          material: "galvanized steel",
          height: "3m",
          loadCapacity: "500kg"
        }
      });
    }
  }
  // 7. Utility sensors
  for (let x = 4; x < GRID_WIDTH; x += 8) {
    for (let z = 2; z < GRID_HEIGHT; z += 4) {
      const coordinate = coordToId(x, z);
      const position = calculateLayeredPosition(x, z, "utility");
      components.push({
        id: `sensor-${coordinate}`,
        coordinate,
        type: "Environment Sensor",
        category: "utility",
        layer: "utility",
        sprite: "utility-sensor",
        constraints: ['snapToGrid', 'withinBounds'],
        position: { x, z, ...position },
        visible: true,
        zIndex: position.zIndex,
        properties: {
          sensors: ["temperature", "humidity", "light"],
          range: "10m radius",
          battery: "90%",
          lastReading: new Date().toISOString()
        }
      });
    }
  }
  // 8. Zone labels
  const titanLabelPos = calculateLayeredPosition(10, 2, "labels");
  components.push({
    id: "label-titan-zone",
    coordinate: "C11",
    type: "Titan Zone Label",
    category: "label",
    layer: "labels",
    sprite: "plant-label-titan",
    constraints: ['snapToGrid'],
    position: { x: 10, z: 2, ...titanLabelPos },
    visible: true,
    zIndex: titanLabelPos.zIndex,
    label: "TITAN ZONE (A-F)",
  });
  const biloxiLabelPos = calculateLayeredPosition(10, 7, "labels");
  components.push({
    id: "label-biloxi-zone",
    coordinate: "H11",
    type: "Biloxi Zone Label",
    category: "label",
    layer: "labels",
    sprite: "plant-label-biloxi",
    constraints: ['snapToGrid'],
    position: { x: 10, z: 7, ...biloxiLabelPos },
    visible: true,
    zIndex: biloxiLabelPos.zIndex,
    label: "BILOXI ZONE (G-J)",
  });
  const titanPlants = components.filter(c => c.type === "Titan Plant").length;
  const biloxiPlants = components.filter(c => c.type === "Biloxi Plant").length;
  const totalDrippers = components.filter(c => c.type === "Dripper Module").length;
  return {
    components,
    metadata: {
      version: "1.0",
      created: new Date().toISOString(),
      gridSize: { width: GRID_WIDTH, height: GRID_HEIGHT },
      totalComponents: components.length,
      description: "Complete blueberry greenhouse layout with all systems",
      statistics: {
        titanPlants,
        biloxiPlants,
        totalPlants: titanPlants + biloxiPlants,
        totalDrippers,
        irrigationCoverage: Math.round((totalDrippers / (titanPlants + biloxiPlants)) * 100),
        gridUtilization: Math.round(((titanPlants + biloxiPlants) / 200) * 100)
      }
    }
  };
}

// ========================================
// == The Ultimate Blueberry CAD Designer ==
// ========================================
const BlueberryGreenhouseDesigner: React.FC = () => {
  // State
  const [components, setComponents] = useState<FullyDefinedComponent[]>([]);
  const [visibleLayers, setVisibleLayers] = useState<Set<string>>(new Set(['tiles', 'plants', 'irrigation']));
  const [selectedComponent, setSelectedComponent] = useState<FullyDefinedComponent | null>(null);
  const [showGrid, setShowGrid] = useState(true);
  const [showConstraints, setShowConstraints] = useState(false);
  const [layerOpacity, setLayerOpacity] = useState<Record<string, number>>({});

  // Sample data initialization
  useEffect(() => {
    const sampleData = generateSampleFarmData();
    setComponents(sampleData.components);
  }, []);

  // Handler: component selection
  const handleComponentClick = (component: FullyDefinedComponent) => {
    setSelectedComponent(component);
  };
  const handleLayerToggle = (layerName: string) => {
    setVisibleLayers(prev => {
      const newSet = new Set(prev);
      if (newSet.has(layerName)) newSet.delete(layerName);
      else newSet.add(layerName);
      return newSet;
    });
  };
  const exportData = () => {
    const exportData = {
      metadata: {
        version: '1.0',
        exported: new Date().toISOString(),
        totalComponents: components.length
      },
      components,
      layerStates: Object.fromEntries(
        Object.keys(layerSystem).map(layer => [layer, visibleLayers.has(layer)])
      )
    };
    const blob = new Blob([JSON.stringify(exportData, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "blueberry-farm-layout.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  // Filter for visible components
  const visibleComponents = useMemo(() =>
    components.filter(component => visibleLayers.has(component.layer)),
    [components, visibleLayers]
  );

  // Calculate statistics
  const statistics = useMemo(() => {
    const plants = components.filter(c => c.category === "plant");
    const drippers = components.filter(c => c.type === "Dripper Module");
    const titanPlants = plants.filter(p => p.type === "Titan Plant");
    const biloxiPlants = plants.filter(p => p.type === "Biloxi Plant");
    return {
      totalPlants: plants.length,
      titanPlants: titanPlants.length,
      biloxiPlants: biloxiPlants.length,
      totalDrippers: drippers.length,
      irrigationCoverage: plants.length > 0 ? Math.round((drippers.length / plants.length) * 100) : 0,
      gridUtilization: Math.round((plants.length / 200) * 100),
      constraintViolations: components.reduce((total, c) => {
        const violations = validateComponent(c, components);
        return total + violations.filter(v => v.severity === "error").length;
      }, 0)
    };
  }, [components]);

  return (
    <div className="h-screen bg-gradient-to-br from-green-50 to-blue-50 flex flex-col">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200 p-4 sticky top-0 z-50">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-gray-800 flex items-center gap-2">
              🌱 Blueberry Greenhouse Designer
            </h1>
            <div className="text-sm text-gray-600">
              20×10m Grid • {statistics.totalPlants} Plants • {statistics.irrigationCoverage}% Irrigation Coverage
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setShowGrid(v => !v)}
              className={`px-4 py-2 rounded-lg border hover:shadow-md transition-colors ${showGrid ? "bg-blue-500 text-white border-blue-500" : "bg-white text-gray-700 border-gray-300"}`}>
              📏 Grid
            </button>
            <button
              onClick={() => setShowConstraints(v => !v)}
              className={`px-4 py-2 rounded-lg border hover:shadow-md transition-colors ${showConstraints ? "bg-red-500 text-white border-red-500" : "bg-white text-gray-700 border-gray-300"}`}>
              🔗 Constraints
            </button>
            <button
              onClick={exportData}
              className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-colors shadow"
            >
              📤 Export
            </button>
          </div>
        </div>
      </header>
      <div className="flex flex-1 overflow-hidden">
        {/* === Sidebar === */}
        <aside className="w-80 bg-white shadow-lg border-r border-gray-200 overflow-y-auto hidden md:block">
          {/* Layer Management */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-gray-800">
              <span>🎛️</span> Layer Control
            </h3>
            <div className="space-y-3">
              {Object.entries(layerSystem)
                .sort(([, a], [, b]) => a.renderOrder - b.renderOrder)
                .map(([layerName, layer]) => (
                  <div key={layerName} className="p-3 border rounded-lg hover:bg-gray-50 transition-colors">
                    <div className="flex items-center justify-between mb-2">
                      <label className="flex items-center gap-3 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={visibleLayers.has(layerName)}
                          onChange={() => handleLayerToggle(layerName)}
                          className="w-4 h-4 rounded border-gray-300 text-blue-600"
                        />
                        <span className="text-lg">{layer.icon}</span>
                        <span className="font-medium" style={{ color: layer.color }}>
                          {layer.name}
                        </span>
                      </label>
                      {visibleLayers.has(layerName) && (
                        <div className="flex items-center gap-2">
                          <span className="w-2 h-2 rounded-full bg-green-500"></span>
                          <span className="text-xs text-gray-500">
                            {Math.round((layerOpacity[layerName] || layer.opacity) * 100)}%
                          </span>
                        </div>
                      )}
                    </div>
                    {visibleLayers.has(layerName) && (
                      <div className="mt-2">
                        <input
                          type="range"
                          min="0"
                          max="1"
                          step="0.1"
                          value={layerOpacity[layerName] || layer.opacity}
                          onChange={e => setLayerOpacity(prev => ({
                            ...prev,
                            [layerName]: parseFloat(e.target.value)
                          }))}
                          className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
                          style={{ accentColor: layer.color }}
                        />
                      </div>
                    )}
                    <p className="text-xs text-gray-500 mt-1">{layer.description}</p>
                  </div>
                ))}
            </div>
          </div>
          {/* Statistics Panel */}
          <div className="p-4 border-b border-gray-200">
            <h3 className="font-bold mb-4 flex items-center gap-2 text-gray-800">
              📊 Farm Statistics
            </h3>
            <div className="space-y-3">
              <div className="flex justify-between items-center p-2 bg-blue-50 rounded">
                <span className="text-sm text-gray-700">Total Plants</span>
                <span className="font-bold text-blue-600">{statistics.totalPlants}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-green-50 rounded">
                <span className="text-sm text-gray-700">Titan Plants</span>
                <span className="font-bold text-green-600">{statistics.titanPlants}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-purple-50 rounded">
                <span className="text-sm text-gray-700">Biloxi Plants</span>
                <span className="font-bold text-purple-600">{statistics.biloxiPlants}</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-cyan-50 rounded">
                <span className="text-sm text-gray-700">Irrigation Coverage</span>
                <span className="font-bold text-cyan-600">{statistics.irrigationCoverage}%</span>
              </div>
              <div className="flex justify-between items-center p-2 bg-orange-50 rounded">
                <span className="text-sm text-gray-700">Grid Utilization</span>
                <span className="font-bold text-orange-600">{statistics.gridUtilization}%</span>
              </div>
              {statistics.constraintViolations > 0 && (
                <div className="flex justify-between items-center p-2 bg-red-50 rounded">
                  <span className="text-sm text-gray-700">Constraint Errors</span>
                  <span className="font-bold text-red-600">{statistics.constraintViolations}</span>
                </div>
              )}
            </div>
          </div>
          {/* Component Inspector */}
          {selectedComponent && (
            <div className="p-4">
              <h3 className="font-bold mb-4 flex items-center gap-2 text-gray-800">
                🔍 Component Inspector
              </h3>
              <div className="space-y-3">
                <div>
                  <label className="text-sm font-medium text-gray-700">Type</label>
                  <div className="text-lg font-bold text-blue-600">{selectedComponent.type}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Coordinate</label>
                  <div className="text-lg font-bold text-green-600">{selectedComponent.coordinate}</div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Position</label>
                  <div className="text-sm text-gray-600">
                    X: {selectedComponent.position.x}, Z: {selectedComponent.position.z}
                  </div>
                </div>
                <div>
                  <label className="text-sm font-medium text-gray-700">Layer</label>
                  <div className="text-sm text-gray-600 capitalize">{selectedComponent.layer}</div>
                </div>
                {selectedComponent.properties && (
                  <div>
                    <label className="text-sm font-medium text-gray-700">Properties</label>
                    <div className="text-xs text-gray-600 bg-gray-50 p-2 rounded mt-1">
                      {Object.entries(selectedComponent.properties).map(([key, value]) => (
                        <div key={key} className="flex justify-between">
                          <span className="capitalize">{key}:</span>
                          <span>{String(value)}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
                {/* Constraint Violations */}
                {(() => {
                  const violations = validateComponent(selectedComponent, components);
                  return violations.length > 0 && (
                    <div>
                      <label className="text-sm font-medium text-red-700">Constraint Violations</label>
                      <div className="space-y-1 mt-1">
                        {violations.map((violation, index) => (
                          <div key={index} className={`text-xs p-2 rounded ${
                            violation.severity === 'error' ? 'bg-red-50 text-red-700' :
                            violation.severity === 'warning' ? 'bg-yellow-50 text-yellow-700' :
                            'bg-blue-50 text-blue-700'
                          }`}>
                            <div className="font-medium">{violation.constraint}</div>
                            <div>{violation.message}</div>
                            {violation.suggestedFix && (
                              <div className="mt-1 text-xs opacity-75">💡 {violation.suggestedFix}</div>
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  );
                })()}
              </div>
            </div>
          )}
        </aside>
        {/* Main Isometric View */}
        <main className="flex-1 overflow-hidden relative">
          <div className="absolute inset-0 overflow-auto">
            <div className="min-w-[1200px] min-h-[800px] relative">
              {/* Grid Overlay */}
              {showGrid && (
                <svg className="absolute inset-0 pointer-events-none" style={{ zIndex: 1000, width: "100%", height: "100%" }}>
                  {Array.from({ length: 21 }, (_, x) =>
                    Array.from({ length: 11 }, (_, z) => {
                      const pos = calculateIsometricPosition(x, z);
                      return (
                        <g key={`grid-${x}-${z}`}>
                          {/* Vertical grid lines */}
                          {x < 20 && (
                            <line
                              x1={pos.screenX}
                              y1={pos.screenY}
                              x2={calculateIsometricPosition(x, z + 1).screenX}
                              y2={calculateIsometricPosition(x, z + 1).screenY}
                              stroke="#D1D5DB"
                              strokeWidth="1"
                              opacity="0.5"
                            />
                          )}
                          {/* Horizontal grid lines */}
                          {z < 10 && (
                            <line
                              x1={pos.screenX}
                              y1={pos.screenY}
                              x2={calculateIsometricPosition(x + 1, z).screenX}
                              y2={calculateIsometricPosition(x + 1, z).screenY}
                              stroke="#D1D5DB"
                              strokeWidth="1"
                              opacity="0.5"
                            />
                          )}
                          {/* Grid coordinate labels */}
                          {x < 20 && z < 10 && (
                            <text
                              x={pos.screenX + 16}
                              y={pos.screenY + 4}
                              fontSize="8"
                              fill="#9CA3AF"
                              textAnchor="middle"
                            >
                              {String.fromCharCode(65 + z)}{x + 1}
                            </text>
                          )}
                        </g>
                      );
                    })
                  )}
                </svg>
              )}
              {/* Isometric Components */}
              {visibleComponents
                .sort((a, b) => a.zIndex - b.zIndex)
                .map(component => (
                  <div
                    key={component.id}
                    className={`absolute cursor-pointer transition-all duration-200 hover:scale-105 ${
                      selectedComponent?.id === component.id ? "ring-2 ring-blue-500 ring-offset-2" : ""
                    }`}
                    style={{
                      left: component.position.screenX,
                      top: component.position.screenY,
                      transform: "translate(-50%, -50%)",
                      zIndex: component.zIndex,
                      opacity: layerOpacity[component.layer] ?? layerSystem[component.layer]?.opacity ?? 1,
                      userSelect: "none",
                    }}
                    onClick={() => handleComponentClick(component)}
                    title={`${component.type} at ${component.coordinate}`}
                  >
                    <img
                      src={spriteDataUrls[component.sprite] || spriteDataUrls["fallback"]}
                      alt={component.type}
                      className="block"
                      style={{ pointerEvents: "none" }}
                      onError={e => {
                        (e.target as HTMLImageElement).src = spriteDataUrls["fallback"];
                      }}
                    />
                    {/* Component Label (if visible) */}
                    {component.label && visibleLayers.has("labels") && (
                      <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 text-xs bg-black bg-opacity-75 text-white px-2 py-1 rounded whitespace-nowrap">
                        {component.label}
                      </div>
                    )}
                    {/* Constraint Violation Indicator */}
                    {showConstraints && (() => {
                      const violations = validateComponent(component, components);
                      const errorCount = violations.filter(v => v.severity === "error").length;
                      const warningCount = violations.filter(v => v.severity === "warning").length;
                      return (errorCount > 0 || warningCount > 0) && (
                        <div className={`absolute -top-2 -right-2 w-5 h-5 rounded-full text-xs text-white flex items-center justify-center ${
                          errorCount > 0 ? "bg-red-500" : "bg-yellow-500"
                        }`}
                          title={errorCount > 0 ? "Constraint error" : "Constraint warning"}
                        >
                          {errorCount || warningCount}
                        </div>
                      );
                    })()}
                  </div>
                ))}
              {/* Zone Legend */}
              <div className="absolute top-4 left-4 space-y-2 z-50">
                <div className="bg-blue-100 border-l-4 border-blue-500 p-3 rounded">
                  <div className="text-sm font-medium text-blue-800">Titan Zone (A-F)</div>
                  <div className="text-xs text-blue-600">Northern Highbush • Rows 0-5</div>
                </div>
                <div className="bg-purple-100 border-l-4 border-purple-500 p-3 rounded">
                  <div className="text-sm font-medium text-purple-800">Biloxi Zone (G-J)</div>
                  <div className="text-xs text-purple-600">Southern Highbush • Rows 6-9</div>
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
      {/* Mobile warning */}
      <div className="md:hidden p-6 text-center text-red-800 bg-yellow-100 border-t border-yellow-400">
        <span className="font-bold">Desktop required:</span> This tool is best viewed on a laptop or desktop screen.
      </div>
    </div>
  );
};

export default BlueberryGreenhouseDesigner;
