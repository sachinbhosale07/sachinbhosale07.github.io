import React, { useEffect, useRef } from "react";

const vertexSource = `
attribute vec2 position;
void main() { gl_Position = vec4(position, 0.0, 1.0); }
`;

// Curved folds and directional light give the original button palette a silk surface.
const fragmentSource = `
precision mediump float;
uniform vec2 resolution;
uniform float time;
float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
             mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0)), f.x), f.y);
}
float folds(vec2 p) {
  p += 0.34 * vec2(sin(p.y * 2.0 + time * 0.24), cos(p.x * 1.5 - time * 0.19));
  float phase = p.x * 3.1 + p.y * 3.4
    + 1.3 * sin(p.x * 1.6 - p.y * 1.2 + time * 0.32)
    + 0.8 * sin(p.y * 2.7 + p.x * 1.1 - time * 0.26)
    + 0.5 * noise(p * 2.0 + vec2(time * 0.08, 0.0));
  return sin(phase);
}
void main() {
  vec2 uv = gl_FragCoord.xy / resolution;
  vec2 p = uv * vec2(3.3, 1.25);
  float height = folds(p);
  float dx = (folds(p + vec2(0.025, 0.0)) - height) / 0.025;
  float dy = (folds(p + vec2(0.0, 0.025)) - height) / 0.025;
  vec3 normal = normalize(vec3(-dx * 0.4, -dy * 0.4, 1.0));
  vec3 light = normalize(vec3(-0.5, 0.7, 1.3));
  float diffuse = max(dot(normal, light), 0.0);
  float sheen = pow(max(dot(reflect(-light, normal), vec3(0.0, 0.0, 1.0)), 0.0), 12.0);
  float tint = 0.5 + 0.5 * sin(p.x * 1.4 - p.y + time * 0.13);
  vec3 purple = vec3(0.463, 0.129, 0.690);
  vec3 magenta = vec3(0.714, 0.0, 0.659);
  vec3 orange = vec3(0.745, 0.298, 0.0);
  vec3 deep = vec3(0.094, 0.004, 0.122);
  vec3 color = mix(purple, magenta, tint);
  color = mix(color, orange, smoothstep(0.65, 1.18, uv.x + 0.14 * sin(p.y * 2.0 + time * 0.2)) * 0.85);
  color = mix(deep, color, 0.48 + 0.32 * diffuse + 0.20 * height);
  color *= 0.68 + 0.53 * diffuse + 0.23 * sheen;
  color *= 0.985 + 0.03 * hash(gl_FragCoord.xy);
  gl_FragColor = vec4(color, 1.0);
}
`;

export default function SilkButtonBackground() {
  const ref = useRef(null);
  useEffect(() => {
    const canvas = ref.current;
    if (!canvas || !window.WebGLRenderingContext) return undefined;
    const gl = canvas.getContext("webgl", { alpha: false, antialias: false, depth: false, powerPreference: "low-power" });
    if (!gl) return undefined;
    const shaders = [];
    const program = gl.createProgram();
    const buffer = gl.createBuffer();
    let frame = 0, lastFrame = 0, elapsed = 0, previousTime = 0, visible = false, lost = false;
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    function compile(type, source) {
      const shader = gl.createShader(type);
      shaders.push(shader);
      gl.shaderSource(shader, source);
      gl.compileShader(shader);
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) return false;
      gl.attachShader(program, shader);
      return true;
    }
    function dispose() {
      cancelAnimationFrame(frame);
      gl.deleteBuffer(buffer);
      gl.deleteProgram(program);
      shaders.forEach(shader => gl.deleteShader(shader));
    }
    if (!compile(gl.VERTEX_SHADER, vertexSource) || !compile(gl.FRAGMENT_SHADER, fragmentSource)) {
      dispose();
      return undefined;
    }
    gl.linkProgram(program);
    if (!gl.getProgramParameter(program, gl.LINK_STATUS)) {
      dispose();
      return undefined;
    }
    gl.useProgram(program);
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1,-1, 1,-1, -1,1, -1,1, 1,-1, 1,1]), gl.STATIC_DRAW);
    const position = gl.getAttribLocation(program, "position");
    gl.enableVertexAttribArray(position);
    gl.vertexAttribPointer(position, 2, gl.FLOAT, false, 0, 0);
    const time = gl.getUniformLocation(program, "time");
    const resolution = gl.getUniformLocation(program, "resolution");
    function draw() {
      const scale = Math.min(window.devicePixelRatio || 1, 1.5);
      const width = Math.max(1, Math.round(canvas.clientWidth * scale));
      const height = Math.max(1, Math.round(canvas.clientHeight * scale));
      if (canvas.width !== width || canvas.height !== height) {
        canvas.width = width;
        canvas.height = height;
        gl.viewport(0, 0, width, height);
      }
      gl.uniform2f(resolution, width, height);
      gl.uniform1f(time, elapsed);
      gl.drawArrays(gl.TRIANGLES, 0, 6);
      canvas.dataset.silkReady = "true";
    }
    function animate(now) {
      frame = 0;
      if (!visible || document.hidden || preference.matches || lost) return;
      if (previousTime) elapsed += Math.min((now - previousTime) / 1000, 0.1);
      previousTime = now;
      if (now - lastFrame >= 1000 / 30) { draw(); lastFrame = now; }
      frame = requestAnimationFrame(animate);
    }
    function sync() {
      cancelAnimationFrame(frame);
      previousTime = 0;
      if (visible && !document.hidden && !lost) {
        draw();
        if (!preference.matches) frame = requestAnimationFrame(animate);
      }
    }
    const observer = new IntersectionObserver(entries => { visible = entries[0].isIntersecting; sync(); });
    observer.observe(canvas);
    const resize = new ResizeObserver(sync);
    resize.observe(canvas);
    function contextLost(event) {
      event.preventDefault();
      lost = true;
      delete canvas.dataset.silkReady;
      cancelAnimationFrame(frame);
    }
    canvas.addEventListener("webglcontextlost", contextLost);
    document.addEventListener("visibilitychange", sync);
    preference.addEventListener("change", sync);
    return () => {
      observer.disconnect();
      resize.disconnect();
      canvas.removeEventListener("webglcontextlost", contextLost);
      document.removeEventListener("visibilitychange", sync);
      preference.removeEventListener("change", sync);
      dispose();
    };
  }, []);
  return <canvas ref={ref} className="silk-button-canvas" aria-hidden="true" />;
}
