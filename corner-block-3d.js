/*
  Moving 3D banner on products.html: a shipping container whose eight corner blocks
  come off and lock back on. Visitors can drag to turn it, or pause it.

  Load three-lite.min.js (three.js) before this file.
  Markup:  <div class="hero-3d" data-corner-3d><img src="corner-block-container.webp" alt="..."></div>
  The picture inside shows first, and stays if the visitor's device cannot show 3D.
*/
(function () {
  'use strict';

  // Logo painted on the container's long sides. Kept inside this file so the banner also works
  // when the page is opened straight from a folder.
  var LOGO = 'data:image/webp;base64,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';

  /* ---------- sizes ---------- */

  // A 20 ft container, in metres. X, Y, Z are half of its width, height and length.
  var LENGTH = 6.058, HEIGHT = 2.591, WIDTH = 2.438;
  var X = WIDTH / 2, Y = HEIGHT / 2, Z = LENGTH / 2;

  // The block is 178 x 162 x 118 mm. It is drawn 4 times larger than life here,
  // because at true scale it would be only a few pixels wide.
  var MM = 0.001 * 4;
  var BL = 178 * MM, BW = 162 * MM, BH = 118 * MM;

  /* ---------- timing, in seconds ---------- */

  var LOOP = 13;          // one full round
  var LEAVE = 1.3;        // the blocks start to come off
  var RETURN = 5.4;       // the blocks start to fly back
  var FLY = 1.25;         // how long one block takes to fly back
  var GAP = 0.17;         // pause between one block and the next
  var TURN = 0.3;         // turning speed of the container, radians per second
  var START = 1.02;       // first angle: logo side on the left, doors on the right

  var VIEW = 1.2;         // width : height of the frame that must always be visible (same as the picture)

  /* ---------- the corner block's shape ----------
     Distance in mm from a point to the surface of the block, negative inside the metal.
     x = from the outer end, y = from the outer side, z = depth from the face with the main slot.
     The same formula is written twice: here to build the mesh, and below to shade it. */

  function carve(a, b) {  // the larger of two distances, with a small rounded edge where they meet
    var h = Math.max(2.5 - Math.abs(a - b), 0) / 2.5;
    return Math.max(a, b) + h * h * 0.625;
  }
  function roundRect(x, y, hx, hy, r) {
    x = Math.abs(x) - hx + r; y = Math.abs(y) - hy + r;
    return Math.min(Math.max(x, y), 0) + Math.hypot(Math.max(x, 0), Math.max(y, 0)) - r;
  }
  function blockDistance(x, y, z) {
    var plan = roundRect(x - 89, y - 81, 89, 81, x < 89 && y < 81 ? 17 : 3.5);
    var d = roundRect(Math.max(plan, -40) + 40, z - 59, 40, 59, 5);
    var inside = Math.max(Math.abs(x - 91) - 75, Math.abs(y - 83) - 69, Math.abs(z - 88) - 60);
    d = carve(d, -inside);
    var slot = Math.max(Math.hypot(x - 101.5, y - 89) - 62.25, Math.abs(y - 89) - 31.75);
    d = carve(d, -Math.max(slot - Math.min(Math.max(8 - z, 0), 16) * 0.75, z - 50));
    d = carve(d, -Math.max(roundRect(y - 89, z - 66, 25.5, 39.75, 25.5) - Math.min(Math.max(4 - x, 0), 8) * 0.6, x - 45));
    d = carve(d, -Math.max(roundRect(x - 101.5, z - 66, 25.5, 39.75, 25.5) - Math.min(Math.max(4 - y, 0), 8) * 0.6, y - 45));
    return d;
  }

  var SHAPE_GLSL = [
    'uniform mat3 normalMatrix; varying vec3 vMm;',
    'float carve(float a, float b){ float h = max(2.5 - abs(a - b), 0.) / 2.5; return max(a, b) + h * h * .625; }',
    'float roundRect(vec2 p, vec2 s, float r){ p = abs(p) - s + r; return min(max(p.x, p.y), 0.) + length(max(p, 0.)) - r; }',
    'float hull(vec3 p){',
    '  float plan = roundRect(p.xy - vec2(89., 81.), vec2(89., 81.), p.x < 89. && p.y < 81. ? 17. : 3.5);',
    '  return roundRect(vec2(max(plan, -40.) + 40., p.z - 59.), vec2(40., 59.), 5.); }',
    'float blockDistance(vec3 p){',
    '  vec3 c = abs(p - vec3(91., 83., 88.)) - vec3(75., 69., 60.);',
    '  float d = carve(hull(p), -max(c.x, max(c.y, c.z)));',
    '  float slot = max(length(p.xy - vec2(101.5, 89.)) - 62.25, abs(p.y - 89.) - 31.75);',
    '  d = carve(d, -max(slot - clamp(8. - p.z, 0., 16.) * .75, p.z - 50.));',
    '  d = carve(d, -max(roundRect(vec2(p.y - 89., p.z - 66.), vec2(25.5, 39.75), 25.5) - clamp(4. - p.x, 0., 8.) * .6, p.x - 45.));',
    '  return carve(d, -max(roundRect(vec2(p.x - 101.5, p.z - 66.), vec2(25.5, 39.75), 25.5) - clamp(4. - p.y, 0., 8.) * .6, p.y - 45.)); }',
    'vec3 blockNormal(vec3 p){',
    '  float s = clamp(length(fwidth(p)) * .45, .6, 5.); vec2 e = vec2(s, -s);',
    '  return normalize(e.xyy * blockDistance(p + e.xyy) + e.yyx * blockDistance(p + e.yyx) + e.yxy * blockDistance(p + e.yxy) + e.xxx * blockDistance(p + e.xxx)); }'
  ].join('\n');

  // Turns the formula into a mesh: one point per 6 mm cell on the surface, joined by squares
  function blockGeometry() {
    var STEP = 6, FROM = -9, nx = 33, ny = 31, nz = 23, i, j, k, n;
    var f = new Float32Array(nx * ny * nz), cell = new Int32Array(nx * ny * nz).fill(-1);
    for (n = 0, k = 0; k < nz; k++) for (j = 0; j < ny; j++) for (i = 0; i < nx; i++, n++) {
      f[n] = blockDistance(FROM + i * STEP, FROM + j * STEP, FROM + k * STEP);
    }
    var dy = nx, dz = nx * ny, corners = [0, 1, dy, dy + 1, dz, dz + 1, dz + dy, dz + dy + 1];
    var edges = [0, 1, 2, 3, 4, 5, 6, 7, 0, 2, 1, 3, 4, 6, 5, 7, 0, 4, 1, 5, 2, 6, 3, 7];
    var pos = [], nor = [], idx = [];

    function slope(x, y, z) {
      var e = 0.5, a = blockDistance(x + e, y - e, z - e), b = blockDistance(x - e, y - e, z + e);
      var c = blockDistance(x - e, y + e, z - e), d = blockDistance(x + e, y + e, z + e);
      var gx = a - b - c + d, gy = c - a - b + d, gz = b - a - c + d, l = Math.hypot(gx, gy, gz) || 1;
      return [gx / l, gy / l, gz / l];
    }

    for (k = 0; k < nz - 1; k++) for (j = 0; j < ny - 1; j++) for (i = 0; i < nx - 1; i++) {
      n = i + dy * j + dz * k;
      var x = 0, y = 0, z = 0, hits = 0;
      for (var e = 0; e < 24; e += 2) {
        var a = edges[e], b = edges[e + 1], fa = f[n + corners[a]], fb = f[n + corners[b]];
        if ((fa < 0) === (fb < 0)) continue;
        var t = fa / (fa - fb);
        x += (a & 1) + t * ((b & 1) - (a & 1));
        y += (a >> 1 & 1) + t * ((b >> 1 & 1) - (a >> 1 & 1));
        z += (a >> 2) + t * ((b >> 2) - (a >> 2));
        hits++;
      }
      if (!hits) continue;
      x = FROM + (i + x / hits) * STEP; y = FROM + (j + y / hits) * STEP; z = FROM + (k + z / hits) * STEP;
      for (var pull = 0; pull < 3; pull++) {
        var g = slope(x, y, z), d = blockDistance(x, y, z);
        x -= g[0] * d; y -= g[1] * d; z -= g[2] * d;
      }
      cell[n] = pos.length / 3;
      pos.push(x - 89, y - 81, z - 59);
      nor.push.apply(nor, slope(x, y, z));
    }

    function square(a, b, c, d, flip) {
      if (flip) idx.push(a, d, c, a, c, b); else idx.push(a, b, c, a, c, d);
    }
    for (k = 1; k < nz - 1; k++) for (j = 1; j < ny - 1; j++) for (i = 1; i < nx - 1; i++) {
      n = i + dy * j + dz * k;
      var solid = f[n] < 0;
      if (solid !== f[n + 1] < 0) square(cell[n - dy - dz], cell[n - dz], cell[n], cell[n - dy], !solid);
      if (solid !== f[n + dy] < 0) square(cell[n - 1 - dz], cell[n - 1], cell[n], cell[n - dz], !solid);
      if (solid !== f[n + dz] < 0) square(cell[n - 1 - dy], cell[n - dy], cell[n], cell[n - 1], !solid);
    }
    var geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(pos), 3));
    geo.setAttribute('normal', new THREE.BufferAttribute(new Float32Array(nor), 3));
    geo.setIndex(new THREE.BufferAttribute(new Uint16Array(idx), 1));
    return geo;
  }

  // Steel for one block. Edges and holes are shaded from the formula, so they stay crisp on a light mesh.
  function blockMaterial() {
    var m = new THREE.MeshPhongMaterial({ color: 0x52637f, specular: 0x4a5a72, shininess: 26, emissive: 0x009fe3, emissiveIntensity: 0 });
    m.onBeforeCompile = function (shader) {
      shader.vertexShader = 'varying vec3 vMm;\n' + shader.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvMm = position + vec3(89., 81., 59.);');
      shader.fragmentShader = SHAPE_GLSL + '\n' + shader.fragmentShader
        .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\nnormal = normalize(normalMatrix * blockNormal(vMm));')
        .replace('#include <aomap_fragment>', [
          '#include <aomap_fragment>',
          // Reflections of a dark floor, a soft sky and two studio lamps
          'vec3 eyeDir = normalize(vViewPosition), mirror = reflect(-eyeDir, normal);',
          'vec3 studio = mix(vec3(.02, .035, .07), vec3(.2, .26, .36), smoothstep(-.7, .8, mirror.y));',
          'studio += vec3(1.) * smoothstep(.55, .98, dot(mirror, vec3(-.48, .72, .5)));',
          'studio += vec3(.3, .55, .8) * smoothstep(.6, .95, dot(mirror, vec3(.88, .36, .3)));',
          'reflectedLight.indirectSpecular += studio * (.34 + .5 * pow(1. - saturate(dot(normal, eyeDir)), 4.));',
          // Deeper inside the block means less light
          'float open = mix(1., .16, smoothstep(1.5, 17., -hull(vMm)));',
          'reflectedLight.directDiffuse *= open; reflectedLight.directSpecular *= open;',
          'reflectedLight.indirectDiffuse *= open; reflectedLight.indirectSpecular *= open;'
        ].join('\n'));
    };
    return m;
  }

  /* ---------- the container ---------- */

  // Collects flat pieces and turns them into one mesh
  function Parts() { this.pos = []; this.nor = []; this.col = []; this.uv = []; }

  // Four corners, counter-clockwise from outside. tones: brightness at each corner.
  Parts.prototype.quad = function (a, b, c, d, color, tones, uvs) {
    var ux = b[0] - a[0], uy = b[1] - a[1], uz = b[2] - a[2], vx = c[0] - a[0], vy = c[1] - a[1], vz = c[2] - a[2];
    var n = [uy * vz - uz * vy, uz * vx - ux * vz, ux * vy - uy * vx], l = Math.hypot(n[0], n[1], n[2]) || 1;
    var pts = [a, b, c, a, c, d], order = [0, 1, 2, 0, 2, 3];
    for (var i = 0; i < 6; i++) {
      var tone = tones ? tones[order[i]] : 1;
      this.pos.push(pts[i][0], pts[i][1], pts[i][2]);
      this.nor.push(n[0] / l, n[1] / l, n[2] / l);
      this.col.push(color.r * tone, color.g * tone, color.b * tone);
      this.uv.push(uvs ? uvs[order[i]][0] : 0, uvs ? uvs[order[i]][1] : 0);
    }
  };

  Parts.prototype.box = function (x0, x1, y0, y1, z0, z1, color) {
    var t;
    if (x0 > x1) { t = x0; x0 = x1; x1 = t; }
    if (y0 > y1) { t = y0; y0 = y1; y1 = t; }
    if (z0 > z1) { t = z0; z0 = z1; z1 = t; }
    this.quad([x1, y0, z1], [x1, y0, z0], [x1, y1, z0], [x1, y1, z1], color);
    this.quad([x0, y0, z0], [x0, y0, z1], [x0, y1, z1], [x0, y1, z0], color);
    this.quad([x0, y1, z1], [x1, y1, z1], [x1, y1, z0], [x0, y1, z0], color);
    this.quad([x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1], color);
    this.quad([x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1], color);
    this.quad([x1, y0, z0], [x0, y0, z0], [x0, y1, z0], [x1, y1, z0], color);
  };

  // A ribbed sheet. steps: [position, depth] along the ribs; edges(position) = [low, high]; at(position, v, depth) = point
  Parts.prototype.sheet = function (steps, edges, at, flip, color, uvAt) {
    for (var i = 0; i < steps.length - 1; i++) {
      var p = steps[i], q = steps[i + 1], e = edges((p[0] + q[0]) / 2);
      var rows = [[e[0], 0.55], [e[0] + 0.09, 1], [e[1] - 0.09, 1], [e[1], 0.55]];
      var tp = 1 - p[1] * 5, tq = 1 - q[1] * 5;
      for (var r = 0; r < 3; r++) {
        var lo = rows[r], hi = rows[r + 1];
        var pts = [at(p[0], lo[0], p[1]), at(q[0], lo[0], q[1]), at(q[0], hi[0], q[1]), at(p[0], hi[0], p[1])];
        var tones = [tp * lo[1], tq * lo[1], tq * hi[1], tp * hi[1]];
        var uvs = uvAt ? pts.map(uvAt) : null;
        if (flip) { pts.reverse(); tones.reverse(); if (uvs) uvs.reverse(); }
        this.quad(pts[0], pts[1], pts[2], pts[3], color, tones, uvs);
      }
    }
  };

  Parts.prototype.mesh = function (material) {
    var geo = new THREE.BufferGeometry(), self = this;
    [['position', 'pos', 3], ['normal', 'nor', 3], ['color', 'col', 3], ['uv', 'uv', 2]].forEach(function (a) {
      geo.setAttribute(a[0], new THREE.BufferAttribute(new Float32Array(self[a[1]]), a[2]));
    });
    var mesh = new THREE.Mesh(geo, material);
    mesh.castShadow = mesh.receiveShadow = true;
    return mesh;
  };

  // Rib positions between two ends: flat, down, flat, up
  function ribs(from, to, count, depth) {
    var out = [], pitch = (to - from) / count;
    for (var i = 0; i < count; i++) {
      var s = from + i * pitch;
      out.push([s, depth], [s + pitch * 0.18, depth], [s + pitch * 0.34, 0], [s + pitch * 0.66, 0], [s + pitch * 0.82, depth]);
    }
    out.push([to, depth]);
    return out;
  }

  function container(logoTexture) {
    var paint = new THREE.Color(0xf4f7fa), seat = new THREE.Color(0x2a3c5a), dark = new THREE.Color(0x0c1a33), bar = new THREE.Color(0xc9d3df);
    var parts = new Parts();
    var IN = 0.02;                       // the frame sits a little behind the blocks
    var PW = 0.3, PL = 0.34;             // corner posts
    var ex = X - BW, ey = Y - BH, ez = Z - BL;  // inner limits of the corner blocks
    var SEAT = 0.025, fx = ex - SEAT, fy = ey - SEAT, fz = ez - SEAT;  // the frame stops behind the seat plates
    var DEEP = 0.036;                    // depth of the wall ribs
    var sides = [-1, 1];

    sides.forEach(function (s) {
      // Rails along the top and bottom, and headers across the ends
      parts.box(s * (X - 0.14), s * (X - IN), Y - 0.19, Y - IN, -fz, fz, paint);
      parts.box(s * (X - 0.14), s * (X - IN), -Y + IN, -Y + 0.24, -fz, fz, paint);
      parts.box(-fx, fx, Y - 0.21, Y - IN, s * (Z - 0.14), s * (Z - IN), paint);
      parts.box(-fx, fx, -Y + IN, -Y + 0.24, s * (Z - 0.14), s * (Z - IN), paint);
      // Forklift pockets
      sides.forEach(function (e) {
        var p = [[s * (X - IN + 0.002), -Y + 0.065, e * 0.55 - 0.2], [s * (X - IN + 0.002), -Y + 0.065, e * 0.55 + 0.2], [s * (X - IN + 0.002), -Y + 0.185, e * 0.55 + 0.2], [s * (X - IN + 0.002), -Y + 0.185, e * 0.55 - 0.2]];
        if (s > 0) p.reverse();
        parts.quad(p[0], p[1], p[2], p[3], dark);
      });
      sides.forEach(function (e) {
        // Corner posts, and the dark seat behind each block
        parts.box(s * (X - IN - PW), s * (X - IN), -fy, fy, e * (Z - IN - PL), e * (Z - IN), paint);
        sides.forEach(function (v) {
          parts.box(s * fx, s * (X - IN), v * ey, v * fy, e * fz, e * (Z - IN), seat);
          parts.box(s * ex, s * fx, v * ey, v * (Y - IN), e * fz, e * (Z - IN), seat);
          parts.box(s * ex, s * (X - IN), v * ey, v * (Y - IN), e * ez, e * fz, seat);
        });
      });

      // Long side with the logo
      var span = Z - IN - PL, side = [[-span, DEEP]].concat(ribs(-fz, fz, 17, DEEP), [[span, DEEP]]);
      parts.sheet(side, function (z) { return Math.abs(z) > fz ? [-fy, fy] : [-Y + 0.24, Y - 0.19]; },
        function (z, y, d) { return [s * (X - 0.045 - d), y, z]; }, s > 0, paint,
        function (p) { return [(Z - s * p[2]) / LENGTH, (p[1] + Y) / HEIGHT]; });

      // Door leaf: ribs run across, bars and hinges sit in front
      var wide = X - IN - PW - 0.01;
      var leaf = [[-Y + 0.24, 0.03], [-fy, 0.03]].concat(ribs(-ey + 0.05, ey - 0.05, 5, 0.03), [[fy, 0.03], [Y - 0.21, 0.03]]);
      parts.sheet(leaf, function (y) { var w = Math.abs(y) > fy ? fx : wide; return s > 0 ? [0.014, w] : [-w, -0.014]; },
        function (y, x, d) { return [x, y, Z - 0.05 - d]; }, true, paint);
      [0.17, 0.43].forEach(function (x) {
        parts.box(s * x - 0.02, s * x + 0.02, -Y + 0.05, Y - 0.05, Z - 0.03, Z + 0.012, bar);
        [-1, 1].forEach(function (v) { parts.box(s * x - 0.055, s * x + 0.055, v * (Y - 0.17), v * (Y - 0.07), Z - 0.03, Z + 0.02, bar); });
        [-0.62, 0.05, 0.62].forEach(function (y) { parts.box(s * x - 0.05, s * x + 0.05, y - 0.025, y + 0.025, Z - 0.06, Z + 0.018, bar); });
        parts.box(s * x, s * (x + (x < 0.3 ? 0.2 : 0.24)), -0.3, -0.262, Z - 0.02, Z + 0.024, bar);
      });
      [-0.66, -0.24, 0.24, 0.66].forEach(function (y) { parts.box(s * (wide - 0.05), s * (wide + 0.05), y - 0.05, y + 0.05, Z - 0.05, Z - 0.004, bar); });
    });
    parts.box(-0.014, 0.014, -Y + 0.25, Y - 0.22, Z - 0.09, Z - 0.075, dark);

    // Roof and closed front end
    var roof = [[-Z + 0.14, 0.022]].concat(ribs(-fz, fz, 14, 0.022), [[Z - 0.14, 0.022]]);
    parts.sheet(roof, function (z) { var w = Math.abs(z) > fz ? fx : X - 0.14; return [-w, w]; },
      function (z, x, d) { return [x, Y - 0.04 - d, z]; }, false, paint);
    var end = X - IN - PW, front = [[-end, DEEP]].concat(ribs(-fx, fx, 5, DEEP), [[end, DEEP]]);
    parts.sheet(front, function (x) { return Math.abs(x) > fx ? [-fy, fy] : [-Y + 0.24, Y - 0.21]; },
      function (x, y, d) { return [x, y, -(Z - 0.045 - d)]; }, true, paint);
    // A plain body just behind the sheets, so no gap can show through
    var gx = fx - 0.005, gy = fy - 0.005, gz = fz - 0.005;
    parts.box(-X + 0.1, X - 0.1, -gy, gy, -Z + 0.1, Z - 0.1, paint);
    parts.box(-X + 0.1, X - 0.1, -Y + 0.08, Y - 0.08, -gz, gz, paint);
    parts.box(-gx, gx, -Y + 0.08, Y - 0.08, -Z + 0.1, Z - 0.1, paint);

    return parts.mesh(new THREE.MeshPhongMaterial({ vertexColors: true, specular: 0x1c2026, shininess: 18, map: logoTexture }));
  }

  // White wall with the logo in the middle
  function wallTexture(size, done) {
    var c = document.createElement('canvas'), img = new Image();
    c.width = size; c.height = Math.round(size * HEIGHT / LENGTH);
    var g = c.getContext('2d');
    g.fillStyle = '#fff'; g.fillRect(0, 0, c.width, c.height);
    var tex = new THREE.CanvasTexture(c);
    tex.colorSpace = THREE.SRGBColorSpace;
    img.onload = function () {
      var w = c.width * 0.58, h = w * img.height / img.width;
      g.drawImage(img, (c.width - w) / 2, (c.height - h) / 2, w, h);
      tex.needsUpdate = true;
      done();
    };
    img.onerror = done;
    img.src = LOGO;
    return tex;
  }

  /* ---------- movement ---------- */

  function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }
  function smooth(v) { v = clamp01(v); return v * v * (3 - 2 * v); }
  function leaveEase(v) { v = 1 - clamp01(v); return 1 - v * v * v * v; }
  function returnEase(v) { v = clamp01(v); return v < 0.5 ? 4 * v * v * v : 1 - Math.pow(2 - 2 * v, 3) / 2; }

  // How far each block floats away from its corner (width, height, length)
  var FLOAT = [[1.1, 0.45, 0.45], [0.6, 0.62, 0.7], [1.25, 0.8, 0.4], [0.8, 1.15, 0.65], [0.7, 0.6, 0.65], [1.2, 0.42, 0.45], [0.95, 1.2, 0.6], [0.75, 0.85, 0.75]];
  var ORDER = [2, 5, 0, 7, 4, 1, 6, 3];  // which block flies back first, second, ...
  var BACK_OFF = 0.34;                   // how much further away the camera moves while the blocks are apart

  function start(box) {
    var renderer, canvas = document.createElement('canvas');
    try {
      renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });
    } catch (e) { return; }  // no 3D on this device: the picture stays

    var small = Math.min(screen.width, screen.height) < 700;
    var ratio = Math.min(window.devicePixelRatio || 1, 2);   // pixels drawn per screen pixel
    var scene = new THREE.Scene(), camera = new THREE.PerspectiveCamera(26, 1, 1, 60);
    var eye = new THREE.Vector3(0, 5.42, 13.1);              // from the middle of the container to the camera
    var model = new THREE.Group(), blocks = [];
    var live = false, seen = true, dirty = true, frame = 0, last = 0;
    var paused = !!window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
    var time = 0, running = 0, angle = START, tilt = 0, drag = null, swing = 0;

    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.05;
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFShadowMap;
    renderer.debug.onShaderError = stop;
    camera.position.copy(eye);
    camera.lookAt(0, 0, 0);

    var sun = new THREE.DirectionalLight(0xffffff, 3.1), rim = new THREE.DirectionalLight(0x6cc5ff, 1.1);
    sun.position.set(-6.5, 7.4, 7.2);
    sun.castShadow = true;
    sun.shadow.mapSize.set(small ? 1024 : 2048, small ? 1024 : 2048);
    sun.shadow.camera.left = sun.shadow.camera.bottom = -5;
    sun.shadow.camera.right = sun.shadow.camera.top = 5;
    sun.shadow.camera.near = 4; sun.shadow.camera.far = 22;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03; sun.shadow.radius = 3;
    rim.position.set(7, 3, -6);
    scene.add(sun, rim, new THREE.HemisphereLight(0xe6efff, 0x2b3f66, 1.55), model);

    function addContainer() {
      return new Promise(function (done) { model.add(container(wallTexture(small ? 1024 : 2048, done))); });
    }

    function addBlocks() {
      var shape = blockGeometry();
      for (var i = 0; i < 8; i++) {
        var sx = i & 4 ? 1 : -1, sy = i & 2 ? 1 : -1, sz = i & 1 ? 1 : -1;  // which corner
        var holder = new THREE.Group(), mesh = new THREE.Mesh(shape, blockMaterial());
        // Turn the block so its slot faces up or down and its outer faces point out of this corner
        mesh.matrixAutoUpdate = false;
        mesh.matrix.makeBasis(new THREE.Vector3(0, 0, -sz * MM), new THREE.Vector3(-sx * MM, 0, 0), new THREE.Vector3(0, -sy * MM, 0));
        mesh.castShadow = mesh.receiveShadow = true;
        holder.add(mesh);
        model.add(holder);
        blocks.push({
          holder: holder, material: mesh.material, order: ORDER[i],
          home: new THREE.Vector3(sx * (X - BW / 2), sy * (Y - BH / 2), sz * (Z - BL / 2)),
          away: new THREE.Vector3(sx * FLOAT[i][0], sy * FLOAT[i][1], sz * FLOAT[i][2]),
          axis: new THREE.Vector3(Math.sin(i * 2.4 + 1), Math.cos(i * 1.7), Math.sin(i * 3.1 + 2)).normalize(),
          spin: (i % 2 ? 1 : -1) * (0.35 + 0.07 * i), phase: i * 1.9
        });
      }
    }

    // Puts everything where it belongs at this moment
    var level = new THREE.Quaternion(), tumble = new THREE.Quaternion();
    function place() {
      var t = time % LOOP, spread = 0;
      blocks.forEach(function (b) {
        var back = RETURN + b.order * GAP;
        var apart = leaveEase((t - LEAVE - b.order * 0.05) / 1.6) * (1 - returnEase((t - back) / FLY));
        spread += apart / blocks.length;
        b.holder.position.copy(b.home).addScaledVector(b.away, apart);
        b.holder.position.y += Math.sin(time * 1.1 + b.phase) * 0.09 * apart;
        tumble.setFromAxisAngle(b.axis, b.phase + time * b.spin);
        b.holder.quaternion.slerpQuaternions(level, tumble, smooth((apart - 0.12) / 0.8));
        // A short glow as the block locks on
        var since = t - back - FLY * 0.93;
        b.material.emissiveIntensity = since > 0 ? 0.9 * Math.exp(-since * 4.5) : 0;
      });
      model.rotation.set(tilt, angle, 0);
      camera.position.set(0, -0.05, 0).addScaledVector(eye, 1 + BACK_OFF * smooth(spread));
    }

    function draw() { place(); renderer.render(scene, camera); dirty = false; }

    function resize() {
      var w = box.clientWidth, h = box.clientHeight;
      if (!w || !h) return;
      renderer.setPixelRatio(ratio);
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // Always keep a VIEW-shaped frame in sight, like object-fit: contain does for the picture
      camera.fov = 2 * Math.atan(Math.tan(13 * Math.PI / 180) * Math.max(1, VIEW / camera.aspect)) * 180 / Math.PI;
      camera.updateProjectionMatrix();
      if (live) draw();
    }

    // If the device is too slow, draw fewer pixels first; if that is not enough, stop the movement
    var frames = 0, spent = 0;
    function watchSpeed(ms) {
      if (ms > 1000 || ++frames < 12) return;
      spent += ms;
      if (frames < 52) return;
      var average = spent / 40;
      frames = spent = 0;
      if (average > 42 && ratio > 1) { ratio = Math.max(1, ratio * 0.7); resize(); }
      else if (average > 90) { time = 0; setPaused(true); }
    }

    function tick(now) {
      var ms = Math.max(0, now - last), dt = Math.min(ms / 1000, 0.05);
      frame = 0;
      last = now;
      if (!live || !seen) return;
      if (!paused) {
        time += dt; running += dt;
        if (!drag) angle += TURN * dt * smooth(running / 1.2);
        watchSpeed(ms);
      }
      if (!drag && swing) {
        angle += swing * dt;
        swing *= Math.pow(0.04, dt);
        if (Math.abs(swing) < 0.02) swing = 0;
      }
      if (!paused || swing || dirty) draw();
      if (!paused || swing || drag) wake();
    }
    function wake() {
      if (!frame && live && seen) frame = requestAnimationFrame(tick);
    }

    // Drag to turn. Up and down swipes on a phone still scroll the page.
    canvas.addEventListener('pointerdown', function (e) {
      if (e.button) return;
      drag = { x: e.clientX, y: e.clientY, at: e.timeStamp };
      swing = 0;
      canvas.setPointerCapture(e.pointerId);
      box.classList.add('is-dragging');
      wake();
    });
    canvas.addEventListener('pointermove', function (e) {
      if (!drag) return;
      var turn = (e.clientX - drag.x) * 0.008;
      angle += turn;
      swing = Math.max(-4, Math.min(4, turn / Math.max(0.008, (e.timeStamp - drag.at) / 1000)));
      if (e.pointerType === 'mouse') tilt = Math.max(-0.32, Math.min(0.5, tilt + (e.clientY - drag.y) * 0.004));
      drag = { x: e.clientX, y: e.clientY, at: e.timeStamp };
      dirty = true;
      box.classList.add('was-dragged');
    });
    ['pointerup', 'pointercancel'].forEach(function (type) {
      canvas.addEventListener(type, function (e) {
        // No swing if the visitor held still before letting go, or is scrolling the page
        if (type === 'pointercancel' || (drag && e.timeStamp - drag.at > 80)) swing = 0;
        drag = null;
        box.classList.remove('is-dragging');
        wake();
      });
    });

    var hint = document.createElement('span'), button = document.createElement('button');
    hint.className = 'hero-3d-hint';
    hint.textContent = 'Drag to turn';
    button.type = 'button';
    button.className = 'hero-3d-btn';
    button.addEventListener('click', function () { frames = spent = 0; setPaused(!paused); });
    function setPaused(value) {
      paused = value;
      button.setAttribute('aria-label', value ? 'Play the 3D animation' : 'Pause the 3D animation');
      button.innerHTML = '<svg viewBox="0 0 24 24" width="18" height="18" fill="currentColor" aria-hidden="true"><path d="' +
        (value ? 'M8 5v14l11-7z' : 'M7 5h4v14H7zM13 5h4v14h-4z') + '"/></svg>';
      dirty = true;
      last = performance.now();
      wake();
    }

    function stop() { live = false; box.classList.remove('is-live'); }
    function go() {
      live = true;
      draw();
      if (!live) return;
      box.classList.add('is-live');
      setPaused(paused);
    }
    canvas.addEventListener('webglcontextlost', stop);
    canvas.addEventListener('webglcontextrestored', go);
    canvas.setAttribute('aria-hidden', 'true');
    box.appendChild(canvas);
    box.appendChild(hint);
    box.appendChild(button);

    // Get ready in small steps so the page never freezes. The picture shows until the last step.
    var steps = [addContainer, addBlocks, function () { resize(); return renderer.compileAsync(scene, camera); }, go, function () {
      new ResizeObserver(resize).observe(box);
      new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; last = performance.now(); wake(); }).observe(box);
    }];
    (function nextStep() {
      var step = steps.shift();
      if (step) Promise.resolve(step()).then(function () { setTimeout(nextStep, 0); });
    })();

    // For checks: jump to a moment and draw it
    box.corner3d = {
      show: function (seconds, turn) { setPaused(true); time = seconds; angle = turn === undefined ? START + TURN * seconds : turn; draw(); },
      state: function () {
        return { live: live, seen: seen, paused: paused, time: time, angle: angle, tilt: tilt, ratio: ratio, programs: renderer.info.programs.length, calls: renderer.info.render.calls, triangles: renderer.info.render.triangles };
      },
      gl: renderer.getContext()
    };
  }

  function init() {
    if (window.THREE) Array.prototype.forEach.call(document.querySelectorAll('[data-corner-3d]'), start);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
