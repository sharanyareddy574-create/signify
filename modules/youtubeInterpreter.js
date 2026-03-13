function loadVideo(){

const url = document.getElementById("youtubeURL").value;

const videoId = url.split("v=")[1];

document.getElementById("youtubePlayer").innerHTML =

`<iframe width="560" height="315"
src="https://www.youtube.com/embed/${videoId}"
frameborder="0"
allowfullscreen></iframe>`;

}