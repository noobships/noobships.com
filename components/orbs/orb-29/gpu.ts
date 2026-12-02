import { d } from "typegpu";

/*
 * Shader by XorDev (https://x.com/XorDev), ported for Orbkit with the author's
 * permission. Non-commercial use only, with attribution to XorDev; keep this
 * notice with the file. shadercn's runtime (renderer.ts) is MIT-licensed.
 */

export const orb29Params = d.struct({
  anim: d.f32,
  c_lit: d.vec3f,
  c_wall: d.vec3f,
  inputVol: d.f32,
  outputVol: d.f32,
  p_cells: d.f32,
  p_churn: d.f32,
  p_confetti: d.f32,
  p_contrast: d.f32,
  p_coverage: d.f32,
  p_drift: d.f32,
  p_gain: d.f32,
  p_light: d.f32,
  p_pulse: d.f32,
  p_radius: d.f32,
  p_scale: d.f32,
  p_shuffle: d.f32,
  p_spin: d.f32,
  p_swirl: d.f32,
  res: d.vec2f,
  time: d.f32,
});

export const orb29Shader = /* wgsl */ `
struct Orb29Params {
  anim: f32,
  c_lit: vec3f,
  c_wall: vec3f,
  inputVol: f32,
  outputVol: f32,
  p_cells: f32,
  p_churn: f32,
  p_confetti: f32,
  p_contrast: f32,
  p_coverage: f32,
  p_drift: f32,
  p_gain: f32,
  p_light: f32,
  p_pulse: f32,
  p_radius: f32,
  p_scale: f32,
  p_shuffle: f32,
  p_spin: f32,
  p_swirl: f32,
  res: vec2f,
  time: f32,
};

@group(0) @binding(0) var<uniform> params: Orb29Params;

fn hash21(p: vec2f) -> f32 {
  return fract(sin(dot(p, vec2f(127.1, 311.7))) * 43758.5453123);
}

fn noise2d(p: vec2f) -> f32 {
  let i = floor(p);
  let f = fract(p);
  let ff = f * f * (vec2f(3.0) - f * 2.0);
  return mix(
    mix(hash21(i), hash21(i + vec2f(1.0, 0.0)), ff.x),
    mix(hash21(i + vec2f(0.0, 1.0)), hash21(i + vec2f(1.0, 1.0)), ff.x),
    ff.y
  );
}

fn fbm(pIn: vec2f) -> f32 {
  var p = pIn;
  var v = 0.0;
  var a = 0.5;
  for (var i = 0; i < 5; i = i + 1) {
    v = v + a * noise2d(p);
    p = p * 2.03 + vec2f(11.7, 7.3);
    a = a * 0.5;
  }
  return v;
}

@fragment
fn orb29Fragment(@location(0) uv: vec2f) -> @location(0) vec4f {
  let u = params;
  let fragCoord = uv * u.res;

  let coverNow = u.p_coverage + 0.07 * u.inputVol;
  let gainNow = u.p_gain * (0.85 + 0.5 * u.outputVol);

  let minRes = min(u.res.x, u.res.y);
  let cellPx = max(minRes / max(u.p_cells, 8.0), 4.0);
  let cellIdx = floor(fragCoord / cellPx);
  let cellCentre = (cellIdx + 0.5) * cellPx;
  let g = fract(fragCoord / cellPx);

  let suv = (cellCentre * 2.0 - u.res) / minRes;
  let duv = suv / u.p_radius;
  let r2 = dot(duv, duv);

  let mask = 1.0 - step(1.0, r2);

  let z = sqrt(max(1.0 - r2, 0.0));
  let n = vec3f(duv, z);

  let rot = u.p_spin;
  let cr = cos(rot);
  let sr = sin(rot);
  let sp = vec3f(n.x * cr - n.z * sr, n.y, n.x * sr + n.z * cr);
  let p2 = (sp.xy / (abs(sp.z) + 1.2)) * (u.p_scale * 3.0);

  let driftT = u.p_drift;
  let churnT = u.p_churn;
  let shuffleT = u.p_shuffle;
  let f1 = vec2f(driftT * 0.5, -driftT * 0.35);
  let f2 = vec2f(-churnT * 0.4, churnT * 0.6);

  let warp = vec2f(
    fbm(p2 * 0.9 + f2),
    fbm(p2 * 0.9 + f2.yx + 13.7)
  ) - 0.5;
  let field = fbm(p2 + f1 + warp * (u.p_swirl * 2.4));

  let lambert = clamp(dot(n, normalize(vec3f(-0.45, 0.55, 0.7))), 0.0, 1.0);
  var lum = smoothstep(
    1.0 - coverNow,
    1.14 - coverNow,
    field +
      0.25 * u.p_light * lambert +
      u.p_pulse * 0.3 * sin(length(duv) * 5.0 - driftT * 3.2)
  );
  lum = lum * gainNow;

  let d2 = abs(g - 0.5);
  let md = max(d2.x, d2.y);
  let face = 1.0 - smoothstep(0.26, 0.36, md);
  let tile = 1.0 - smoothstep(0.42, 0.48, md);
  let hot = 1.0 - smoothstep(0.0, 0.34, length(d2));

  let h1 = hash21(cellIdx * 1.618 + 7.3);
  let h2 = hash21(cellIdx * 2.113 + 41.7);
  let cyc = fract(h1 + shuffleT * 0.06);
  let promoted = step(1.0 - u.p_confetti, cyc);
  var confetti = vec3f(0.5) + cos((vec3f(h2) + vec3f(0.0, 0.33, 0.67)) * 6.2831) * 0.5;
  confetti = normalize(confetti + 0.05) * 1.2;
  let litCol = mix(u.c_lit, confetti, promoted);

  let offCol = u.c_wall * tile;
  let onCol = litCol * (face * 1.05 + hot * 0.5) * lum;
  var col = offCol + onCol;

  col = pow(max(col, vec3f(0.0)), vec3f(u.p_contrast));

  let a = mask;
  return vec4f(col * a, a);
}
`;
