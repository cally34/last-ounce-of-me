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
