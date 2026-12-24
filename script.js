<<<<<<< HEAD
/* ========= CUSTOMIZE EVERYTHING HERE ========= */
const site = {
  greeting: "for you, my honey",
  subtitle: "i grew your favorite—tulips. like my love, they never wilt.",
  button: "open your letters",
  listTitle: "pick a letter"
};

// Add a letter by copying a { ... }, block. Write between the backticks ` `.
const letters = [
  { title: "Merry Christmas but I called", date: "december 25, 2026", typewriter: true, content: `
    (Tap or click on this letter to skip animation :> )

  Before you read this, I have one small request, hun. Please don't show this letter to your friends or share it with anyone else. This is something personal and special that I wrote for you, and I hope you can keep it between us. I put a lot of thought and feelings into every word, so it would mean a lot to me if you kept it that way. Thank you for understanding.
  Hello, hun and Merry Christmas!


I hope you're doing well. I hope life has been kinder to you lately, that you're taking care of yourself, and that you're still finding reasons to smile even on the days when things get difficult. I hope you're making progress with your dreams, enjoying the little things, and becoming the person you've always wanted to be. You deserve to experience all the beautiful things life has to offer, and I genuinely hope you get to experience them.

It's strange how life can change so much in such a short amount of time. There was a time when telling you about my day was something I never had to think twice about. I would see something interesting, hear a song, or experience something funny, and immediately imagine how I would tell you about it. Sometimes, I still find myself wondering what you would say about certain things or what your reaction would be. Some habits become so natural that even when everything changes, a part of you still remembers them.

Three years is a long time to share your life with someone. We built routines, created memories, made plans, and imagined a future that we genuinely believed we would experience together. I still remember our first meetup, the places we visited, our favorite drinks, the conversations that lasted for hours, and all those little moments that probably seemed ordinary to everyone else. To me, they meant so much because I got to experience them with you.

I still think about the dreams we used to talk about. You wanted to live somewhere beside the beach, while I wanted to experience life in Iceland. We had our own ideas of what our future would look like, and I remember how easily we could spend time talking about a life that hadn't even happened yet. It's funny how we could imagine so much together, from the places we'd live to the simplest things we'd do every day. I wonder what those conversations would look like now, knowing everything we've been through.

I also hope you still remember the songs I played and sang for you. I put so much of myself into those moments, hoping that the music would express the things I sometimes struggled to say. I hope you never thought those efforts were meaningless. Every song, every little gift, every flower, and every meal I prepared came from a genuine desire to make you happy. I wasn't always good at expressing myself, but I tried to show you how much you meant to me through the things I knew how to do.

I know we weren't perfect. We had our arguments, misunderstandings, differences, and moments when we didn't know how to understand each other. There were times when I hurt you, and times when I was hurt, too. I wish I had handled certain situations better, listened more carefully, and learned how to express my feelings without allowing my emotions to take over. I also wish we had found a better way to understand each other's struggles instead of letting them become reasons to hurt one another. I have a lot to reflect on, and I know there are lessons from our relationship that I will carry with me for a long time.

Despite everything, I don't want to remember us only through the painful things that happened. I want to remember the laughter, the affection, the late-night conversations, the music, the little adventures, and the dreams we once shared. I want to remember that there was a time when we made each other happy, when even the simplest moments felt special, and when we genuinely believed we would have more years ahead of us.

You taught me so much about life, hun. You taught me to appreciate the little things, to be kinder, to understand different perspectives, and to cherish the people who matter most. You also made me discover parts of myself I never really knew existed. I used to think romance movies were silly, and now here I am, writing letters and finding meaning in songs I probably wouldn't have listened to before. It's funny how one person can change the way you see so many things.

I know I've said before that I wanted to spend my life with you. I meant it. I was ready to experience the ordinary days, the difficult seasons, the unexpected adventures, and everything else that came with building a life together. I know that life doesn't always follow the plans we make, and sometimes even people who love each other deeply find themselves going in different directions. Still, I hope that what we shared won't become something we only remember with sadness.

I don't know what the future holds for either of us. Maybe life has different plans, maybe we're meant to continue growing separately, or maybe there are still things neither of us has completely understood about what happened between us. I sometimes wonder whether two people who once knew each other so well can meet again someday, not necessarily as the same people they used to be, but as people who have grown, learned, and understood themselves a little better. I wonder what it would be like to have a conversation without carrying all the hurt from the past, to see how much we've changed, and to discover whether there's still something worth understanding between us. I'm not expecting anything from you, and I don't want you to feel that you owe me an answer. It's simply something that crosses my mind from time to time.

For now, I hope you're happy. I hope you're surrounded by people who appreciate you, that you never give up on your dreams, and that you always find the strength to face whatever comes your way. Please take care of yourself, be kind to yourself, and never forget that your life has so much more waiting for you.

As for me, I'm learning to move forward, too. I'm learning to build new routines, enjoy things on my own, and make memories outside the life I once knew with you. It hasn't always been easy, but I know I have to keep growing. I want to become a better person, not just because of what happened between us, but because there are still so many things I want to accomplish in life.

I don't regret having met you, hun. Even though things didn't turn out the way we once hoped, I'm grateful that our paths crossed and that I got to experience those three years with you. I hope that when you look back on that part of your life, you remember that there was genuine happiness in it, too.

Thank you for being part of my life, for the memories, the lessons, the laughter, and the love. I hope the future is kind to you, wherever it takes you.

Take care always, hun.

With all the love and gratitude I still carry,

Goodbye for now..
  ` },

];

// Add songs here. File names are case-sensitive once online.
const playlist = [
  { title: "Nothing", artist: "Steve Lacy", cover: "images/album-covers/steve.png", audio: "music/nothing.mp3" },
  { title: "Who Knows", artist: "Daniel Caesar", cover: "images/album-covers/daniel.png", audio: "music/Who Knows.mp3" }
];
/* ========= END OF CUSTOMIZING ========= */

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

/* Animated glyph-rendered tulip bouquet. Load AFTER script.js:
   <script src="bouquet.js"></script>                                  */

/* ========= BOUQUET SETTINGS ========= */
const flowerSettings = {
  flowerCount: 12,       // 3 to 18 tulips
  bouquetSize: 1,        // 0.8 = smaller, 1.15 = bigger
  animationSpeed: 0.8,
  swayAmount: 0.6,       // 0 = still
  particleDensity: 24,   // floating petals
  bloomAnimation: true,  // assemble and bloom on page load
  detail: 112,           // characters across (lower = faster)
  colors: {
    petals: "#d4546c", dustyRose: "#c87887", highlights: "#f7c3c8", shadows: "#6f2338",
    stems: "#66813f", leaves: "#3b5a32", wrapper: "#b3936b", ribbon: "#d26f7c"
  }
};

(() => {
  const S = flowerSettings, C = S.colors;
  const host = document.getElementById("tulips");
  if (!host) return;
  const canvas = document.createElement("canvas");
  canvas.setAttribute("role", "img");
  canvas.setAttribute("aria-label", "a bouquet of pink tulips");
  host.replaceChildren(canvas);
  const css = document.createElement("style");
  css.textContent = "#tulips{display:flex!important;justify-content:center;width:100%!important;height:auto!important;margin:6px auto 12px!important;animation:none!important;transform:none!important;cursor:pointer}#tulips pre{display:none!important}#tulips canvas{max-width:100%}";
  document.head.append(css);

  const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const weak = navigator.hardwareConcurrency <= 4 || matchMedia("(max-width:500px)").matches;
  const out = canvas.getContext("2d");
  const model = document.createElement("canvas");          // tiny "3D" picture, 1 pixel = 1 character
  const m = model.getContext("2d", { willReadFrequently: true });
  const atlas = document.createElement("canvas"), a = atlas.getContext("2d");
  const slots = new Map();
  const RAMPS = ["@%#*+:.", "#Y}|/:'", "#H=+~-."];          // petals, greenery, paper (dense to light)

  let seed = 11;
  const rnd = () => (seed = seed * 16807 % 2147483647) / 2147483647;
  const ease = v => (v = Math.max(0, Math.min(1, v))) * v * (3 - 2 * v);
  const mix = (x, y, t) => "#" + [1, 3, 5].map(i => {
    const p = parseInt(x.slice(i, i + 2), 16), q = parseInt(y.slice(i, i + 2), 16);
    return Math.round(p + (q - p) * t).toString(16).padStart(2, "0");
  }).join("");
  const dark = (c, t) => mix(c, "#160c08", t), light = (c, t) => mix(c, "#fff3e4", t);
  const grad = (g, ...stops) => (stops.forEach((c, i) => g.addColorStop(i / (stops.length - 1), c)), g);
  const lin = (x, y, x2, y2, ...s) => grad(m.createLinearGradient(x, y, x2, y2), ...s);
  const P = d => new Path2D(d);
  const fill = (path, style, edge, width = 1.2) => {
    m.fillStyle = style; m.fill(path);
    if (edge) { m.strokeStyle = edge; m.lineWidth = width; m.stroke(path); }
  };
  const line = (path, color, width) => { m.strokeStyle = color; m.lineWidth = width; m.stroke(path); };

  // Tulip petals (base of the flower is at 0,0)
  const back = P("M0 0C-15 -3 -17 -23 -10 -33Q-4 -30 -2 -26Q2 -35 5 -35Q8 -30 9 -28L12 -32C18 -20 15 -3 0 0Z");
  const left = P("M0 1C-16 1 -18 -19 -11 -31C-1 -26 6 -12 0 1Z");
  const right = P("M0 1C16 1 18 -19 11 -31C1 -26 -6 -12 0 1Z");
  const front = P("M0 2C-13 0 -13 -18 -4 -26Q0 -31 4 -26C13 -18 13 0 0 2Z");
  const rim = P("M-1 -28C-7 -23 -10 -17 -9 -9M11 -28Q14 -21 13 -13");
  const vein = P("M1 -3Q3 -12 1 -22");

  const count = Math.max(3, Math.min(18, Math.round(S.flowerCount)));
  const size = Math.max(.95, Math.min(1.4, Math.sqrt(12 / count))) * 1.08;
  const flowers = Array.from({ length: count }, (_, i) => {
    const r = Math.sqrt((i + .5) / count), ang = i * 2.39996 + .5;
    const x = 100 + Math.cos(ang) * r * 57 + rnd() * 4 - 2;
    const y = 72 + Math.sin(ang) * r * 43 + rnd() * 4 - 2;
    const p = mix(i % 3 === 1 ? C.dustyRose : C.petals, C.shadows, Math.max(0, (90 - y) / 230)); // back = darker
    const radial = m.createRadialGradient(-4, -19, 1, 0, -13, 19);
    return {
      x, y, s: size * (.92 + rnd() * .16), tilt: (x - 100) / 120 + rnd() * .14 - .07, phase: rnd() * 6.28,
      back: lin(0, -34, 0, 0, mix(p, C.shadows, .45), C.shadows),
      left: lin(-14, -29, 4, -2, C.highlights, p, mix(p, C.shadows, .65)),
      right: lin(14, -29, -5, 0, mix(p, C.highlights, .55), p, C.shadows),
      front: grad(radial, C.highlights, mix(p, C.highlights, .25), p, mix(p, C.shadows, .5)),
      edge: mix(p, C.shadows, .7)
    };
  }).sort((q, r) => q.y - r.y);

  const w = C.wrapper, rb = C.ribbon;
  const sheet = P("M100 180L18 74L34 62L44 46L66 52L86 34L108 44L132 32L146 52L170 48L172 64L184 70Z");
  const flapL = P("M12 68C28 76 34 96 50 111C70 132 96 148 122 169L100 186L86 180C68 146 30 108 12 68Z");
  const flapR = P("M188 64C172 74 168 96 152 112C132 134 104 152 78 170L100 186L114 180C134 146 172 108 188 64Z");
  const rimL = P("M14 70C28 76 34 96 50 111C70 132 96 148 120 168"), rimR = P("M186 66C172 74 168 96 152 112C132 134 104 152 80 169");
  const folds = P("M28 90Q60 140 90 174M172 88Q142 140 112 174M44 116L82 160M158 118L124 160");
  const bulb = P("M87 182C74 194 60 214 70 224Q100 238 130 224C140 214 126 194 113 182Z");
  const pleats = P("M94 188Q84 205 82 225M100 188V230M106 188Q116 205 119 224");
  const bulbFill = grad(m.createRadialGradient(92, 204, 2, 100, 208, 36), light(w, .35), w, dark(w, .5));
  const sheetFill = lin(100, 34, 100, 170, dark(w, .12), dark(w, .42), dark(w, .7));
  const fillL = lin(12, 68, 100, 190, light(w, .2), w, dark(w, .4));
  const fillR = lin(188, 64, 80, 180, light(w, .08), dark(w, .14), dark(w, .48));
  const silk = lin(62, 164, 136, 226, light(rb, .4), rb, dark(rb, .28));
  const tails = P("M96 182C90 198 74 208 62 226L73 223L76 234C84 216 96 204 104 186ZM103 182C108 200 124 210 138 224L127 224L125 234C116 216 104 204 97 186Z");
  const loops = P("M98 180C84 162 56 164 61 178C64 192 84 190 98 184ZM102 180C116 162 144 162 139 177C136 192 116 190 102 184Z");
  const holes = P("M91 179Q70 167 69 176Q72 185 91 181ZM109 179Q130 166 131 175Q128 185 109 181Z");
  const knot = P("M92 176Q100 172 108 176Q111 182 107 188Q100 191 93 188Q89 182 92 176Z");
  const leaves = [[46, 88], [68, 108], [112, 104], [136, 110], [156, 86], [86, 62], [126, 54]]
    .map(([x, y], i) => ({ x, y, side: x < 100 ? -1 : 1, fill: lin(100, 180, x, y, dark(C.leaves, .45), C.leaves, i % 2 ? C.stems : light(C.stems, .2)) }));
  const sprigs = Array.from({ length: 40 }, () => ({ x: 46 + rnd() * 108, y: 36 + rnd() * 80, phase: rnd() * 6 }));
  const petals = Array.from({ length: Math.max(0, S.particleDensity) }, (_, i) => ({
    x: i % 2 ? rnd() * 55 : 145 + rnd() * 55, y: rnd() * 236, v: .5 + rnd(), phase: rnd() * 6.28,
    color: [C.petals, C.dustyRose, C.ribbon][i % 3], size: i % 4 ? 2.4 : 4
  }));

  function scene(t) {
    const T = t * S.animationSpeed, sway = calm ? 0 : S.swayAmount;
    const age = S.bloomAnimation && !calm ? t : 99;
    m.clearRect(0, 0, 200, 236);
    fill(sheet, sheetFill, light(w, .1), 2);

    for (const l of leaves) {
      const x = l.x + Math.sin(T * 1.1 + l.y) * 2.2 * sway, mx = (100 + x) / 2 + l.side * 9, my = (176 + l.y) / 2;
      m.beginPath(); m.moveTo(100, 178);
      m.quadraticCurveTo(mx + l.side * 11, my, x, l.y);
      m.quadraticCurveTo(mx - l.side * 9, my + 5, 100, 178);
      m.fillStyle = l.fill; m.fill();
      m.beginPath(); m.moveTo(100, 178); m.quadraticCurveTo(mx, my, x, l.y);
      m.strokeStyle = light(C.leaves, .25); m.lineWidth = 1; m.stroke();
    }
    for (const f of flowers) {   // stems follow their flower heads
      f.dx = Math.sin(T * 1.3 + f.phase) * 2.4 * sway;
      f.dy = Math.cos(T * .9 + f.phase) * 1.1 * sway;
      m.beginPath(); m.moveTo(100 + (f.x - 100) * .07, 180);
      m.quadraticCurveTo(100 + (f.x - 100) * .22, 138, f.x + f.dx, f.y + f.dy + 14 * f.s);
      m.strokeStyle = dark(C.stems, .2); m.lineWidth = 3.6; m.stroke();
      m.strokeStyle = light(C.stems, .15); m.lineWidth = 1.1; m.stroke();
    }
    const sprig = from => {
      for (let i = from; i < sprigs.length; i += 2) {
        const q = sprigs[i];
        m.fillStyle = i % 3 ? "#c9d29a" : "#f1e8c8";
        m.fillRect(q.x + Math.sin(T + q.phase) * 1.5 * sway, q.y, 2.8, 2.8);
      }
    };
    sprig(0);
    flowers.forEach((f, i) => {
      const bloom = ease((age - 1.4 - i * .09) / 1.6);
      const open = -.16 + .23 * bloom + Math.sin(T * 1.6 + f.phase) * .035 * sway;
      const s = f.s * (.62 + .38 * bloom);
      m.save();
      m.translate(f.x + f.dx, f.y + f.dy + 15 * f.s);
      m.rotate(f.tilt + Math.sin(T * 1.2 + f.phase) * .07 * sway);
      m.scale(s, s);
      fill(back, f.back);
      m.save(); m.rotate(-open); fill(left, f.left, f.edge); m.restore();
      m.save(); m.rotate(open); fill(right, f.right, f.edge); m.restore();
      fill(front, f.front, f.edge);
      line(rim, C.highlights, 1.5); line(vein, f.edge, .8);
      m.restore();
    });
    sprig(1);

    fill(flapL, fillL, dark(w, .5)); line(rimL, light(w, .45), 2.6);
    fill(flapR, fillR, dark(w, .5)); line(rimR, light(w, .35), 2.6);
    line(folds, dark(w, .25), 1.2);
    fill(bulb, bulbFill, dark(w, .5)); line(pleats, dark(w, .3), 1.5);
    fill(tails, silk, dark(rb, .4)); fill(loops, silk, dark(rb, .4));
    fill(holes, dark(rb, .45)); fill(knot, silk, dark(rb, .45), 1.6);

    for (const p of petals) {
      m.fillStyle = p.color;
      m.fillRect(p.x + Math.sin(T * p.v + p.phase) * 7, ((p.y - T * p.v * 7) % 236 + 236) % 236, p.size, p.size * .75);
    }
  }

  let cell = 0, cols = 0, rows = 0, noise, width = 0;

  // one character "tile" per glyph + color, drawn once and reused
  function tile(set, n, r, g, b) {
    const key = (set * 7 + n) << 12 | r << 8 | g << 4 | b;
    let slot = slots.get(key);
    if (slot === undefined) {
      if (slots.size === 4096) slots.clear();
      slots.set(key, slot = slots.size);
      const x = slot % 64 * cell, y = (slot >> 6) * cell, R = r * 17, G = g * 17, B = b * 17;
      const k = R * .3 + G * .6 + B * .1 < 75 ? 1.9 : .56;
      a.clearRect(x, y, cell, cell);
      a.fillStyle = `rgba(${R},${G},${B},.9)`; a.fillRect(x, y, cell, cell);
      a.fillStyle = `rgb(${Math.min(255, R * k) | 0},${Math.min(255, G * k) | 0},${Math.min(255, B * k) | 0})`;
      a.fillText(RAMPS[set][n], x + cell / 2, y + cell / 2);
    }
    return slot;
  }

  function draw(t) {
    scene(t);
    const d = m.getImageData(0, 0, cols, rows).data, row = cols * 4;
    const reveal = S.bloomAnimation && !calm ? t / 2.4 : 2;
    out.clearRect(0, 0, canvas.width, canvas.height);
    for (let y = 0, i = 0; y < rows; y++) for (let x = 0; x < cols; x++, i += 4) {
      if (d[i + 3] < 120) continue;
      const h = noise[i >> 2];
      if (reveal < 1 && h * .3 + (1 - y / rows) * .7 > reveal) continue;
      let k = 1.12 - .24 * x / cols;                               // light from the left
      if (!(d[i - 1] > 120 && d[i + 7] > 120 && d[i + row + 3] > 120)) k *= .74;  // silhouette shadow
      const r = Math.min(255, d[i] * k), g = Math.min(255, d[i + 1] * k), b = Math.min(255, d[i + 2] * k);
      const set = g > r ? 1 : b > g * .95 ? 0 : 2;
      const n = Math.max(0, Math.min(6, Math.floor((r * .3 + g * .6 + b * .1) / 255 * 7 + h * 2 - 1)));
      const slot = tile(set, n, r >> 4, g >> 4, b >> 4);
      out.drawImage(atlas, slot % 64 * cell, (slot >> 6) * cell, cell, cell, x * cell, y * cell, cell, cell);
    }
  }

  let time = 0, last = 0, seen = true, gap = 1000 / (weak ? 24 : 30);

  function resize() {
    if (!host.clientWidth) return;                                 // home screen is hidden
    const next = Math.min(host.clientWidth, 430 * S.bouquetSize, Math.max(260, innerHeight * .52) * S.bouquetSize);
    const dpr = Math.min(devicePixelRatio || 1, 2);
    if (Math.abs(next - width) < 2) return;
    width = next;
    cell = Math.max(4, Math.round(width * dpr / (weak ? Math.min(96, S.detail) : S.detail)));
    cols = Math.floor(width * dpr / cell); rows = Math.round(cols * 1.18);
    model.width = cols; model.height = rows;
    m.setTransform(cols / 200, 0, 0, rows / 236, 0, 0);
    canvas.width = cols * cell; canvas.height = rows * cell;
    canvas.style.width = cols * cell / dpr + "px";
    canvas.style.height = rows * cell / dpr + "px";
    atlas.width = atlas.height = 64 * cell;
    a.font = `bold ${cell * 1.15}px "Courier New",monospace`;
    a.textAlign = "center"; a.textBaseline = "middle";
    slots.clear();
    noise = Float32Array.from({ length: cols * rows }, rnd);
    draw(calm ? 99 : time);
  }

  new ResizeObserver(resize).observe(host);
  addEventListener("resize", resize);
  new IntersectionObserver(e => seen = e[e.length - 1].isIntersecting).observe(host);
  resize();
  if (calm) return;
  requestAnimationFrame(function frame(now) {
    requestAnimationFrame(frame);
    if (!seen || !cols || now - last < gap - 3) return;
    time += Math.min(.1, (now - last) / 1000);
    last = now;
    const start = performance.now();
    draw(time);
    if (performance.now() - start > 24) gap = 1000 / 18;          // ease off on slow devices
  });
})();

// Typewriter (tap the text to skip)
let timer;
function type(el, text, animate) {
  clearInterval(timer);
  el.onclick = () => { clearInterval(timer); el.textContent = text; };
  if (!animate || calm) return void (el.textContent = text);
  const chars = Array.from(text);
  let n = 0;
  el.textContent = "";
  timer = setInterval(() => {
    if (n >= chars.length) return clearInterval(timer);
    el.textContent += chars[n++];
  }, 10);
}

// Removes the code indentation but keeps your line breaks
function dedent(text) {
  const lines = text.replace(/^\s*\n|\n\s*$/g, "").split("\n");
  const min = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length));
  return lines.map(l => l.slice(min)).join("\n");
}

$("open").textContent = site.button;
$("listTitle").textContent = site.listTitle;
$("greeting").textContent = site.greeting;
letters.forEach((l, i) => {
  const a = document.createElement("a");
  a.className = "envelope";
  a.href = "#letter-" + (i + 1);
  const b = document.createElement("b");
  b.textContent = l.title;
  a.append(b, l.date);
  $("list").append(a);
});
if (!letters.length) $("list").textContent = "Add a letter in script.js.";

// Navigation (the phone's back button works too)
function show() {
  const hash = location.hash.slice(1);
  const letter = letters[Number(hash.replace("letter-", "")) - 1];
  const id = hash.startsWith("letter-") && letter ? "reader" : hash.startsWith("letter") ? "letters" : "home";
  ["home", "letters", "reader"].forEach(s => $(s).hidden = s !== id);
  clearInterval(timer);
  if (id === "home") type($("subtitle"), site.subtitle, true);
  if (id === "reader") {
    $("title").textContent = letter.title;
    $("date").textContent = letter.date;
    type($("body"), dedent(letter.content), letter.typewriter);
  }
  scrollTo(0, 0);
}
let swap;
addEventListener("hashchange", () => {
  const main = document.querySelector("main");
  main.classList.add("out");
  clearTimeout(swap);
  swap = setTimeout(() => { show(); main.classList.remove("out"); }, calm ? 0 : 250);
});
show();

// Stars and floating hearts
for (let i = 0; i < 22; i++) {
  const s = document.createElement("span");
  s.className = "star";
  s.textContent = i % 3 ? "✦" : "☆";
  s.style.cssText = `left:${Math.random() * 94}%;top:${Math.random() * 90}%;animation-delay:-${Math.random() * 3}s`;
  $("sky").append(s);
}
document.addEventListener("click", e => {
  if (!e.target.closest(".star,.heart,#tulips")) return;
  const box = e.target.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const h = document.createElement("span");
    h.className = "pop";
    h.textContent = "♥";
    h.style.cssText = `left:${e.clientX || box.x}px;top:${e.clientY || box.y}px;--x:${Math.random() * 120 - 60}px`;
    document.body.append(h);
    setTimeout(() => h.remove(), 1200);
  }
});

// Music player
const audio = $("audio");
let index = 0, waiting = true, auto = false, fails = 0;
const time = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

function load(i) {
  index = (i + playlist.length) % playlist.length;
  const song = playlist[index];
  $("song").textContent = song.title;
  $("artist").textContent = song.artist;
  $("cover").hidden = !song.cover;
  if (song.cover) $("cover").src = song.cover;
  audio.src = song.audio;
  $("seek").value = 0;
  $("now").textContent = $("total").textContent = "0:00";
}
function play() {
  audio.play().then(() => { waiting = false; $("tap").hidden = true; })
    .catch(e => { $("tap").hidden = e.name !== "NotAllowedError"; });
}
function skip(step) { waiting = false; $("tap").hidden = true; load(index + step); play(); }
function state() {
  const on = !audio.paused;
  $("player").classList.toggle("playing", on);
  $("play").textContent = on ? "⏸\uFE0E" : "▶\uFE0E";
  $("play").setAttribute("aria-label", on ? "pause" : "play");
}

if (!playlist.length) {
  $("song").textContent = "No songs yet";
  $("artist").textContent = "Add one in script.js";
  document.querySelectorAll("#player button, #player input").forEach(el => el.disabled = true);
} else {
  $("cover").onerror = () => $("cover").hidden = true; // shows the CSS record instead
  $("play").onclick = () => { if (audio.paused) play(); else { waiting = false; audio.pause(); } };
  $("tap").onclick = play;
  $("prev").onclick = () => skip(-1);
  $("next").onclick = () => skip(1);
  $("mute").onclick = () => { audio.muted = !audio.muted; $("mute").textContent = audio.muted ? "unmute" : "mute"; };
  $("volume").oninput = e => audio.volume = e.target.value;
  audio.volume = .7;
  if (Math.abs(audio.volume - .7) > .01) $("volume").hidden = true; // iPhone uses its side buttons
  $("seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
  audio.onplay = audio.onpause = state;
  audio.onloadedmetadata = () => $("total").textContent = time(audio.duration);
  audio.ontimeupdate = () => {
    $("now").textContent = time(audio.currentTime);
    $("seek").value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
  };
  audio.onplaying = () => { auto = false; fails = 0; };
  audio.onended = () => { auto = true; load(index + 1); play(); };
  audio.onerror = () => {
    $("artist").textContent = "Can't load " + playlist[index].audio;
    state();
    if (auto && ++fails < playlist.length) { load(index + 1); play(); }
  };
  // If autoplay is blocked, the first tap or key press starts the music
  const first = e => { if (waiting && !e.target.closest("#player")) play(); };
  ["click", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, first));
  load(0);
  play();
}
=======
/* ========= CUSTOMIZE EVERYTHING HERE ========= */
const site = {
  greeting: "for you, my honey",
  subtitle: "i grew your favorite—tulips. like my love, they never wilt.",
  button: "open your letters",
  listTitle: "pick a letter"
};

// Add a letter by copying a { ... }, block. Write between the backticks ` `.
const letters = [
  { title: "Merry Christmas but I called", date: "december 25, 2026", typewriter: true, content: `
    (Tap or click on this letter to skip animation :> )

  Before you read this, I have one small request, hun. Please don't show this letter to your friends or share it with anyone else. This is something personal and special that I wrote for you, and I hope you can keep it between us. I put a lot of thought and feelings into every word, so it would mean a lot to me if you kept it that way. Thank you for understanding.
  Hello, hun and Merry Christmas!


I hope you're doing well. I hope life has been kinder to you lately, that you're taking care of yourself, and that you're still finding reasons to smile even on the days when things get difficult. I hope you're making progress with your dreams, enjoying the little things, and becoming the person you've always wanted to be. You deserve to experience all the beautiful things life has to offer, and I genuinely hope you get to experience them.

It's strange how life can change so much in such a short amount of time. There was a time when telling you about my day was something I never had to think twice about. I would see something interesting, hear a song, or experience something funny, and immediately imagine how I would tell you about it. Sometimes, I still find myself wondering what you would say about certain things or what your reaction would be. Some habits become so natural that even when everything changes, a part of you still remembers them.

Three years is a long time to share your life with someone. We built routines, created memories, made plans, and imagined a future that we genuinely believed we would experience together. I still remember our first meetup, the places we visited, our favorite drinks, the conversations that lasted for hours, and all those little moments that probably seemed ordinary to everyone else. To me, they meant so much because I got to experience them with you.

I still think about the dreams we used to talk about. You wanted to live somewhere beside the beach, while I wanted to experience life in Iceland. We had our own ideas of what our future would look like, and I remember how easily we could spend time talking about a life that hadn't even happened yet. It's funny how we could imagine so much together, from the places we'd live to the simplest things we'd do every day. I wonder what those conversations would look like now, knowing everything we've been through.

I also hope you still remember the songs I played and sang for you. I put so much of myself into those moments, hoping that the music would express the things I sometimes struggled to say. I hope you never thought those efforts were meaningless. Every song, every little gift, every flower, and every meal I prepared came from a genuine desire to make you happy. I wasn't always good at expressing myself, but I tried to show you how much you meant to me through the things I knew how to do.

I know we weren't perfect. We had our arguments, misunderstandings, differences, and moments when we didn't know how to understand each other. There were times when I hurt you, and times when I was hurt, too. I wish I had handled certain situations better, listened more carefully, and learned how to express my feelings without allowing my emotions to take over. I also wish we had found a better way to understand each other's struggles instead of letting them become reasons to hurt one another. I have a lot to reflect on, and I know there are lessons from our relationship that I will carry with me for a long time.

Despite everything, I don't want to remember us only through the painful things that happened. I want to remember the laughter, the affection, the late-night conversations, the music, the little adventures, and the dreams we once shared. I want to remember that there was a time when we made each other happy, when even the simplest moments felt special, and when we genuinely believed we would have more years ahead of us.

You taught me so much about life, hun. You taught me to appreciate the little things, to be kinder, to understand different perspectives, and to cherish the people who matter most. You also made me discover parts of myself I never really knew existed. I used to think romance movies were silly, and now here I am, writing letters and finding meaning in songs I probably wouldn't have listened to before. It's funny how one person can change the way you see so many things.

I know I've said before that I wanted to spend my life with you. I meant it. I was ready to experience the ordinary days, the difficult seasons, the unexpected adventures, and everything else that came with building a life together. I know that life doesn't always follow the plans we make, and sometimes even people who love each other deeply find themselves going in different directions. Still, I hope that what we shared won't become something we only remember with sadness.

I don't know what the future holds for either of us. Maybe life has different plans, maybe we're meant to continue growing separately, or maybe there are still things neither of us has completely understood about what happened between us. I sometimes wonder whether two people who once knew each other so well can meet again someday, not necessarily as the same people they used to be, but as people who have grown, learned, and understood themselves a little better. I wonder what it would be like to have a conversation without carrying all the hurt from the past, to see how much we've changed, and to discover whether there's still something worth understanding between us. I'm not expecting anything from you, and I don't want you to feel that you owe me an answer. It's simply something that crosses my mind from time to time.

For now, I hope you're happy. I hope you're surrounded by people who appreciate you, that you never give up on your dreams, and that you always find the strength to face whatever comes your way. Please take care of yourself, be kind to yourself, and never forget that your life has so much more waiting for you.

As for me, I'm learning to move forward, too. I'm learning to build new routines, enjoy things on my own, and make memories outside the life I once knew with you. It hasn't always been easy, but I know I have to keep growing. I want to become a better person, not just because of what happened between us, but because there are still so many things I want to accomplish in life.

I don't regret having met you, hun. Even though things didn't turn out the way we once hoped, I'm grateful that our paths crossed and that I got to experience those three years with you. I hope that when you look back on that part of your life, you remember that there was genuine happiness in it, too.

Thank you for being part of my life, for the memories, the lessons, the laughter, and the love. I hope the future is kind to you, wherever it takes you.

Take care always, hun.

With all the love and gratitude I still carry,

Goodbye for now..
  ` },

];

// Add songs here. File names are case-sensitive once online.
const playlist = [
  { title: "Nothing", artist: "Steve Lacy", cover: "images/album-covers/steve.png", audio: "music/nothing.mp3" },
  { title: "Who Knows", artist: "Daniel Caesar", cover: "images/album-covers/daniel.png", audio: "music/Who Knows.mp3" }
];
/* ========= END OF CUSTOMIZING ========= */

const $ = id => document.getElementById(id);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;

// ASCII tulips: the first 5 lines are the flower, the rest is stem
const tall = String.raw`   _  _  _   
  ( \/ \/ )  
  |   '   |  
  \       /  
   '.___.'   
      |      
 __   |   __ 
 \ \  |  / / 
  \ \ | / /  
   \_\|/_/   
      |      `;
const short = String.raw`             
             
    /\/\/\   
   |      |  
    \____/   
      |      
      |  __  
      | / /  
  __  |/ /   
  \ \ | /    
   \_\|      `;
[short, tall, short, tall, short].forEach((art, t) => {
  const pre = document.createElement("pre");
  pre.style.animationDelay = -t * 1.3 + "s";
  const lines = art.split("\n");
  lines.forEach((line, i) => {
    const s = document.createElement("span");
    s.textContent = line + "\n";
    s.className = i < 5 ? "head" : "stem";
    s.style.animationDelay = (lines.length - i) * .14 + t * .1 + "s";
    pre.append(s);
  });
  $("tulips").append(pre);
});

// Typewriter (tap the text to skip)
let timer;
function type(el, text, animate) {
  clearInterval(timer);
  el.onclick = () => { clearInterval(timer); el.textContent = text; };
  if (!animate || calm) return void (el.textContent = text);
  const chars = Array.from(text);
  let n = 0;
  el.textContent = "";
  timer = setInterval(() => {
    if (n >= chars.length) return clearInterval(timer);
    el.textContent += chars[n++];
  }, 10);
}

// Removes the code indentation but keeps your line breaks
function dedent(text) {
  const lines = text.replace(/^\s*\n|\n\s*$/g, "").split("\n");
  const min = Math.min(...lines.filter(l => l.trim()).map(l => l.match(/^\s*/)[0].length));
  return lines.map(l => l.slice(min)).join("\n");
}

$("open").textContent = site.button;
$("listTitle").textContent = site.listTitle;
$("greeting").textContent = site.greeting;
letters.forEach((l, i) => {
  const a = document.createElement("a");
  a.className = "envelope";
  a.href = "#letter-" + (i + 1);
  const b = document.createElement("b");
  b.textContent = l.title;
  a.append(b, l.date);
  $("list").append(a);
});
if (!letters.length) $("list").textContent = "Add a letter in script.js.";

// Navigation (the phone's back button works too)
function show() {
  const hash = location.hash.slice(1);
  const letter = letters[Number(hash.replace("letter-", "")) - 1];
  const id = hash.startsWith("letter-") && letter ? "reader" : hash.startsWith("letter") ? "letters" : "home";
  ["home", "letters", "reader"].forEach(s => $(s).hidden = s !== id);
  clearInterval(timer);
  if (id === "home") type($("subtitle"), site.subtitle, true);
  if (id === "reader") {
    $("title").textContent = letter.title;
    $("date").textContent = letter.date;
    type($("body"), dedent(letter.content), letter.typewriter);
  }
  scrollTo(0, 0);
}
let swap;
addEventListener("hashchange", () => {
  const main = document.querySelector("main");
  main.classList.add("out");
  clearTimeout(swap);
  swap = setTimeout(() => { show(); main.classList.remove("out"); }, calm ? 0 : 250);
});
show();

// Stars and floating hearts
for (let i = 0; i < 22; i++) {
  const s = document.createElement("span");
  s.className = "star";
  s.textContent = i % 3 ? "✦" : "☆";
  s.style.cssText = `left:${Math.random() * 94}%;top:${Math.random() * 90}%;animation-delay:-${Math.random() * 3}s`;
  $("sky").append(s);
}
document.addEventListener("click", e => {
  if (!e.target.closest(".star,.heart,#tulips")) return;
  const box = e.target.getBoundingClientRect();
  for (let i = 0; i < 6; i++) {
    const h = document.createElement("span");
    h.className = "pop";
    h.textContent = "♥";
    h.style.cssText = `left:${e.clientX || box.x}px;top:${e.clientY || box.y}px;--x:${Math.random() * 120 - 60}px`;
    document.body.append(h);
    setTimeout(() => h.remove(), 1200);
  }
});

// Music player
const audio = $("audio");
let index = 0, waiting = true, auto = false, fails = 0;
const time = s => isFinite(s) ? Math.floor(s / 60) + ":" + String(Math.floor(s % 60)).padStart(2, "0") : "0:00";

function load(i) {
  index = (i + playlist.length) % playlist.length;
  const song = playlist[index];
  $("song").textContent = song.title;
  $("artist").textContent = song.artist;
  $("cover").hidden = !song.cover;
  if (song.cover) $("cover").src = song.cover;
  audio.src = song.audio;
  $("seek").value = 0;
  $("now").textContent = $("total").textContent = "0:00";
}
function play() {
  audio.play().then(() => { waiting = false; $("tap").hidden = true; })
    .catch(e => { $("tap").hidden = e.name !== "NotAllowedError"; });
}
function skip(step) { waiting = false; $("tap").hidden = true; load(index + step); play(); }
function state() {
  const on = !audio.paused;
  $("player").classList.toggle("playing", on);
  $("play").textContent = on ? "⏸\uFE0E" : "▶\uFE0E";
  $("play").setAttribute("aria-label", on ? "pause" : "play");
}

if (!playlist.length) {
  $("song").textContent = "No songs yet";
  $("artist").textContent = "Add one in script.js";
  document.querySelectorAll("#player button, #player input").forEach(el => el.disabled = true);
} else {
  $("cover").onerror = () => $("cover").hidden = true; // shows the CSS record instead
  $("play").onclick = () => { if (audio.paused) play(); else { waiting = false; audio.pause(); } };
  $("tap").onclick = play;
  $("prev").onclick = () => skip(-1);
  $("next").onclick = () => skip(1);
  $("mute").onclick = () => { audio.muted = !audio.muted; $("mute").textContent = audio.muted ? "unmute" : "mute"; };
  $("volume").oninput = e => audio.volume = e.target.value;
  audio.volume = .7;
  if (Math.abs(audio.volume - .7) > .01) $("volume").hidden = true; // iPhone uses its side buttons
  $("seek").oninput = e => { if (audio.duration) audio.currentTime = e.target.value / 100 * audio.duration; };
  audio.onplay = audio.onpause = state;
  audio.onloadedmetadata = () => $("total").textContent = time(audio.duration);
  audio.ontimeupdate = () => {
    $("now").textContent = time(audio.currentTime);
    $("seek").value = audio.duration ? audio.currentTime / audio.duration * 100 : 0;
  };
  audio.onplaying = () => { auto = false; fails = 0; };
  audio.onended = () => { auto = true; load(index + 1); play(); };
  audio.onerror = () => {
    $("artist").textContent = "Can't load " + playlist[index].audio;
    state();
    if (auto && ++fails < playlist.length) { load(index + 1); play(); }
  };
  // If autoplay is blocked, the first tap or key press starts the music
  const first = e => { if (waiting && !e.target.closest("#player")) play(); };
  ["click", "touchend", "keydown"].forEach(ev => document.addEventListener(ev, first));
  load(0);
  play();
}
>>>>>>> 41b9047914e1d76ea0167ddab71e8f36aa854dc4
