import type { AmbientSound } from '@shared/schema';

export const AMBIENT_SOUNDS: AmbientSound[] = [
  {
    id: 'whitenoise',
    name: 'White',
    icon: 'fas fa-broadcast-tower',
    color: '#6b7280',
    active: false,
  },
  {
    id: 'pinknoise',
    name: 'Pink',
    icon: 'fas fa-water',
    color: '#ec4899',
    active: false,
  },
  {
    id: 'brownnoise',
    name: 'Brown',
    icon: 'fas fa-mountain',
    color: '#a16207',
    active: false,
  },
  {
    id: 'greynoise',
    name: 'Grey',
    icon: 'fas fa-waves',
    color: '#6b7280',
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

// Generate pink noise (1/f noise - deeper, softer than white noise)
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

// Generate brown noise (red noise - deeper, more bass-heavy)
export function generateBrownNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const frameCount = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);

  let lastOut = 0;
  for (let i = 0; i < frameCount; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5; // Amplify
  }

  return buffer;
}

// Generate grey noise (psychoacoustic white noise - balanced for human perception)
export function generateGreyNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const frameCount = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, frameCount, sampleRate);
  const output = buffer.getChannelData(0);

  // Grey noise is white noise shaped by the inverse of the equal-loudness curve
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0;
  
  for (let i = 0; i < frameCount; i++) {
    const white = Math.random() * 2 - 1;
    // Apply filtering to approximate psychoacoustic weighting
    b0 = 0.97 * b0 + white * 0.08;
    b1 = 0.86 * b1 + white * 0.23;
    b2 = 0.69 * b2 + white * 0.45;
    b3 = 0.34 * b3 + white * 0.71;
    output[i] = (b0 + b1 + b2 + b3) * 0.25;
  }

  return buffer;
}
export interface AmbientSound {
  id: string;
  name: string;
  icon: string;
  color: string;
}

export const AMBIENT_SOUNDS: AmbientSound[] = [
  {
    id: 'whitenoise',
    name: 'White Noise',
    icon: 'fas fa-wave-square',
    color: '#8B5CF6'
  },
  {
    id: 'pinknoise',
    name: 'Pink Noise',
    icon: 'fas fa-water',
    color: '#EC4899'
  },
  {
    id: 'brownnoise',
    name: 'Brown Noise',
    icon: 'fas fa-mountain',
    color: '#A16207'
  },
  {
    id: 'greynoise',
    name: 'Grey Noise',
    icon: 'fas fa-wind',
    color: '#6B7280'
  }
];

export function generateWhiteNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const length = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  for (let i = 0; i < length; i++) {
    output[i] = Math.random() * 2 - 1;
  }

  return buffer;
}

export function generatePinkNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const length = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  let b0 = 0, b1 = 0, b2 = 0, b3 = 0, b4 = 0, b5 = 0, b6 = 0;

  for (let i = 0; i < length; i++) {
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

export function generateBrownNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const length = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  let lastOut = 0.0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    output[i] = (lastOut + (0.02 * white)) / 1.02;
    lastOut = output[i];
    output[i] *= 3.5;
  }

  return buffer;
}

export function generateGreyNoise(audioContext: AudioContext, duration: number): AudioBuffer {
  const sampleRate = audioContext.sampleRate;
  const length = sampleRate * duration;
  const buffer = audioContext.createBuffer(1, length, sampleRate);
  const output = buffer.getChannelData(0);

  // Grey noise is psychoacoustically balanced
  let b0 = 0, b1 = 0, b2 = 0, b3 = 0;

  for (let i = 0; i < length; i++) {
    const white = Math.random() * 2 - 1;
    b0 = 0.99765 * b0 + white * 0.0990460;
    b1 = 0.96300 * b1 + white * 0.2965164;
    b2 = 0.57000 * b2 + white * 1.0526913;
    output[i] = (b0 + b1 + b2 + white * 0.1848) * 0.05;
    b3 = white * 0.3235;
  }

  return buffer;
}
