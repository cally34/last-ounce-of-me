/* ========= CUSTOMIZE EVERYTHING HERE ========= */
const site = {
  greeting: "for you, my love",
  subtitle: "i grew these for you. they never wilt.",
  button: "open your letters",
  listTitle: "pick a letter"
};

// Add a letter by copying a { ... }, block. Write between the backticks ` `.
const letters = [
  { title: "letter 1", date: "december 21, 2026", typewriter: true, content: `
    my love,

    write your custom message here.

    i love you, always.
  ` },
  { title: "letter 2", date: "another special day", content: `
    write another custom message here.
  ` },
  { title: "letter 3", date: "when you miss me", content: `
    and another one here.
  ` }
];

// Add songs here. File names are case-sensitive once online.
const playlist = [
  { title: "Nothing", artist: "Steve Lacy", cover: "images/album-covers/steve.png", audio: "music/nothing.mp3" },
  { title: "Another Song", artist: "Another Artist", cover: "images/album-covers/cover2.jpg", audio: "music/song2.mp3" }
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
  }, 35);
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
