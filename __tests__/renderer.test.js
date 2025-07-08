import { Renderer } from '../renderer.js';

describe('Renderer', () => {
  let canvas, renderer;
  beforeEach(() => {
    canvas = document.createElement('canvas');
    renderer = new Renderer(canvas);
  });

  test('can clear the canvas', () => {
    expect(() => renderer.clear()).not.toThrow();
  });

  test('can draw walls', () => {
    expect(() => renderer.drawWalls([{ x: 1, y: 2 }])).not.toThrow();
  });

  test('can draw dots', () => {
    expect(() => renderer.drawDots([{ x: 1, y: 2 }])).not.toThrow();
  });

  test('can draw power pellets', () => {
    expect(() => renderer.drawPowerPellets([{ x: 1, y: 2 }])).not.toThrow();
  });
}); 