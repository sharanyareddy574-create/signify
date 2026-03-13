function playSign(){

let text = document.getElementById("avatarText").value;

let avatar = document.getElementById("avatarFrame");

let url = "https://sign.mt/?text=" + encodeURIComponent(text);

avatar.src = url;

}
