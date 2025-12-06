// Copyright 2024 The Chromium Authors
// Use of this source code is governed by a BSD-style license that can be
// found in the LICENSE file.

import { IS_HIDPI } from './constants.js';
import { getRandomNum } from './utils.js';

export class Cloud {
  /**
   * Cloud background item.
   * Similar to an obstacle object but without collision boxes.
   * @param {HTMLCanvasElement} canvas Canvas element.
   * @param {Object} spritePos Position of image in sprite.
   * @param {number} containerWidth
   */
  constructor(canvas, spritePos, containerWidth) {
    this.canvas = canvas;
    this.canvasCtx = /** @type {CanvasRenderingContext2D} */ (
      this.canvas.getContext('2d')
    );
    this.spritePos = spritePos;
    this.containerWidth = containerWidth;
    this.xPos = containerWidth;
    this.yPos = 0;
    this.remove = false;
    this.gap = getRandomNum(
      Cloud.config.MIN_CLOUD_GAP,
      Cloud.config.MAX_CLOUD_GAP
    );

    this.init();
  }

  /**
   * Initialise the cloud. Sets the Cloud height.
   */
  init() {
    // ========== CLOUD HEIGHT ==========
    // Fixed height - all clouds at same level (straight line)
    // Change this value to move clouds up or down:
    // Lower number = higher on screen (e.g., 20 = very high)
    // Higher number = lower on screen (e.g., 70 = low)
    this.yPos = 15;
    // ==================================

    this.draw();
  }

  /**
   * Draw the cloud.
   */
  draw() {
    this.canvasCtx.save();
    let sourceWidth = Cloud.config.WIDTH;
    let sourceHeight = Cloud.config.HEIGHT;
    const outputWidth = sourceWidth;
    const outputHeight = sourceHeight;
    if (IS_HIDPI) {
      sourceWidth *= 2;
      sourceHeight *= 2;
    }

    // Apply filter to make clouds SKY BLUE
    // You can adjust the hue-rotate value to change the blue shade
    // hue-rotate(190deg) = sky blue
    // hue-rotate(210deg) = deeper blue
    // hue-rotate(180deg) = cyan/turquoise
    if (window.matchMedia('(prefers-color-scheme: dark)').matches) {
this.canvasCtx.filter =
  'sepia(1) saturate(6) hue-rotate(600deg) brightness(1.3)';
    } else {
      this.canvasCtx.filter = 'invert(1) sepia(1) saturate(3) hue-rotate(130deg) brightness(0.9)';
    }

    this.canvasCtx.drawImage(
      window.Runner.imageSprite,
      this.spritePos.x,
      this.spritePos.y,
      sourceWidth,
      sourceHeight,
      this.xPos,
      this.yPos,
      outputWidth,
      outputHeight
    );

    this.canvasCtx.restore();
  }

  /**
   * Update the cloud position.
   * @param {number} speed
   */
  update(speed) {
    if (!this.remove) {
      this.xPos -= Math.ceil(speed);
      this.draw();

      // Mark as removable if no longer in the canvas.
      if (!this.isVisible()) {
        this.remove = true;
      }
    }
  }

  /**
   * Check if the cloud is visible on the stage.
   * @return {boolean}
   */
  isVisible() {
    return this.xPos + Cloud.config.WIDTH > 0;
  }
}

/**
 * Cloud object config.
 * @enum {number}
 */
Cloud.config = {
  HEIGHT: 14,
  MAX_CLOUD_GAP: 400,
  MAX_SKY_LEVEL: 30,
  MIN_CLOUD_GAP: 100,
  MIN_SKY_LEVEL: 71,
  WIDTH: 46,
};