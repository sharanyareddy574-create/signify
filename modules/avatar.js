function playSign(){

let text = document.getElementById("avatarText").value.toUpperCase();

let avatar = document.getElementById("avatar");

const signs = {

"HELLO":"https://media.giphy.com/media/3o7aD2saalBwwftBIY/giphy.gif",

"YES":"https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",

"NO":"https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif",

"PLEASE":"https://media.giphy.com/media/xT0BKpqAaJczduXXJ6/giphy.gif",

"THANK YOU":"https://media.giphy.com/media/l0HlSNOxJB956qwfK/giphy.gif",

"HELP":"https://media.giphy.com/media/3o7TKJLO3D4kUgpa6I/giphy.gif",

"GOOD":"https://media.giphy.com/media/l0HlOaQcLJ2hHpYdy/giphy.gif",

"BAD":"https://media.giphy.com/media/xT0BKk9aPtLzKJiUi4/giphy.gif",

"EAT":"https://media.giphy.com/media/3o7TKy4b1p3t9f1m9a/giphy.gif",

"DRINK":"https://media.giphy.com/media/l0HlNQ03J5JxX6lva/giphy.gif",

"LOVE":"https://media.giphy.com/media/3o7TKH8yWJ4X8N2pJm/giphy.gif",

"OK":"https://media.giphy.com/media/l0HlQ7LRalQqdWfao/giphy.gif",

"1":"https://media.giphy.com/media/3o7TKtnuHOHHUjR38Y/giphy.gif",

"2":"https://media.giphy.com/media/xT0BKpqAaJczduXXJ6/giphy.gif",

"3":"https://media.giphy.com/media/3o7TKy4b1p3t9f1m9a/giphy.gif",

"4":"https://media.giphy.com/media/l0HlBO7eyXzSZkJri/giphy.gif",

"5":"https://media.giphy.com/media/l0HlSNOxJB956qwfK/giphy.gif"

};

if(signs[text]){

avatar.src = signs[text];

}else{

avatar.src="";
alert("Sign not available yet");

}

}
