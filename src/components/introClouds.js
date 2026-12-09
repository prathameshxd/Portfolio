/*
 * Volumetric-looking clouds for the intro, drawn with one small WebGL shader
 * (no library). Layered noise gives the cloud shape, a second sample toward
 * the sun gives lit tops and grey undersides, and `clear` (0 to 1) thins the
 * cover from the middle outwards so the real page shows through the gaps.
 */

const VERT = `
attribute vec2 a;
void main() { gl_Position = vec4(a, 0.0, 1.0); }
`;

const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uClear;

float hash(vec2 p) {
  p = fract(p * vec2(123.34, 456.21));
  p += dot(p, p + 45.32);
  return fract(p.x * p.y);
}
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  mat2 m = mat2(1.6, 1.2, -1.2, 1.6);
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = m * p; a *= 0.5; }
  return v;
}
// billowy cumulus: low-frequency puffs, light warp, detail only at the edges
float density(vec2 p) {
  vec2 q = vec2(fbm(p * 0.6 + vec2(uTime * 0.02, 0.0)), fbm(p * 0.6 + vec2(5.2, 1.3)));
  vec2 w = p + 0.35 * q + vec2(uTime * 0.05, 0.0);
  float base = fbm(w * 0.9);
  float puff = 1.0 - abs(noise(w * 2.2) * 2.0 - 1.0); // rounded billows
  float erode = fbm(w * 5.0 + vec2(0.0, uTime * 0.1)); // wispy, curly edges
  return base * 0.8 + puff * 0.2 + (erode - 0.5) * 0.14;
}

void main() {
  vec2 p = (gl_FragCoord.xy - 0.5 * uRes) / min(uRes.x, uRes.y);
  // fly through: as the sky clears the clouds swell and slide out past the edges
  vec2 pz = p * (1.0 - 0.55 * uClear);
  vec2 sp = pz * 1.7 + vec2(3.0, 1.0);

  float d = density(sp);
  float dl = density(sp + vec2(-0.06, 0.1)); // toward the sun (up-left)

  // cover thins as uClear rises, the middle first
  float r = length(p * vec2(0.8, 1.15));
  float th = mix(0.05, 0.9, uClear) + uClear * (0.5 - r) * 0.9;
  float c = smoothstep(th, th + 0.09, d);
  // fully covered at the start: blend in a soft fog so there are no holes
  c = max(c, 1.0 - smoothstep(0.0, 0.15, uClear));

  // light: brighter where density falls toward the sun
  float lit = clamp(0.72 + (d - dl) * 5.0, 0.0, 1.0);
  vec3 shadow = vec3(0.84, 0.87, 0.92);
  vec3 sun = vec3(1.0, 0.995, 0.98);
  vec3 col = mix(shadow, sun, lit);
  // thin edges glow a little, dense cores stay soft grey
  col = mix(col, sun, smoothstep(0.5, 0.0, c) * 0.35);

  gl_FragColor = vec4(col * c, c);
}
`;

function compile(gl, type, src) {
  const s = gl.createShader(type);
  gl.shaderSource(s, src);
  gl.compileShader(s);
  if (!gl.getShaderParameter(s, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(s));
  return s;
}

/** Starts the clouds. `getClear()` is read every frame. Returns a stop function, or null without WebGL. */
export function startClouds(canvas, getClear) {
  const gl = canvas.getContext('webgl', { premultipliedAlpha: true, antialias: false, alpha: true });
  if (!gl) return null;

  let prog;
  try {
    prog = gl.createProgram();
    gl.attachShader(prog, compile(gl, gl.VERTEX_SHADER, VERT));
    gl.attachShader(prog, compile(gl, gl.FRAGMENT_SHADER, FRAG));
    gl.linkProgram(prog);
    if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) return null;
  } catch {
    return null;
  }
  gl.useProgram(prog);

  const buf = gl.createBuffer();
  gl.bindBuffer(gl.ARRAY_BUFFER, buf);
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  const loc = gl.getAttribLocation(prog, 'a');
  gl.enableVertexAttribArray(loc);
  gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0);

  const uRes = gl.getUniformLocation(prog, 'uRes');
  const uTime = gl.getUniformLocation(prog, 'uTime');
  const uClear = gl.getUniformLocation(prog, 'uClear');

  // Clouds are soft, so render at reduced resolution and let CSS scale up.
  const resize = () => {
    const scale = Math.min(window.devicePixelRatio || 1, 2) * 0.5;
    canvas.width = Math.max(1, Math.round(canvas.clientWidth * scale));
    canvas.height = Math.max(1, Math.round(canvas.clientHeight * scale));
    gl.viewport(0, 0, canvas.width, canvas.height);
  };
  resize();
  window.addEventListener('resize', resize);

  const start = performance.now();
  let raf = 0;
  const frame = (now) => {
    gl.uniform2f(uRes, canvas.width, canvas.height);
    gl.uniform1f(uTime, 4.0 + (now - start) / 1000);
    gl.uniform1f(uClear, getClear());
    gl.drawArrays(gl.TRIANGLES, 0, 3);
    raf = requestAnimationFrame(frame);
  };
  raf = requestAnimationFrame(frame);

  return () => {
    cancelAnimationFrame(raf);
    window.removeEventListener('resize', resize);
    gl.getExtension('WEBGL_lose_context')?.loseContext();
  };
}
