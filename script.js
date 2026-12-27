const tracks = [
  { title: "like i do", artist: "Ariana Grande", side: "SIDE A", src: "music/Ariana Grande - like i do.mp3" },
  { title: "LOVE. (feat. Zacari)", artist: "Kendrick Lamar", side: "SIDE A", src: "music/Kendrick Lamar - LOVE. (feat. Zacari).mp3" },
  { title: "D33P3R", artist: "Mike WiLL Made-It, Teezo Touchdown & Ludacris", side: "SIDE A", src: "music/Mike WiLL Made-It, Teezo Touchdown & Ludacris - D33P3R.mp3" },
  { title: "PRINCESS CUT", artist: "Offset & Chlöe", side: "SIDE A", src: "music/Offset & Chlöe - PRINCESS CUT.mp3" },
  { title: "Gangsta", artist: "Kehlani", side: "SIDE A", src: "music/Kehlani - Gangsta.mp3" },
  { title: "Rodeo (Remix)", artist: "Lah Pat & Flo Milli", side: "SIDE A", src: "music/Lah Pat & Flo Milli - Rodeo (Remix).mp3" },
  { title: "Best Side", artist: "SAINT KID", side: "SIDE A", src: "music/SAINT KID - Best Side.mp3" },
  { title: "Blue Jeans", artist: "Lana Del Rey", side: "SIDE A", src: "music/Lana Del Rey - Blue Jeans.mp3" },
  { title: "Woo", artist: "Rihanna", side: "SIDE A", src: "music/Rihanna - Woo.mp3" },
  { title: "Bad [Remix] (feat. Rihanna)", artist: "Wale", side: "SIDE A", src: "music/Wale - Bad [Remix] (feat. Rihanna).mp3" },
  { title: "my strange addiction", artist: "Billie Eilish", side: "SIDE A", src: "music/Billie Eilish - my strange addiction.mp3" },
  { title: "Beware (feat. Lil Wayne & Jhené Aiko)", artist: "Big Sean", side: "SIDE A", src: "music/Big Sean - Beware (feat. Lil Wayne & Jhené Aiko).mp3" },
  { title: "Body", artist: "070 Shake & Christine and the Queens", side: "SIDE A", src: "music/070 Shake & Christine and the Queens - Body.mp3" },
  { title: "316AM", artist: "Jhené Aiko", side: "SIDE B", src: "music/Jhené Aiko - 316AM.mp3" },
  { title: "HEAL YOUR HEART (INTERLUDE)", artist: "Brent Faiyaz", side: "SIDE B", src: "music/Brent Faiyaz - HEAL YOUR HEART (INTERLUDE).mp3" },
  { title: "Hollow", artist: "Victor Ray", side: "SIDE B", src: "music/Victor Ray - Hollow.mp3" },
  { title: "This I Love", artist: "Guns N' Roses", side: "SIDE B", src: "music/Guns N' Roses - This I Love.mp3" },
  { title: "Pretty When You Cry", artist: "Lana Del Rey", side: "SIDE B", src: "music/Lana Del Rey - Pretty When You Cry.mp3" },
  { title: "Animals", artist: "Maroon 5", side: "SIDE B", src: "music/Maroon 5 - Animals.mp3" },
  { title: "LOYALTY. (feat. Rihanna)", artist: "Kendrick Lamar", side: "SIDE B", src: "music/Kendrick Lamar - LOYALTY. (feat. Rihanna).mp3" },
  { title: "Fashion Killa", artist: "A$AP Rocky", side: "SIDE B", src: "music/A$AP Rocky - Fashion Killa.mp3" },
  { title: "Surprise", artist: "Chlöe", side: "SIDE B", src: "music/Chlöe - Surprise.mp3" },
  { title: "Collide (Solo Version)", artist: "Justine Skye", side: "SIDE B", src: "music/Justine Skye - Collide (Solo Version).mp3" },
  { title: "Love Galore (feat. Travis Scott)", artist: "SZA", side: "SIDE B", src: "music/SZA - Love Galore (Official Video) ft. Travis Scott.mp3" },
  { title: "James Joint", artist: "Rihanna", side: "SIDE B", src: "music/Rihanna - James Joint.mp3" },
  { title: "Options (feat. JID)", artist: "Doja Cat", side: "SIDE B", src: "music/Doja Cat - Options (feat. JID).mp3" }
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
