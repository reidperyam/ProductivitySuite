import type { AmbientSound } from '@shared/schema';

export const AMBIENT_SOUNDS: AmbientSound[] = [
  {
    id: 'rain',
    name: 'Rain',
    icon: 'fas fa-cloud-rain',
    color: '#3b82f6',
    active: false,
  },
  {
    id: 'forest',
    name: 'Forest',
    icon: 'fas fa-tree',
    color: '#10b981',
    active: false,
  },
  {
    id: 'ocean',
    name: 'Ocean',
    icon: 'fas fa-water',
    color: '#06b6d4',
    active: false,
  },
  {
    id: 'whitenoise',
    name: 'White Noise',
    icon: 'fas fa-broadcast-tower',
    color: '#6b7280',
    active: false,
  },
  {
    id: 'cafe',
    name: 'Cafe',
    icon: 'fas fa-coffee',
    color: '#d97706',
    active: false,
  },
  {
    id: 'fireplace',
    name: 'Fireplace',
    icon: 'fas fa-fire',
    color: '#f97316',
    active: false,
  },
];

// Generate white noise
export function generateWhiteNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const frameCount = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);

  for (let i = 0; i < frameCount; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

// Generate pink noise (better for rain-like sounds)
export function generatePinkNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const frameCount = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);

  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

  for (let i = 0; i < frameCount; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99886 * b0 + white * 0.0555179;
    b1 = 0.99332 * b1 + white * 0.0750759;
    b2 = 0.96900 * b2 + white * 0.1538520;
    b3 = 0.86650 * b3 + white * 0.3104856;
    b4 = 0.55000 * b4 + white * 0.5329522;
    b5 = -0.7616 * b5 - white * 0.0168980;
    output[i] = (b0 + b1 + b2 + b3 + b4 + b5 + b6 + white * 0.5362) * 0.11;
    b6 = white * 0.115926;
  }

  return buffer;
}
