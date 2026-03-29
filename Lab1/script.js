onload=function(){
    video = document.getElementsByTagName('video')[0]

 


document.getElementById('playBtn').onclick=function(){
    video.play()
}


document.getElementById('stopBtn').onclick = function(){
    video.pause()
}

document.getElementById('MuteBtn').onclick = function(){
     video.muted = !video.muted;
}


let progress = document.getElementById("progressBar");

video.ontimeupdate = function () {
    progress.value = (video.currentTime / video.duration) * 100;
};



progress.oninput = function () {
    video.currentTime = (this.value / 100) * video.duration;
};


let volume = document.getElementById("volumeSlider");

volume.oninput = function () {
    video.volume = this.value;
};



document.getElementById("forwardBtn").onclick = function () {
    video.currentTime += 5;
}


document.getElementById("forwardDoubleBtn").onclick = function () {
    video.currentTime += 10;
}

document.getElementById("backDoubleBtn").onclick = function () {
    video.currentTime -= 10;
}

document.getElementById("backBtn").onclick = function () {
    video.currentTime -= 5;
}

let speedBar = document.getElementById("speedBar");
let speedValue = document.getElementById("speedValue");

speedBar.oninput = function () {

    video.playbackRate = this.value;

    speedValue.innerText = this.value + "x";
}
}