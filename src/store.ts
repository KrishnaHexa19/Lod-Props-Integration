import { makeAutoObservable } from "mobx";
import * as THREE from "three";

export const INCH_TO_METER = 0.0254;

export interface ShelfPosition {
  cabinetIndex: number;
  shelfIndex: number;
  position: THREE.Vector3;
}

class AppStore {
  cabinetCount = 3;
  
  // Cabinet Dimensions (inches)
  cabinetWidthInches = 30;
  cabinetHeightInches = 80;
  cabinetDepthInches = 16;
  boardThicknessInches = 0.75;

  constructor() {
    makeAutoObservable(this);
  }

  // Getters for meter values
  get cabinetWidth() { return this.cabinetWidthInches * INCH_TO_METER; }
  get cabinetHeight() { return this.cabinetHeightInches * INCH_TO_METER; }
  get cabinetDepth() { return this.cabinetDepthInches * INCH_TO_METER; }
  get boardThickness() { return this.boardThicknessInches * INCH_TO_METER; }

  setCabinetCount(count: number) {
    this.cabinetCount = Math.max(1, Math.min(100, count));
  }

  getShelfPosition(cabinetIndex: number, shelfIndex: number): THREE.Vector3 {
    const spacing = this.cabinetWidth + (4 * INCH_TO_METER); // 4 inch gap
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
