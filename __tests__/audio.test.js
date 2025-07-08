import { AudioManager } from '../audio.js';

describe('AudioManager', () => {
  let audioManager;
  beforeEach(() => {
    audioManager = new AudioManager();
    // Mock AudioContext to avoid errors in test environment
    audioManager.audioContext = {
      createOscillator: () => ({
        connect: () => {},
        frequency: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} },
        type: '',
        start: () => {},
        stop: () => {}
      }),
      createGain: () => ({
        connect: () => {},
        gain: { setValueAtTime: () => {}, exponentialRampToValueAtTime: () => {} }
      }),
      currentTime: 0,
      destination: {}
    };
    audioManager.initialized = true;
    audioManager.createSounds();
  });

  test('playSound does not throw', () => {
    expect(() => audioManager.playSound('dotSound')).not.toThrow();
  });

  test('playPowerMusic does not throw', () => {
    expect(() => audioManager.playPowerMusic()).not.toThrow();
  });
}); 