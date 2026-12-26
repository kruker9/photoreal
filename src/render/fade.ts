import * as T from 'three';

/** Transparent surfaces, drawn after everything else. */
export const FADE = {
  glslVersion: T.GLSL3,
  transparent: true,
  depthWrite: false,
  blending: T.CustomBlending,
  blendEquation: T.AddEquation,
  blendSrc: T.OneFactor,
  blendDst: T.OneMinusSrcAlphaFactor,
  blendSrcAlpha: T.ZeroFactor,
  blendDstAlpha: T.OneFactor,
  side: T.DoubleSide,
} as const;
