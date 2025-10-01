// === SONG DATA ===
const songs = [
  {
    title: "Blinding Lights",
    artist: "The Weeknd",
    cover: "https://images.unsplash.com/photo-1571974599782-87624638275f?w=200&h=200&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3"
  },
  {
    title: "Shape of You", 
    artist: "Ed Sheeran",
    cover: "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3"
  },
  {
    title: "Dance Monkey",
    artist: "Tones and I",
    cover: "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=200&h=200&fit=crop",
    audio: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-3.mp3"
  }
];

// === ELEMENTS ===
const ul = document.getElementById("song-list-ul");
const songBannerImg = document.querySelector(".song-banner img");
const currentSongText = document.getElementById("current-song");

const playBtn = document.getElementById("play");
const nextBtn = document.getElementById("next");
const forwardBtn = document.getElementById("forward");
const slider = document.querySelector(".slider");

// Dynamic song elements
const addSongBtn = document.getElementById("add-song-btn");
const songModal = document.getElementById("song-modal");
const closeModal = document.querySelector(".close");
const songForm = document.getElementById("song-form");

const audioPlayer = new Audio();
let currentSongIndex = 0;
let isPlaying = false;

// === RENDER SONG LIST ===
function renderSongList() {
  ul.innerHTML = ''; // Clear existing list
  songs.forEach((song, index) => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span class="number">${index + 1}.</span>
      <span class="title">${song.title}</span>
      <span class="artist">${song.artist}</span>
      <button class="delete-btn" data-index="${index}">×</button>
    `;
    ul.appendChild(li);
  });
}

// === ADD NEW SONG ===
function addNewSong(title, artist, coverUrl, audioUrl) {
  // Set default cover if none provided
  const defaultCovers = [
    "https://images.unsplash.com/photo-1571974599782-87624638275f?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1493225457124-a3eb161ffa5f?w=200&h=200&fit=crop",
    "https://images.unsplash.com/photo-1511735111819-9a3f7709049c?w=200&h=200&fit=crop"
  ];
  
  const randomCover = defaultCovers[Math.floor(Math.random() * defaultCovers.length)];
  
  const newSong = {
    title: title,
    artist: artist,
    cover: coverUrl || randomCover,
    audio: audioUrl
  };
  
  songs.push(newSong);
  
  // Refresh the song list
  renderSongList();
  
  console.log(`Added: ${title} by ${artist}`);
  
  // Show success message
  alert(`"${title}" by ${artist} added successfully!`);
}

// === DELETE SONG ===
function deleteSong(index) {
  if (confirm(`Are you sure you want to delete "${songs[index].title}"?`)) {
    songs.splice(index, 1);
    renderSongList();
    
    // If we deleted the current song, load the first song
    if (currentSongIndex >= songs.length) {
      currentSongIndex = 0;
      if (songs.length > 0) {
        loadSong(currentSongIndex);
      } else {
        // No songs left
        songBannerImg.src = "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&h=200&fit=crop";
        currentSongText.textContent = "No songs available - Add some songs!";
        audioPlayer.src = "";
        pauseSong();
      }
    }
  }
}

// === LOAD SONG ===
function loadSong(index) {
  if (songs.length === 0) {
    songBannerImg.src = "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&h=200&fit=crop";
    currentSongText.textContent = "No songs available - Add some songs!";
    return;
  }
  
  const song = songs[index];
  songBannerImg.src = song.cover;
  currentSongText.textContent = `Now Playing: ${song.title} - ${song.artist}`;
  audioPlayer.src = song.audio;
  
  audioPlayer.onerror = () => {
    console.error('Failed to load audio:', song.audio);
    currentSongText.textContent = `Error loading audio: ${song.title}`;
    // Try to load next song if this one fails
    setTimeout(() => {
      if (songs.length > 1) {
        nextBtn.click();
      }
    }, 2000);
  };
  
  songBannerImg.onerror = () => {
    console.error('Failed to load image:', song.cover);
    // Use a default music image
    songBannerImg.src = "https://images.unsplash.com/photo-1571330735066-03aaa9429d89?w=200&h=200&fit=crop";
  };
}

// === PLAY / PAUSE ===
function playSong() {
  if (songs.length === 0) {
    alert("No songs available! Add some songs using the '+ Add Song' button.");
    return;
  }
  
  if (!audioPlayer.src) {
    loadSong(currentSongIndex);
  }
  
  audioPlayer.play().then(() => {
    isPlaying = true;
    playBtn.textContent = "⏸";
  }).catch(error => {
    console.error('Play failed:', error);
    currentSongText.textContent = "Error: Click play again or try another song";
    
    // Auto-retry with next song after 2 seconds
    setTimeout(() => {
      if (songs.length > 1) {
        nextBtn.click();
      }
    }, 2000);
  });
}

function pauseSong() {
  audioPlayer.pause();
  isPlaying = false;
  playBtn.textContent = "▶";
}

// === EVENT LISTENERS ===

// Song click
ul.addEventListener("click", (e) => {
  const li = e.target.closest("li");
  if (!li) return;

  // Check if delete button was clicked
  if (e.target.classList.contains('delete-btn')) {
    const index = parseInt(e.target.getAttribute('data-index'));
    deleteSong(index);
    return;
  }

  currentSongIndex = Array.from(ul.children).indexOf(li);
  loadSong(currentSongIndex);
  playSong();
});

// Play controls
playBtn.addEventListener("click", () => {
  if (audioPlayer.paused) {
    playSong();
  } else {
    pauseSong();
  }
});

nextBtn.addEventListener("click", () => {
  if (songs.length === 0) return;
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

forwardBtn.addEventListener("click", () => {
  if (audioPlayer.duration) {
    audioPlayer.currentTime += 10;
  }
});

// Modal controls
addSongBtn.addEventListener("click", () => {
  songModal.style.display = "block";
});

closeModal.addEventListener("click", () => {
  songModal.style.display = "none";
});

// Close modal when clicking outside
window.addEventListener("click", (e) => {
  if (e.target === songModal) {
    songModal.style.display = "none";
  }
});

// Form submission
songForm.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const title = document.getElementById("song-title").value;
  const artist = document.getElementById("song-artist").value;
  const cover = document.getElementById("song-cover").value;
  const audio = document.getElementById("song-audio").value;
  
  if (!title || !artist || !audio) {
    alert("Please fill in at least Title, Artist, and Audio URL!");
    return;
  }
  
  addNewSong(title, artist, cover, audio);
  
  // Reset form and close modal
  songForm.reset();
  songModal.style.display = "none";
});

// Progress slider
audioPlayer.addEventListener("timeupdate", () => {
  if (audioPlayer.duration) {
    const progress = (audioPlayer.currentTime / audioPlayer.duration) * 100;
    slider.value = progress;
  }
});

slider.addEventListener("input", (e) => {
  if (audioPlayer.duration) {
    audioPlayer.currentTime = (e.target.value / 100) * audioPlayer.duration;
  }
});

// Auto-play next song
audioPlayer.addEventListener("ended", () => {
  if (songs.length === 0) return;
  currentSongIndex = (currentSongIndex + 1) % songs.length;
  loadSong(currentSongIndex);
  playSong();
});

// Update play button state
audioPlayer.addEventListener('play', () => {
  isPlaying = true;
  playBtn.textContent = "⏸";
});

audioPlayer.addEventListener('pause', () => {
  isPlaying = false;
  playBtn.textContent = "▶";
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
  if (e.code === 'Space') {
    e.preventDefault();
    playBtn.click();
  } else if (e.code === 'ArrowRight') {
    if (e.shiftKey) {
      nextBtn.click();
    } else {
      forwardBtn.click();
    }
  } else if (e.code === 'ArrowLeft') {
    audioPlayer.currentTime = Math.max(0, audioPlayer.currentTime - 10);
  }
});

// === INITIALIZE ===
renderSongList();
loadSong(currentSongIndex);