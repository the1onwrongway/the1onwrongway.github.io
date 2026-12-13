import { Geometry, Mesh, Program, Renderer } from 'ogl';
import { gsap } from 'gsap';
import { prefersReducedMotion, isMobile } from '../env';

export type PipelineUniforms = {
  uEventProgress: { value: number };
  uBackpressure: { value: number };
  uTime: { value: number };
  uPointer: { value: [number, number] };
  uStage: { value: number };
};

const vertex = /* glsl */ `
  precision highp float;
  attribute vec2 position;
  varying vec2 vUv;
  void main() {
    vUv = position * 0.5 + 0.5;
    gl_Position = vec4(position, 0.0, 1.0);
  }
`;

const fragment = /* glsl */ `
  precision highp float;
  varying vec2 vUv;
  uniform float uEventProgress;
  uniform float uBackpressure;
  uniform float uTime;
  uniform vec2 uPointer;
  uniform float uStage;

  vec3 ground = vec3(0.04, 0.04, 0.04);
  vec3 ink = vec3(0.93, 0.93, 0.93);
  vec3 muted = vec3(0.44, 0.44, 0.44);
  vec3 cyan = vec3(0.0, 0.9, 1.0);
  vec3 amber = vec3(1.0, 0.42, 0.21);
  vec3 red = vec3(1.0, 0.2, 0.4);

  float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    f = f * f * (3.0 - 2.0 * f);
    return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
               mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x), f.y);
  }

  float roundedRect(vec2 p, vec2 size, float r) {
    vec2 d = abs(p) - size + vec2(r);
    return min(max(d.x, d.y), 0.0) + length(max(d, 0.0)) - r;
  }

  float drawNode(vec2 uv, float x, float y, float w, float h, float progress, vec3 color, float pulse) {
    vec2 p = (uv - vec2(x, y)) * 2.0;
    float d = roundedRect(p, vec2(w, h), 0.02);
    float glow = smoothstep(0.02, 0.0, abs(d)) * pulse;
    vec3 base = mix(ground, color, step(0.0, -d));
    return length(base + vec3(glow));
  }

  float drawConnection(vec2 uv, float x1, float x2, float y, float progress, float pressure) {
    float dist = abs(uv.y - y);
    if (dist > 0.008) return 0.0;
    float p = smoothstep(x1, x2, uv.x);
    float onPath = smoothstep(0.0, 0.008, dist) * (1.0 - smoothstep(0.008, 0.0, dist));
    float event = smoothstep(progress - 0.02, progress, uv.x) * (1.0 - smoothstep(progress, progress + 0.02, uv.x));
    float pressureWave = sin((uv.x - progress) * 80.0 + uTime * 5.0) * 0.003 * pressure;
    return onPath * (0.3 + event * 0.7 + pressureWave);
  }

  void main() {
    vec2 uv = vUv;
    vec3 col = ground;

    float grid = 0.0;
    for (float i = 0.0; i < 1.0; i += 0.1) {
      grid += smoothstep(0.0, 0.001, abs(uv.x - i)) * 0.02;
      grid += smoothstep(0.0, 0.001, abs(uv.y - i)) * 0.02;
    }
    col += vec3(grid * 0.15);

    float ptrDist = length(uv - uPointer);
    float ptrGlow = smoothstep(0.3, 0.0, ptrDist) * 0.15;
    col += cyan * ptrGlow;

    float nodeY = 0.5;
    float nodeW = 0.12;
    float nodeH = 0.18;
    float spacing = 0.22;
    float startX = 0.5 - (spacing * 1.5);

    float bpPulse = 1.0 + sin(uTime * 3.0) * 0.3 * uBackpressure;

    float n0x = startX;
    float n0Progress = smoothstep(0.0, 0.25, uEventProgress);
    float n0Pulse = bpPulse * (1.0 + n0Progress * 0.5);
    float n0 = drawNode(uv, n0x, nodeY, nodeW, nodeH, n0Progress, cyan, n0Pulse);
    col = mix(col, cyan, n0);

    float n1x = startX + spacing;
    float n1Progress = smoothstep(0.25, 0.5, uEventProgress);
    float n1Pulse = bpPulse * (1.0 + n1Progress * 0.5);
    float n1 = drawNode(uv, n1x, nodeY, nodeW, nodeH, n1Progress, cyan, n1Pulse);
    col = mix(col, cyan, n1);

    float n2x = startX + spacing * 2.0;
    float n2Progress = smoothstep(0.5, 0.75, uEventProgress);
    float n2Pulse = bpPulse * (1.0 + n2Progress * 0.5);
    float n2 = drawNode(uv, n2x, nodeY, nodeW, nodeH, n2Progress, vec3(0.2, 0.8, 1.0), n2Pulse);
    col = mix(col, vec3(0.2, 0.8, 1.0), n2);

    float n3x = startX + spacing * 3.0;
    float n3Progress = smoothstep(0.75, 1.0, uEventProgress);
    float n3Pulse = bpPulse * (1.0 + n3Progress * 0.5);
    float n3 = drawNode(uv, n3x, nodeY, nodeW, nodeH, n3Progress, vec3(0.0, 0.7, 0.9), n3Pulse);
    col = mix(col, vec3(0.0, 0.7, 0.9), n3);

    float connProgress = uEventProgress;
    float pressure = 1.0 + uBackpressure * 2.0;
    float c01 = drawConnection(uv, n0x + nodeW, n1x - nodeW, nodeY, connProgress, pressure);
    float c12 = drawConnection(uv, n1x + nodeW, n2x - nodeW, nodeY, connProgress, pressure);
    float c23 = drawConnection(uv, n2x + nodeW, n3x - nodeW, nodeY, connProgress, pressure);
    col += cyan * (c01 + c12 + c23);

    float eventX = mix(startX - nodeW, startX + spacing * 3.0 + nodeW, uEventProgress);
    float eventDist = length(uv - vec2(eventX, nodeY));
    float eventGlow = smoothstep(0.04, 0.0, eventDist) * (1.0 - smoothstep(0.0, 0.04, eventDist));
    col += cyan * eventGlow * 2.0;

    float stageBar = smoothstep(0.48, 0.52, uv.y) * uStage;
    col += cyan * stageBar * 0.5;

    if (uEventProgress < 0.01 || uEventProgress > 0.99) {
      float breath = sin(uTime * 0.5) * 0.05 + 0.95;
      col *= breath;
    }

    gl_FragColor = vec4(col, 1.0);
  }
`;

let renderer: Renderer | null = null;
let mesh: Mesh | null = null;
let program: Program | null = null;
let uniforms: PipelineUniforms = {
  uEventProgress: { value: 0 },
  uBackpressure: { value: 0 },
  uTime: { value: 0 },
  uPointer: { value: [0.5, 0.5] },
  uStage: { value: 0 },
};
let animationId: number | null = null;
const containers = new Set<HTMLElement>();

export function initGL() {
  if (prefersReducedMotion() || isMobile()) return;
  renderer = new Renderer({ alpha: true, antialias: true, dpr: Math.min(devicePixelRatio, 2) });
  renderer.gl.clearColor(0, 0, 0, 0);
  const gl = renderer.gl;

  program = new Program(gl, { vertex, fragment, uniforms });
  const geometry = new Geometry(gl, {
    position: { size: 2, data: new Float32Array([-1, -1, 3, -1, -1, 3]) },
  });
  mesh = new Mesh(gl, { geometry, program });

  document.getElementById('gl')?.appendChild(gl.canvas);
  gl.canvas.classList.add('gl-canvas');
}

export function mountGL(root: ParentNode) {
  if (!renderer || !mesh) return;
  root.querySelectorAll<HTMLElement>('[data-gl]').forEach((el) => {
    if (containers.has(el)) return;
    containers.add(el);
    const canvas = renderer!.gl.canvas;
    const rect = el.getBoundingClientRect();
    canvas.style.width = `${rect.width}px`;
    canvas.style.height = `${rect.height}px`;
    canvas.style.position = 'absolute';
    canvas.style.top = '0';
    canvas.style.left = '0';
    el.style.position = 'relative';
    el.appendChild(canvas);
  });
}

export function unmountGL() {
  containers.clear();
}

export function hideGL(duration = 0.6) {
  const canvas = renderer?.gl.canvas;
  if (!canvas) return;
  gsap.to(canvas, { opacity: 0, duration, ease: 'power3.out' });
}

export function showGL(duration = 0.6) {
  const canvas = renderer?.gl.canvas;
  if (!canvas) return;
  gsap.to(canvas, { opacity: 1, duration, ease: 'power3.out' });
}

export function setBackground(frag: string, unifs: Record<string, { value: number | number[] }>) {
  if (!renderer || !program) return null;
  program.setShaders({ vertex: program.vertexShader ? '' : '', fragment: frag });
  program.uniforms = { ...program.uniforms, ...unifs };
  return { renderer, program };
}

export function clearBackground() {
  if (renderer) {
    renderer.gl.canvas.remove();
    renderer = null;
    program = null;
    mesh = null;
  }
}

export function glSupported() {
  return !!renderer;
}

export function getUniforms(): PipelineUniforms {
  return uniforms;
}

export function startRenderLoop() {
  if (animationId) return;
  const tick = () => {
    if (!renderer || !mesh) return;
    uniforms.uTime.value = performance.now() / 1000;
    renderer.render({ scene: mesh });
    animationId = requestAnimationFrame(tick);
  };
  tick();
}

export function stopRenderLoop() {
  if (animationId) cancelAnimationFrame(animationId);
  animationId = null;
}

export function setPointer(x: number, y: number) {
  uniforms.uPointer.value = [x, y];
}

export function setEventProgress(p: number) {
  uniforms.uEventProgress.value = p;
}

export function setBackpressure(p: number) {
  uniforms.uBackpressure.value = p;
}

export function setStage(s: number) {
  uniforms.uStage.value = s;
}