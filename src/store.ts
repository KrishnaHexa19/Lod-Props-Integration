import { makeAutoObservable } from "mobx";
import * as THREE from "three";

export interface ShelfPosition {
  cabinetIndex: number;
  shelfIndex: number; // 0 to 4 for the intermediate shelves
  position: THREE.Vector3;
}

class AppStore {
  cabinetCount = 3;
  
  // Cabinet Dimensions (meters)
  cabinetWidth = 0.8;
  cabinetHeight = 2.0;
  cabinetDepth = 0.4;
  boardThickness = 0.02;

  constructor() {
    makeAutoObservable(this);
  }

  setCabinetCount(count: number) {
    this.cabinetCount = Math.max(1, Math.min(10, count));
  }

  // Helper to get the world position of a specific intermediate shelf center
  // shelfIndex is 0-4 (the 5 shelves in between)
  getShelfPosition(cabinetIndex: number, shelfIndex: number): THREE.Vector3 {
    const spacing = this.cabinetWidth + 0.1;
    const startX = -((this.cabinetCount - 1) * spacing) / 2;
    const x = startX + cabinetIndex * spacing;
    
    // There are 5 shelves + top/bottom = 7 boards total.
    // This creates 6 equal vertical spaces.
    const verticalGap = (this.cabinetHeight - this.boardThickness) / 6;
    const y = -(this.cabinetHeight / 2) + (shelfIndex + 1) * verticalGap;
    
    return new THREE.Vector3(x, y, 0);
  }

  get allShelfPositions(): ShelfPosition[] {
    const positions: ShelfPosition[] = [];
    for (let c = 0; c < this.cabinetCount; c++) {
      for (let s = 0; s < 5; s++) {
        positions.push({
          cabinetIndex: c,
          shelfIndex: s,
          position: this.getShelfPosition(c, s),
        });
      }
    }
    return positions;
  }
}

export const store = new AppStore();
