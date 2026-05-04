//info: https://performance-partners.apple.com/search-api

var audio = null;
var user = null;
var song = null;
var score = 5;
const times = [1000, 2000, 5000, 10000, 15000];
var timeInd = 0;

async function searchSong() {
    const potentialUser = document.querySelector("#user").value;
    if (potentialUser.trim() != "") {
        user = potentialUser;
    }
    const artist = document.querySelector("#artist").value;
    document.querySelector("#progressBar").value = 0;
    timeInd = 0;
    score = 5;
    document.querySelector("#display").innerHTML = "";
    const button = document.querySelector("#guessButton");
    button.style.display = 'inline';

    const songData = document.querySelector("#songInput");
    songData.innerHTML = "";

    document.querySelector("#songGuess").value = "";

    try {
        const response = await fetch(
            `https://itunes.apple.com/search?term=${encodeURIComponent(
                artist
            )}&entity=song`
        );
        const data = await response.json();
        const songs = data.results;

        const ind = Math.floor(Math.random() * songs.length);
        song = songs[ind];

        songs.forEach(song => {
            const option = document.createElement("option");
            option.value = song.trackName;
            songData.appendChild(option);
        });

    } catch (error) {
        console.error(error);
    }
}
function playSong() {
    if (!song) {
        document.querySelector("#display").innerHTML = "Please click Generate Song first.";
        return;
    }
    if (audio) {
        audio.pause();
        audio.currentTime = 0;
    }
    audio = new Audio(song.previewUrl);
    audio.currentTime = 0;
    document.querySelector("#progressBar").value = times[timeInd] / 15000 * 100;
    audio.play();
    setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
    }, times[timeInd]);
}
function skip() {
    if (!audio || !song) {
        document.querySelector("#display").innerHTML = "Please click Generate Song and Play Song first.";
        return;
    }
    timeInd++;
    score -= 1;

    if (timeInd > 4) {
        document.querySelector("#display").innerHTML = `OH NO! Song: ${song.trackName}`;
        if (user) {
            saveScore();
        }
        return;
    }
    audio.play();
    document.querySelector("#progressBar").value = times[timeInd] / 15000 * 100;

    setTimeout(() => {
        audio.pause();
        audio.currentTime = 0;
    }, times[timeInd]);
}
function guess() {
    const guess = document.querySelector("#songGuess").value.toLowerCase();
    const lowSong = song.trackName.toLowerCase();

    if (guess === lowSong) {
        document.querySelector("#display").innerHTML = "YAYY You got it!";
        if (user) {
            saveScore();
        }

    } else {
        document.querySelector("#display").innerHTML = "Wrong :(";
        skip();
    }
}

async function saveScore() {
    const button = document.querySelector("#guessButton");
    button.style.display = 'none';
    try {
        const response = await fetch(`http://localhost:3000/save-score`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify({
                user: user,
                score: score
            })
        });
    } catch (err) {
        console.error(err);
    }
}