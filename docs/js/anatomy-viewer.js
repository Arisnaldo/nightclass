"use strict";

function createAnatomyViewer(canvas) {
  const gl = canvas.getContext("webgl", { alpha: true, antialias: true });
  if (!gl) return null;
  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)");
  const vertexSource = `
    attribute vec3 point, normal;
    uniform vec3 focus;
    uniform vec2 placement, ratio, turn;
    uniform float frameScale;
    varying vec3 surface, anatomyPoint, local;

    vec3 orient(vec3 p) {
      float c = cos(turn.x), s = sin(turn.x), a = cos(turn.y), b = sin(turn.y);
      vec3 q = vec3(c*p.x+s*p.z,p.y,c*p.z-s*p.x);
      return vec3(q.x,a*q.y-b*q.z,b*q.y+a*q.z);
    }

    void main() {
      anatomyPoint = point / 15000.0;
      local = orient(anatomyPoint-focus) / frameScale;
      surface = orient(normal);
      vec2 projected = local.xy * (1.0 + clamp(local.z*.08,-.12,.12));
      gl_Position = vec4(placement + projected*ratio, -clamp(local.z*.26,-.98,.98), 1.0);
    }
  `;
  const fragmentSource = `
    precision mediump float;
    varying vec3 surface, anatomyPoint, local;
    uniform float opacity, mode;
    uniform vec3 markerCenter, markerSize;

    void main() {
      float edge = length(local.xy);
      if (edge > 1.14 || abs(local.z) > 1.48) discard;
      vec3 n = normalize(surface);
      float key = max(0.0,dot(n,normalize(vec3(-.44,.8,.83))));
      float fill = max(0.0,dot(n,normalize(vec3(.92,.18,-.36))));
      float rim = pow(1.0-abs(n.z),2.3);
      float light = clamp(.13+key*.64+fill*.24+rim*.32,0.0,1.0);
      float marker = 0.0;
      if (mode < .5) {
        vec3 location = anatomyPoint;
        location.x = abs(location.x);
        marker = 1.0 - smoothstep(.71,1.02,length((location-markerCenter)/markerSize));
      }
      float accent = mode > 1.5 ? 1.0 : marker;
      vec3 base = mix(vec3(.23,.25,.32),vec3(.77,.78,.82),light);
      vec3 warm = mix(vec3(.52,.19,.14),vec3(1.0,.68,.45),light);
      float fade = 1.0-smoothstep(.78,1.14,edge);
      float strength = mode > 1.5 ? 1.0 : mode > .5 ? .55 : mix(.68,1.0,marker);
      gl_FragColor = vec4(mix(base,warm,accent),opacity*fade*strength);
    }
  `;

  function shader(type, source) {
    const result = gl.createShader(type);
    gl.shaderSource(result, source);
    gl.compileShader(result);
    if (!gl.getShaderParameter(result, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(result));
    return result;
  }

  const program = gl.createProgram();
  gl.attachShader(program, shader(gl.VERTEX_SHADER, vertexSource));
  gl.attachShader(program, shader(gl.FRAGMENT_SHADER, fragmentSource));
  gl.linkProgram(program);
  if (!gl.getProgramParameter(program, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(program));
  gl.useProgram(program);
  const point = gl.getAttribLocation(program, "point"), normal = gl.getAttribLocation(program, "normal");
  gl.enableVertexAttribArray(point);
  gl.enableVertexAttribArray(normal);
  const uniform = Object.fromEntries(
    ["focus", "placement", "ratio", "turn", "frameScale", "opacity", "mode", "markerCenter", "markerSize"]
      .map(name => [name, gl.getUniformLocation(program, name)])
  );
  gl.enable(gl.DEPTH_TEST);
  gl.enable(gl.CULL_FACE);
  gl.enable(gl.BLEND);
  gl.blendFuncSeparate(gl.SRC_ALPHA, gl.ONE_MINUS_SRC_ALPHA, gl.ONE, gl.ONE_MINUS_SRC_ALPHA);

  const cache = new Map();
  const loaded = new Set();
  let frameId = null, lastFrame = 0, request = 0;
  let views = [], activeData = null, activeEntry = null;
  let yaw = 0, pitch = -.06;
  let pointer = null;
  let lost = false;

  async function load(category) {
    if (!cache.has(category)) {
      const task = (async () => {
        const root = "anatomy/" + category;
        const [meta, geometry] = await Promise.all([fetch(root + ".json"), fetch(root + ".bin")]);
        if (!meta.ok || !geometry.ok) throw new Error("Missing anatomy asset: " + category);
        const [meshes, bytes] = await Promise.all([meta.json(), geometry.arrayBuffer()]);
        if (lost) throw new Error("WebGL context lost");
        const vertices = gl.createBuffer(), indices = gl.createBuffer();
        gl.bindBuffer(gl.ARRAY_BUFFER, vertices);
        gl.bufferData(gl.ARRAY_BUFFER, bytes, gl.STATIC_DRAW);
        gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, indices);
        gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, bytes, gl.STATIC_DRAW);
        loaded.add(category);
        return { meshes, vertices, indices };
      })();
      cache.set(category, task);
      task.catch(() => cache.delete(category));
    }
    return cache.get(category);
  }

  function getFrame(entry, data) {
    const selected = entry.meshes.map(key => data.meshes[key]);
    const nearby = Object.entries(data.meshes)
      .filter(([key, mesh]) => !entry.meshes.includes(key) && mesh.context === entry.context &&
        Math.hypot(...mesh.center.map((value, axis) => value - entry.center[axis])) < mesh.radius + entry.scale * 1.49)
      .map(([, mesh]) => mesh);
    return { selected, nearby };
  }

  async function show(category, entries, direction = 1) {
    const id = ++request;
    const data = await load(category);
    if (id !== request || lost) return;
    if (activeData !== data) views = [];
    activeData = data;
    activeEntry = entries[1];
    yaw = activeEntry.angle;
    pitch = -.06;
    const old = views;
    views = entries.map((entry, index) => {
      const slot = index - 1;
      const card = old.find(view => view.entry === entry);
      const initialX = slot === 0 ? direction : slot * 1.2;
      return {
        entry, slot,
        x: card?.x ?? (old.length ? initialX : slot),
        size: card?.size ?? (slot === 0 ? .84 : .61),
        opacity: card?.opacity ?? 0,
        yaw: card?.yaw ?? entry.angle,
        pitch: card?.pitch ?? -.06,
        frame: card?.frame ?? getFrame(entry, data)
      };
    });
    schedule();
  }

  function schedule() {
    if (frameId === null && !lost) frameId = requestAnimationFrame(draw);
  }

  function bindMesh(mesh) {
    gl.vertexAttribPointer(point, 3, gl.SHORT, false, 12, mesh.vertex);
    gl.vertexAttribPointer(normal, 3, gl.SHORT, true, 12, mesh.vertex + 6);
    gl.drawElements(gl.TRIANGLES, mesh.count, gl.UNSIGNED_SHORT, mesh.index);
  }

  function draw(time) {
    frameId = null;
    const width = canvas.clientWidth, height = canvas.clientHeight;
    if (!width || !height || lost) return;
    const mobile = width < 590;
    const density = Math.min(devicePixelRatio || 1, 1.65);
    const pixelWidth = Math.round(width*density), pixelHeight = Math.round(height*density);
    if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
      canvas.width = pixelWidth;
      canvas.height = pixelHeight;
      gl.viewport(0, 0, pixelWidth, pixelHeight);
    }
    gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT);
    if (!activeData) return;
    gl.bindBuffer(gl.ARRAY_BUFFER, activeData.vertices);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, activeData.indices);
    const factor = reducedMotion.matches ? 1 : 1 - Math.exp(-Math.min(38, (lastFrame ? time-lastFrame : 16)) / 85);
    lastFrame = time;
    let moving = false;
    function approach(current, target) {
      if (Math.abs(target-current) < .004 || factor === 1) return target;
      moving = true;
      return current + (target-current)*factor;
    }

    for (const index of [0, 2, 1]) {
      const card = views[index], main = card.slot === 0;
      card.x = approach(card.x, card.slot);
      card.size = approach(card.size, main ? 1 : .61);
      card.opacity = approach(card.opacity, main ? 1 : mobile ? 0 : .53);
      card.yaw = approach(card.yaw, main ? yaw : card.entry.angle-card.slot*.16);
      card.pitch = approach(card.pitch, main ? pitch : -.06);
      if (card.opacity < .012) continue;

      const radius = Math.min(height * .405, width * .36) * card.size;
      gl.clear(gl.DEPTH_BUFFER_BIT);
      gl.uniform3fv(uniform.focus, card.entry.center);
      gl.uniform2f(uniform.placement, card.x*(mobile ? 1.11 : .55), 0);
      gl.uniform2f(uniform.ratio, 2*radius/width, 2*radius/height);
      gl.uniform2f(uniform.turn, card.yaw, card.pitch);
      gl.uniform1f(uniform.frameScale, card.entry.scale);
      gl.uniform1f(uniform.opacity, card.opacity);
      if (card.entry.marker) {
        gl.uniform1f(uniform.mode, 0);
        gl.uniform3fv(uniform.markerCenter, card.entry.marker.center);
        gl.uniform3fv(uniform.markerSize, card.entry.marker.size);
      } else {
        gl.uniform1f(uniform.mode, 1);
        card.frame.nearby.forEach(bindMesh);
        gl.clear(gl.DEPTH_BUFFER_BIT);
        gl.uniform1f(uniform.mode, 2);
      }
      card.frame.selected.forEach(bindMesh);
    }
    if (moving) schedule();
  }

  function rotate(dx, dy) {
    yaw += dx;
    pitch = Math.max(-1.15, Math.min(1.15, pitch + dy));
    schedule();
  }

  canvas.addEventListener("pointerdown", event => {
    if (!event.isPrimary || event.button !== 0) return;
    canvas.setPointerCapture(event.pointerId);
    pointer = { id: event.pointerId, x: event.clientX, y: event.clientY };
  });
  canvas.addEventListener("pointermove", event => {
    if (!pointer || pointer.id !== event.pointerId) return;
    rotate((event.clientX-pointer.x)*.012, (event.clientY-pointer.y)*.009);
    pointer.x = event.clientX;
    pointer.y = event.clientY;
  });
  canvas.addEventListener("lostpointercapture", () => { pointer = null; });
  canvas.addEventListener("webglcontextlost", () => {
    lost = true;
    canvas.dispatchEvent(new Event("anatomygraphicslost"));
  });
  new ResizeObserver(schedule).observe(canvas);

  return {
    show, rotate,
    available: category => loaded.has(category) && !lost,
    reset() {
      if (!activeEntry) return;
      yaw = activeEntry.angle;
      pitch = -.06;
      schedule();
    }
  };
}
