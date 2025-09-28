import { CSSProperties } from 'react';

export function clamp(n: number, low?: number, high?: number) : number {
  if (low !== undefined && n < low) {
    return low;
  }
  if (high !== undefined && n > high) {
    return high;
  }

  return n;
}

export function unlerp(t: number, min: number, max: number): number {
  if (t < min || t > max) throw RangeError(`t was ${t}`);

  return (t - min) / (max - min);
}

export function lerp(t: number, min: number, max: number): number {
  if (t < 0 || t > 1) throw RangeError(`t was ${t}`);

  return t*max + (1 - t)*min;
}

export function cssVar(name: string, value: string | number): CSSProperties {
  if (!name.startsWith('--')) {
    throw TypeError(`${name} is not a CSS variable name`);
  }
  return {[name]: value} as CSSProperties;
}
