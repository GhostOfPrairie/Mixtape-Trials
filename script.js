const tracks = [
  { title: "Sunset Groove", artist: "Track 01", side: "SIDE A", src: "music/track1.mp3" },
  { title: "Midnight Drive", artist: "Track 02", side: "SIDE A", src: "music/track2.mp3" },
  { title: "Ocean Breeze", artist: "Track 03", side: "SIDE B", src: "music/track3.mp3" },
  { title: "Starlight", artist: "Track 04", side: "SIDE B", src: "music/track4.mp3" }
];

let currentTrack = 0;
let isPlaying = false;

const audio = document.getElementById("audio-player");
const playBtn = document.getElementById("play-btn");
const prevBtn = document.getElementById("prev-btn");
const nextBtn = document.getElementById("next-btn");
const flipBtn = document.getElementById("flip-btn");
const titleEl = document.getElementById("track-title");
const artistEl = document.getElementById("track-artist");
const sideEl = document.getElementById("side-label");
const reels = document.querySelectorAll(".reel");

function loadTrack(index) {
  const track = tracks[index];
  titleEl.textContent = track.title;
  artistEl.textContent = track.artist;
  sideEl.textContent = track.side;
  audio.src = track.src;
}

function togglePlay() {
  if (isPlaying) {
    audio.pause();
    playBtn.textContent = "▶ Play";
    reels.forEach(reel => reel.classList.remove("spinning"));
  } else {
    audio.play();
    playBtn.textContent = "⏸ Pause";
    reels.forEach(reel => reel.classList.add("spinning"));
  }
  isPlaying = !isPlaying;
}

playBtn.addEventListener("click", togglePlay);

nextBtn.addEventListener("click", () => {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
  if (isPlaying) audio.play();
});

prevBtn.addEventListener("click", () => {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
  if (isPlaying) audio.play();
});

flipBtn.addEventListener("click", () => {
  const targetSide = tracks[currentTrack].side === "SIDE A" ? "SIDE B" : "SIDE A";
  const sideIndex = tracks.findIndex(t => t.side === targetSide);
  if (sideIndex !== -1) {
    currentTrack = sideIndex;
    loadTrack(currentTrack);
    if (isPlaying) audio.play();
  }
});

// Auto-advance to next track when song ends
audio.addEventListener("ended", () => nextBtn.click());

// Load first track on startup
loadTrack(currentTrack);
