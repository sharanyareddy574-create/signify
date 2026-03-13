const video = document.getElementById("camera");
const canvas = document.getElementById("canvas");
const ctx = canvas.getContext("2d");

const output = document.getElementById("output");
const translation = document.getElementById("translatedText");

// ---------------- MEDIAPIPE ----------------

const hands = new Hands({
locateFile: (file)=>{
return `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`;
}
});

hands.setOptions({
maxNumHands:2,
modelComplexity:1,
minDetectionConfidence:0.7,
minTrackingConfidence:0.7
});

// ---------------- FINGER CHECK ----------------

function fingerUp(landmarks,tip,base){
return landmarks[tip].y < landmarks[base].y;
}

// ---------------- SIGN DETECTION ----------------

function detectSign(landmarks,handCount){

let thumb = landmarks[4].x < landmarks[3].x;
let index = fingerUp(landmarks,8,6);
let middle = fingerUp(landmarks,12,10);
let ring = fingerUp(landmarks,16,14);
let pinky = fingerUp(landmarks,20,18);

// ---------- WORDS ----------

// I LOVE YOU
if(thumb && index && !middle && !ring && pinky){
return "I LOVE YOU";
}

// YES (closed fist)
if(!thumb && !index && !middle && !ring && !pinky){
return "YES";
}

// NO
if(index && middle && !ring && !pinky){
return "NO";
}

// HELLO (open hand)
if(thumb && index && middle && ring && pinky){
return "HELLO";
}

// OK
if(thumb && index && !middle && !ring && !pinky){
return "OK";
}

// HELP (two hands)
if(handCount==2 && !index && !middle && !ring && !pinky){
return "HELP";
}

// SORRY
if(!thumb && !index && !middle && !ring && pinky){
return "SORRY";
}

// ALL DONE
if(handCount==2 && index && middle && ring && pinky){
return "ALL DONE";
}

// ---------- NUMBERS ----------

if(index && !middle && !ring && !pinky){
return "1";
}

if(index && middle && !ring && !pinky){
return "2";
}

if(index && middle && ring && !pinky){
return "3";
}

if(index && middle && ring && pinky){
return "4";
}

if(thumb && index && middle && ring && pinky){
return "5";
}



// Alphabets (A-Z)
  // =====================
  // Note: thumb = true/false, index = true/false, etc. based on ASL
  if(!thumb && !index && !middle && !ring && !pinky) return "A"; // fist, thumb beside fist
  if(!thumb && index && middle && ring && pinky) return "B"; // fingers up, thumb across palm
  if(!thumb && index && middle && ring && pinky) return "C"; // curved hand → true/false depends
  if(!thumb && index && middle && !ring && !pinky) return "D"; // index up, thumb touches middle
  if(!thumb && !index && !middle && !ring && !pinky) return "E"; // fist, fingers curled, thumb across
  if(thumb && index && middle && !ring && !pinky) return "F"; // OK shape (thumb+index)
  if(thumb && index && !middle && !ring && !pinky) return "G"; // side pointing
  if(index && middle && !thumb && !ring && !pinky) return "H"; // two fingers out
  if(!thumb && pinky && !index && !middle && !ring) return "I"; // pinky up
  if(!thumb && pinky && index && !middle && !ring) return "J"; // draw J with pinky
  if(thumb && index && middle && !ring && !pinky) return "K"; // index+middle up, thumb
  if(thumb && index && !middle && !ring && !pinky) return "L"; // L shape
  if(!thumb && index && middle && !ring && !pinky) return "M"; // three fingers over thumb
  if(!thumb && index && middle && !ring && !pinky) return "N"; // two fingers over thumb
  if(!thumb && index && middle && ring && pinky) return "O"; // rounded hand
  if(!thumb && index && middle && !ring && !pinky) return "P"; // K rotated down
  if(!thumb && index && middle && !ring && !pinky) return "Q"; // G rotated down
  if(!thumb && index && middle && !ring && !pinky) return "R"; // crossed fingers
  if(!thumb && index && middle && !ring && !pinky) return "S"; // fist, thumb over fingers
  if(!thumb && index && middle && ring && !pinky) return "T"; // thumb between index+middle
  if(!thumb && index && middle && !ring && !pinky) return "U"; // two fingers up
  if(!thumb && index && middle && ring && !pinky) return "V"; // two fingers up
  if(!thumb && index && middle && ring && pinky) return "W"; // three fingers up
  if(!thumb && index && middle && !ring && !pinky) return "X"; // bent index
  if(!thumb && index && !middle && !ring && pinky) return "Y"; // thumb+pinky
  if(!thumb && index && middle && !ring && pinky) return "Z"; // draw Z with index
return "Unknown";
}

// ---------------- TRANSLATION ----------------

function translateWord(word){

const lang = document.getElementById("languageSelect").value;

const dictionary = {

"HELLO":{
english:"Hello",
telugu:"నమస్కారం",
hindi:"नमस्ते"
},

"YES":{
english:"Yes",
telugu:"అవును",
hindi:"हाँ"
},

"NO":{
english:"No",
telugu:"కాదు",
hindi:"नहीं"
},

"PLEASE":{
english:"Please",
telugu:"దయచేసి",
hindi:"कृपया"
},

"THANK YOU":{
english:"Thank you",
telugu:"ధన్యవాదాలు",
hindi:"धन्यवाद"
},

"I LOVE YOU":{
english:"I love you",
telugu:"నేను నిన్ను ప్రేమిస్తున్నాను",
hindi:"मैं तुमसे प्यार करता हूँ"
},

"HELP":{
english:"Help",
telugu:"సహాయం",
hindi:"मदद"
},

"SORRY":{
english:"Sorry",
telugu:"క్షమించండి",
hindi:"माफ़ करें"
},

"ALL DONE":{
english:"All Done",
telugu:"పూర్తయింది",
hindi:"हो गया"
},

"OK":{
english:"OK",
telugu:"సరే",
hindi:"ठीक है"
},

"1":{
english:"One",
telugu:"ఒకటి",
hindi:"एक"
},

"2":{
english:"Two",
telugu:"రెండు",
hindi:"दो"
},

"3":{
english:"Three",
telugu:"మూడు",
hindi:"तीन"
},

"4":{
english:"Four",
telugu:"నాలుగు",
hindi:"चार"
},

"5":{
english:"Five",
telugu:"ఐదు",
hindi:"पांच"
}

};

if(dictionary[word]){
return dictionary[word][lang];
}

return word;

}

// ---------------- RESULTS ----------------

hands.onResults((results)=>{

ctx.clearRect(0,0,canvas.width,canvas.height);
ctx.drawImage(results.image,0,0,canvas.width,canvas.height);

let handCount = 0;

if(results.multiHandLandmarks){

handCount = results.multiHandLandmarks.length;

for(const landmarks of results.multiHandLandmarks){

drawConnectors(ctx,landmarks,HAND_CONNECTIONS,{
color:"lime",
lineWidth:4
});

drawLandmarks(ctx,landmarks,{
color:"red",
lineWidth:2
});

let sign = detectSign(landmarks,handCount);

output.innerText = "Detected: " + sign;

let translated = translateWord(sign);

translation.innerText = translated;

}

}else{

output.innerText="Show your hand";
translation.innerText="";

}

});

// ---------------- CAMERA ----------------

const camera = new Camera(video,{
onFrame: async()=>{
await hands.send({image:video});
},
width:640,
height:480
});

camera.start();
