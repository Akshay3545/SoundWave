// 🎵 8 Playlists with Songs
const playlists = {
    "Happy Hits": [
        "happy1.mp3",
        "happy2.mp3",
        "happy3.mp3"
    ],
    "Sad Songs": [
        "sad1.mp3",
        "sad2.mp3",
        "sad3.mp3"
    ],
    "Workout Mix": [
        "workout1.mp3",
        "workout2.mp3"
    ],
    "Chill Vibes": [
        "chill1.mp3",
        "chill2.mp3",
        "chill3.mp3"
    ],
    "Romantic": [
        "romantic1.mp3",
        "romantic2.mp3"
    ],
    "Party Hits": [
        "party1.mp3",
        "party2.mp3",
        "party3.mp3"
    ],
    "LoFi Beats": [
        "lofi1.mp3",
        "lofi2.mp3"
    ],
    "Desi Hits": [
        "desi1.mp3",
        "desi2.mp3",
        "desi3.mp3"
    ]
};


// 🎯 Sab cards select karo
let cards = document.querySelectorAll(".card");

// 🎧 Song play function (ek hi audio chale)
let currentAudio = new Audio();

cards.forEach(card => {
    let title = card.querySelector("h2").innerText;
    let songList = card.querySelector(".songList");

    // Agar playlist exist karti hai
    if (playlists[title]) {
        playlists[title].forEach(song => {

            let li = document.createElement("li");
            li.innerText = song;

            // 🎵 Click pe song play
            li.addEventListener("click", () => {
                currentAudio.pause(); // previous stop
                currentAudio = new Audio(`songs/${song}`);
                currentAudio.play();
            });

            songList.appendChild(li);
        });
    }
});