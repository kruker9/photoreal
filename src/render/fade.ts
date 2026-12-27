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
  // the opacity of the image holds the share of indirect light, which the shade of the nooks darkens: a sheet of water
  // hides that of the bottom
  blendSrcAlpha: T.ZeroFactor,
  blendDstAlpha: T.OneMinusSrcAlphaFactor,
  side: T.DoubleSide,
} as const;
