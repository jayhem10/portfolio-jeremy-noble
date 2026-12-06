// Each point occupies eight bytes. The matching offline sampler is in build-nebula.mjs.
const vertexSource = `#version 300 es
layout(location=0) in vec2 uv;
layout(location=1) in vec4 datum;
uniform float resolution;
uniform float extent;
uniform float scroll;
uniform float ignition;
uniform float drift;
uniform vec2 mouse;
uniform float hovering;
out vec3 energy;

float hash(float v) {
  return fract(sin(v * 43.13) * 19342.8);
}

void main() {
  float z = (datum.x * 255.0 - 90.0) / 171.2;
  vec2 p = vec2(uv.x, 1.0 - uv.y) * 2.0 - 1.0;
  float seed = float(gl_VertexID + 1);
  float random = hash(seed);
  float trace = p.x * .65 + p.y * .26 + .08 * sin(11.0*p.y);
  float pulse = exp(-pow(abs(trace + 1.1 - 2.2 * ignition), 2.0) * 43.0);
  float focus = hovering * exp(-9.0 * dot(mouse-p,mouse-p));
  float spark = pulse + focus;

  float a = .095 * sin(drift + 2.8 * length(p) + z) + .038 * sin(drift * .64);
  p = mat2(cos(a), sin(a), -sin(a), cos(a)) * p;
  p += .016 * vec2(sin(4.0*p.y + drift), cos(5.0*p.x - drift));
  spark += .32 * pow(max(0.0, sin(random * 54.0 + drift * 4.0)), 8.0);
  p += mouse * z * .14;
  p.x += scroll * z * .44;
  // The entrance and the scroll share the same trajectories in opposite directions.
  float lag = .12 * uv.x + .18 * random;
  float forming = 1.0 - smoothstep(lag, lag + .64, ignition);
  float wave = max(forming, smoothstep(.085, .92, scroll + .14 * (uv.x - .5)));
  float theta = 6.28318 * hash(seed+37.0) + 1.5 * wave;
  p += wave * (.1 + random * random * .91) * vec2(cos(theta), sin(theta)+.16);
  p += wave * vec2(.22 * scroll, -.09 + .21 * scroll) + (p - mouse) * focus * .048;

  float v = datum.y;
  float tint = datum.w;
  float amp = v * v * .94;
  vec3 color = v * vec3(.19 + tint * .38 + amp * .66, .55 - tint * .21 + amp * .66, 1.2 + amp * .21);
  energy = (color + v * spark * vec3(.28,.34,.46)) * (1.0 - .54 * wave);
  float diameter = datum.z * (510.0 / 7.0) * (resolution / 1200.0);
  gl_PointSize = max(1.0, diameter * (1.0 + spark * .21));
  // Fall off radially before any point can be clipped at the four sides.
  energy *= 1.0 - smoothstep(.8, extent * .98, length(p));
  gl_Position = vec4(p / extent, 0.0, 1.0);
}`

const fragmentSource = `#version 300 es
precision highp float;
in vec3 energy;
out vec4 pixel;
void main() {
  vec2 offset = 2.0 * gl_PointCoord - 1.0;
  pixel = vec4(energy * exp(-2.95 * dot(offset, offset)), 1.0);
}`

function createProgram(gl: WebGL2RenderingContext) {
  const program = gl.createProgram()
  if (!program) return null
  for (const [type, source] of [[gl.VERTEX_SHADER, vertexSource], [gl.FRAGMENT_SHADER, fragmentSource]] as const) {
    const shader = gl.createShader(type)
    if (!shader) {
      gl.deleteProgram(program)
      return null
    }
    gl.shaderSource(shader, source)
    gl.compileShader(shader)
    gl.attachShader(program, shader)
    gl.deleteShader(shader)
  }
  gl.linkProgram(program)
  if (gl.getProgramParameter(program, gl.LINK_STATUS)) return program
  gl.deleteProgram(program)
  return null
}

/**
 * Returns a WebGL 2 context only when the GPU can render the cloud smoothly. Software renderers
 * (no GPU, blocklisted drivers) are refused so these devices keep the still image.
 */
export function createNebulaContext(canvas: HTMLCanvasElement) {
  return canvas.getContext('webgl2', {
    alpha: false,
    antialias: false,
    powerPreference: 'low-power',
    failIfMajorPerformanceCaveat: true,
  })
}

export function mountNebula(gl: WebGL2RenderingContext, data: ArrayBuffer, contact: boolean) {
  const canvas = gl.canvas as HTMLCanvasElement
  const frameBox = canvas.parentElement ?? canvas
  if (!data.byteLength || data.byteLength % 8 !== 0) return
  const program = createProgram(gl)
  if (!program) return
  const buffer = gl.createBuffer()
  gl.useProgram(program)
  gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
  gl.bufferData(gl.ARRAY_BUFFER, data, gl.STATIC_DRAW)
  gl.enableVertexAttribArray(0)
  gl.enableVertexAttribArray(1)
  gl.vertexAttribPointer(0, 2, gl.UNSIGNED_SHORT, true, 8, 0)
  gl.vertexAttribPointer(1, 4, gl.UNSIGNED_BYTE, true, 8, 4)
  gl.enable(gl.BLEND)
  gl.blendFunc(gl.ONE, gl.ONE)
  const mouse = gl.getUniformLocation(program, 'mouse')
  const scroll = gl.getUniformLocation(program, 'scroll')
  const ignition = gl.getUniformLocation(program, 'ignition')
  const hovering = gl.getUniformLocation(program, 'hovering')
  const resolution = gl.getUniformLocation(program, 'resolution')
  const extent = gl.getUniformLocation(program, 'extent')

  const drift = gl.getUniformLocation(program, 'drift')
  let started = 0, last = 0
  let visible = false, frame = 0
  let x = 0, y = 0, spread = 0, focus = 0
  let targetX = 0, targetY = 0, progress = 0, targetFocus = 0
  function request() {
    if (visible && !frame) frame = requestAnimationFrame(render)
  }
  function render(now: number) {
    frame = 0
    if (!visible || !gl || gl.isContextLost()) return
    if (now - last < 32) return request()
    last = now
    started ||= now
    gl.uniform1f(drift, now * .00045)
    const time = Math.min(1, (now - started) / 2450)
    x += (targetX - x) * .115
    y += (targetY - y) * .115
    spread += (progress - spread) * .16
    focus += (targetFocus - focus) * .12
    gl.uniform2f(mouse, x, y)
    gl.uniform1f(hovering, focus)
    gl.uniform1f(ignition, time)
    gl.uniform1f(scroll, spread)
    gl.clear(gl.COLOR_BUFFER_BIT)
    gl.drawArrays(gl.POINTS, 0, data.byteLength / 8)
    canvas.dataset.ready = 'true'
    request()
  }
  function pointer(event: PointerEvent) {
    if (!visible || event.pointerType === 'touch') return
    const bounds = frameBox.getBoundingClientRect()
    targetX = Math.max(-1, Math.min(1, (event.clientX - bounds.left) / bounds.width * 2 - 1))
    targetY = Math.max(-1, Math.min(1, 1 - (event.clientY - bounds.top) / bounds.height * 2))
    targetFocus = Math.abs(targetX) < 1 && Math.abs(targetY) < 1 ? 1 : 0
    request()
  }
  function leave() {
    targetX = targetY = targetFocus = 0
    request()
  }
  function onScroll() {
    progress = contact ? 0 : Math.max(0, Math.min(1, scrollY / innerHeight))
    request()
  }
  const observer = new IntersectionObserver(([entry]) => {
    visible = Boolean(entry?.isIntersecting)
    if (visible) onScroll()
  })
  const resize = new ResizeObserver(() => {
    const side = Math.max(1, Math.min(2304, Math.round(canvas.clientWidth * Math.min(2, devicePixelRatio))))
    canvas.width = canvas.height = side
    gl.viewport(0, 0, side, side)
    const ratio = canvas.clientWidth / Math.max(1, frameBox.clientWidth)
    gl.uniform1f(extent, ratio)
    gl.uniform1f(resolution, side / ratio)
    onScroll()
  })
  function showPoster() { delete canvas.dataset.ready }
  observer.observe(frameBox)
  resize.observe(canvas)
  window.addEventListener('pointermove', pointer, { passive: true })
  document.addEventListener('pointerleave', leave)
  window.addEventListener('scroll', onScroll, { passive: true })
  canvas.addEventListener('webglcontextlost', showPoster)
  return () => {
    cancelAnimationFrame(frame)
    observer.disconnect()
    resize.disconnect()
    window.removeEventListener('pointermove', pointer)
    document.removeEventListener('pointerleave', leave)
    window.removeEventListener('scroll', onScroll)
    canvas.removeEventListener('webglcontextlost', showPoster)
    gl.deleteBuffer(buffer)
    gl.deleteProgram(program)
    showPoster()
  }
}
