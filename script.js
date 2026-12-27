const tracks = [
  // SIDE A (First 13 songs, ending on Kendrick Lamar - LOVE.)
  { title: "316AM", artist: "Jhené Aiko", side: "SIDE A", src: "music/Jhené Aiko - 316AM.mp3" },
  { title: "Body", artist: "070 Shake & Christine and the Queens", side: "SIDE A", src: "music/070 Shake & Christine and the Queens - Body.mp3" },
  { title: "Beware (feat. Lil Wayne & Jhené Aiko)", artist: "Big Sean", side: "SIDE A", src: "music/Big Sean - Beware (feat. Lil Wayne & Jhené Aiko).mp3" },
  { title: "my strange addiction", artist: "Billie Eilish", side: "SIDE A", src: "music/Billie Eilish - my strange addiction.mp3" },
  { title: "Bad [Remix] (feat. Rihanna)", artist: "Wale", side: "SIDE A", src: "music/Wale - Bad [Remix] (feat. Rihanna).mp3" },
  { title: "Woo", artist: "Rihanna", side: "SIDE A", src: "music/Rihanna - Woo.mp3" },
  { title: "Blue Jeans", artist: "Lana Del Rey", side: "SIDE A", src: "music/Lana Del Rey - Blue Jeans.mp3" },
  { title: "Best Side", artist: "SAINT KID", side: "SIDE A", src: "music/SAINT KID - Best Side.mp3" },
  { title: "Rodeo (Remix)", artist: "Lah Pat & Flo Milli", side: "SIDE A", src: "music/Lah Pat & Flo Milli - Rodeo (Remix).mp3" },
  { title: "Gangsta", artist: "Kehlani", side: "SIDE A", src: "music/Kehlani - Gangsta.mp3" },
  { title: "PRINCESS CUT", artist: "Offset & Chlöe", side: "SIDE A", src: "music/Offset & Chlöe - PRINCESS CUT.mp3" },
  { title: "D33P3R", artist: "Mike WiLL Made-It, Teezo Touchdown & Ludacris", side: "SIDE A", src: "music/Mike WiLL Made-It, Teezo Touchdown & Ludacris - D33P3R.mp3" },
  { title: "LOVE. (feat. Zacari)", artist: "Kendrick Lamar", side: "SIDE A", src: "music/Kendrick Lamar - LOVE. (feat. Zacari).mp3" },

  // SIDE B (Last 13 songs)
  { title: "like i do", artist: "Ariana Grande", side: "SIDE B", src: "music/Ariana Grande - like i do.mp3" },
  { title: "Options (feat. JID)", artist: "Doja Cat", side: "SIDE B", src: "music/Doja Cat - Options (feat. JID).mp3" },
  { title: "James Joint", artist: "Rihanna", side: "SIDE B", src: "music/Rihanna - James Joint.mp3" },
  { title: "Love Galore (feat. Travis Scott)", artist: "SZA", side: "SIDE B", src: "music/SZA - Love Galore (Official Video) ft. Travis Scott.mp3" },
  { title: "Collide (Solo Version)", artist: "Justine Skye", side: "SIDE B", src: "music/Justine Skye - Collide (Solo Version).mp3" },
  { title: "Surprise", artist: "Chlöe", side: "SIDE B", src: "music/Chlöe - Surprise.mp3" },
  { title: "Fashion Killa", artist: "A$AP Rocky", side: "SIDE B", src: "music/A$AP Rocky - Fashion Killa.mp3" },
  { title: "LOYALTY. (feat. Rihanna)", artist: "Kendrick Lamar", side: "SIDE B", src: "music/Kendrick Lamar - LOYALTY. (feat. Rihanna).mp3" },
  { title: "Animals", artist: "Maroon 5", side: "SIDE B", src: "music/Maroon 5 - Animals.mp3" },
  { title: "Pretty When You Cry", artist: "Lana Del Rey", side: "SIDE B", src: "music/Lana Del Rey - Pretty When You Cry.mp3" },
  { title: "This I Love", artist: "Guns N' Roses", side: "SIDE B", src: "music/Guns N' Roses - This I Love.mp3" },
  { title: "Hollow", artist: "Victor Ray", side: "SIDE B", src: "music/Victor Ray - Hollow.mp3" },
  { title: "HEAL YOUR HEART (INTERLUDE)", artist: "Brent Faiyaz", side: "SIDE B", src: "music/Brent Faiyaz - HEAL YOUR HEART (INTERLUDE).mp3" }
];

let currentTrack = 0;
let isPlaying = false;
let isInserted = false;

const audio = document.getElementById("audio-player");
const cassette = document.getElementById("cassette");
const walkmanDoor = document.getElementById("walkman-door");
const slotGuide = document.getElementById("slot-guide");
const powerLed = document.getElementById("power-led");
const promptHint = document.getElementById("prompt-hint");

const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const flipBtn = document.getElementById("flip-btn");
const ejectBtn = document.getElementById("eject-btn");

const titleEl = document.getElementById("track-title");
const artistEl = document.getElementById("track-artist");
const sideEl = document.getElementById("side-label");
const reels = document.querySelectorAll(".reel");
const progressBar = document.getElementById("progress-bar");
const currentTimeEl = document.getElementById("current-time");
const totalTimeEl = document.getElementById("total-time");
const volumeSlider = document.getElementById("volume-slider");
const tracklistEl = document.getElementById("tracklist");

function insertCassette(autoPlayAfter = false) {
  if (isInserted) {
    if (autoPlayAfter) playAudio();
    return;
  }
  isInserted = true;
  cassette.classList.remove("tilted");
  cassette.classList.add("inserted");
  walkmanDoor.classList.add("closed");
  slotGuide.style.opacity = "0";
  powerLed.classList.add("on");
  promptHint.textContent = "🎧 Tape loaded! Ready to play";
  ejectBtn.textContent = "⏏ Eject";

  playBtn.disabled = false;
  prevBtn.disabled = false;
  nextBtn.disabled = false;
  flipBtn.disabled = false;
  progressBar.disabled = false;

  if (autoPlayAfter) {
    setTimeout(() => playAudio(), 450);
  }
}

function ejectCassette() {
  if (!isInserted) {
    insertCassette(false);
    return;
  }
  pauseAudio();
  isInserted = false;
  cassette.classList.remove("inserted");
  cassette.classList.add("tilted");
  walkmanDoor.classList.remove("closed");
  slotGuide.style.opacity = "1";
  powerLed.classList.remove("on");
  promptHint.textContent = "✨ Click the cassette to insert it into the player";
  ejectBtn.textContent = "⏏ Insert";

  playBtn.disabled = true;
  prevBtn.disabled = true;
  nextBtn.disabled = true;
  flipBtn.disabled = true;
  progressBar.disabled = true;
}

cassette.addEventListener("click", () => {
  if (!isInserted) insertCassette(false);
});

ejectBtn.addEventListener("click", ejectCassette);

function formatTime(seconds) {
  if (isNaN(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs < 10 ? "0" : ""}${secs}`;
}

function buildTracklist() {
  tracklistEl.innerHTML = "";
  let lastSide = "";

  tracks.forEach((track, index) => {
    if (track.side !== lastSide) {
      const divider = document.createElement("li");
      divider.className = "side-divider";
      divider.textContent = track.side;
      tracklistEl.appendChild(divider);
      lastSide = track.side;
    }

    const li = document.createElement("li");
    li.className = "track-item";
    li.dataset.index = index;
    li.innerHTML = `
      <span class="track-item-title">${index + 1}. ${track.title}</span>
      <span class="track-item-artist">${track.artist}</span>
    `;
    li.addEventListener("click", () => {
      currentTrack = index;
      loadTrack(currentTrack);
      insertCassette(true);
    });
    tracklistEl.appendChild(li);
  });
}

function updateActiveTrackItem() {
  document.querySelectorAll(".track-item").forEach((item) => {
    const idx = Number(item.dataset.index);
    item.classList.toggle("active", idx === currentTrack);
    if (idx === currentTrack) {
      item.scrollIntoView({ block: "nearest", behavior: "smooth" });
    }
  });
}

function loadTrack(index) {
  const track = tracks[index];
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  sideEl.textContent = track.side;
  audio.src = track.src;
  progressBar.value = 0;
  currentTimeEl.textContent = "0:00";
  updateActiveTrackItem();
}

function playAudio() {
  if (!isInserted) return;
  audio.play();
  isPlaying = true;
  playBtn.textContent = "⏸ Pause";
  reels.forEach((reel) => reel.classList.add("spinning"));
}

function pauseAudio() {
  audio.pause();
  isPlaying = false;
  playBtn.textContent = "▶ Play";
  reels.forEach((reel) => reel.classList.remove("spinning"));
}

function togglePlay() {
  if (!isInserted) return;
  if (isPlaying) {
    pauseAudio();
  } else {
    playAudio();
  }
}

playBtn.addEventListener("click", togglePlay);

nextBtn.addEventListener("click", () => {
  if (!isInserted) return;
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  if (isPlaying) playAudio();
});

prevBtn.addEventListener("click", () => {
  if (!isInserted) return;
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  if (isPlaying) playAudio();
});

flipBtn.addEventListener("click", () => {
  if (!isInserted) return;
  const targetSide = tracks[currentTrack].side === "SIDE A" ? "SIDE B" : "SIDE A";
  const sideIndex = tracks.findIndex((t) => t.side === targetSide);
  if (sideIndex !== -1) {
    currentTrack = sideIndex;
    loadTrack(currentTrack);
    if (isPlaying) playAudio();
  }
});

audio.addEventListener("loadedmetadata", () => {
  totalTimeEl.textContent = formatTime(audio.duration);
});

audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
    currentTimeEl.textContent = formatTime(audio.currentTime);
  }
});

progressBar.addEventListener("input", () => {
  if (audio.duration) {
    audio.currentTime = (progressBar.value / 100) * audio.duration;
  }
});

volumeSlider.addEventListener("input", () => {
  audio.volume = volumeSlider.value;
});

audio.addEventListener("ended", () => nextBtn.click());

buildTracklist();
loadTrack(currentTrack);
