/* ========================================
   SHAKES PEERS — MUSIC PLAYER
======================================== */

document.addEventListener("DOMContentLoaded", () => {
  const audio = document.getElementById("music-audio");
  const player = document.getElementById("music-player");
  const playButton = document.getElementById("music-play");
  const muteButton = document.getElementById("music-mute");
  const progress = document.getElementById("music-progress");

  const currentTimeDisplay = document.getElementById("music-current-time");
  const durationDisplay = document.getElementById("music-duration");

  if (
    !audio ||
    !player ||
    !playButton ||
    !muteButton ||
    !progress
  ) {
    return;
  }

  const playIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M8 5v14l11-7z"></path>
    </svg>
  `;

  const pauseIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M7 5h4v14H7z"></path>
      <path d="M15 5h4v14h-4z"></path>
    </svg>
  `;

  const volumeIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5z"></path>
      <path d="M15.5 8.5a5 5 0 0 1 0 7"></path>
      <path d="M19 5a10 10 0 0 1 0 14"></path>
    </svg>
  `;

  const mutedIcon = `
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M11 5 6 9H3v6h3l5 4V5z"></path>
      <path d="m16 9 5 6"></path>
      <path d="m21 9-5 6"></path>
    </svg>
  `;

  function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
  }

  function updatePlayButton() {
    const playing = !audio.paused;

    playButton.innerHTML = playing ? pauseIcon : playIcon;
    playButton.setAttribute(
      "aria-label",
      playing ? "Pause music" : "Play music"
    );
    playButton.title = playing ? "Pause" : "Play";

    player.classList.toggle("is-playing", playing);
  }

  function updateMuteButton() {
    muteButton.innerHTML = audio.muted ? mutedIcon : volumeIcon;

    muteButton.setAttribute(
      "aria-label",
      audio.muted ? "Unmute music" : "Mute music"
    );

    muteButton.title = audio.muted ? "Unmute" : "Mute";
  }

  function updateProgress() {
    const duration = audio.duration;

    if (!Number.isFinite(duration) || duration <= 0) {
      progress.value = 0;
      progress.style.background = "rgba(255,255,255,0.15)";
      currentTimeDisplay.textContent = formatTime(audio.currentTime);
      return;
    }

    const percentage = (audio.currentTime / duration) * 100;

    progress.value = percentage;

    progress.style.background = `
      linear-gradient(
        to right,
        #c6a66a ${percentage}%,
        rgba(255,255,255,0.15) ${percentage}%
      )
    `;

    currentTimeDisplay.textContent = formatTime(audio.currentTime);
    durationDisplay.textContent = formatTime(duration);
  }

  async function togglePlayback() {
    if (audio.paused) {
      try {
        await audio.play();
      } catch (error) {
        console.error("Music playback failed:", error);
      }
    } else {
      audio.pause();
    }

    updatePlayButton();
  }

  playButton.addEventListener("click", togglePlayback);

  muteButton.addEventListener("click", () => {
    audio.muted = !audio.muted;
    updateMuteButton();
  });

  audio.addEventListener("play", updatePlayButton);
  audio.addEventListener("pause", updatePlayButton);
  audio.addEventListener("ended", updatePlayButton);

  audio.addEventListener("loadedmetadata", () => {
    durationDisplay.textContent = formatTime(audio.duration);
    updateProgress();
  });

  audio.addEventListener("timeupdate", updateProgress);

  progress.addEventListener("input", () => {
    if (Number.isFinite(audio.duration) && audio.duration > 0) {
      audio.currentTime = (Number(progress.value) / 100) * audio.duration;
      updateProgress();
    }
  });

  audio.addEventListener("error", () => {
    console.error(
      "Unable to load the music file. Check the MP3 file path."
    );
  });

  updatePlayButton();
  updateMuteButton();
  updateProgress();
});

/* ========================================
   MUSIC PLAYER — small round button / expand
======================================== */
document.addEventListener("DOMContentLoaded", () => {
  const player = document.getElementById("music-player");
  if (!player) return;

  const openBtn = document.createElement("button");
  openBtn.type = "button";
  openBtn.className = "music-open";
  openBtn.setAttribute("aria-label", "Open music player");
  openBtn.title = "Music";
  openBtn.innerHTML =
    '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v10.55A4 4 0 1 0 14 17V7h4V3h-6z"></path></svg>';

  const closeBtn = document.createElement("button");
  closeBtn.type = "button";
  closeBtn.className = "music-close";
  closeBtn.setAttribute("aria-label", "Minimize music player");
  closeBtn.title = "Minimize";
  closeBtn.innerHTML = "&times;";

  player.appendChild(openBtn);
  player.appendChild(closeBtn);

  openBtn.addEventListener("click", () => player.classList.add("is-expanded"));
  closeBtn.addEventListener("click", () => player.classList.remove("is-expanded"));
});
