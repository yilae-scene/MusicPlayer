const musicContainer = document.querySelector(".player_Container");
const playBtn = document.querySelector("#play-btn");
const prevBtn = document.querySelector("#previous-btn");
const nextBtn = document.querySelector("#next-btn");
const audio = document.querySelector("#audio");
const progBar = document.querySelector("#progress_bar");
const barContainer = document.querySelector("#progress_container");
const title = document.querySelector("#title");
const imgCover = document.querySelector("#cover");

//Song title
const songs = ["hey", "summer", "ukulele"];

let songIndex = 2;

function loadSongs(song) {
    title.textContent = song;
    audio.src = `assets/music/${song}.mp3`;
    imgCover.src = `assets/images/${song}.jpg`;
}

function playSong() {
    playBtn.innerHTML = `<i class="fa-solid fa-play"></i>`;
    audio.pause();
}

function pauseSong() {
    playBtn.innerHTML = `<i class="fa-solid fa-pause"></i>`;
    audio.play();
}

function prevSong() {
    let isPlaying = musicContainer.classList.contains("play");
    if (isPlaying) {
        if (songIndex > 1) {
            songIndex--;
        } else {
            songIndex = 0;
        }
        loadSongs(songs[songIndex]);
        audio.play();
    }

}

function nextSong() {
    let isPlaying = musicContainer.classList.contains("play");
    if (isPlaying) {
        if (songIndex < songs.length - 1) {
            songIndex++;
        } else {
            songIndex = songs.length - 1;
        }
        loadSongs(songs[songIndex]);
        audio.play();
    }
}

function updateProgress(e){
    const {duration, currentTime} = e.target;
    const progressPercentage = (currentTime/duration) * 100;
    progBar.style.width = `${progressPercentage}%`;
}

function setProgress(e){
    const width = this.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;
    audio.currentTime = (clickX/width) * duration;
}
loadSongs(songs[songIndex]);

//Event Listener
playBtn.addEventListener("click", () => {
    let isPlaying = musicContainer.classList.contains("play");
    musicContainer.classList.toggle("play");
    document.querySelector(".music_img-controls-container").classList.toggle("play");
    if (isPlaying) {
        playSong();
    } else {
        pauseSong();
    }
})
prevBtn.addEventListener("click", prevSong);
nextBtn.addEventListener("click", nextSong);
audio.addEventListener("timeupdate", updateProgress);
barContainer.addEventListener("click", setProgress);
audio.addEventListener("ended", nextSong);