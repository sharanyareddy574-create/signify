function translateWord(word){

let language = document.getElementById("languageSelect").value

const dictionary = {

"HELLO": {
english:"Hello",
telugu:"హలో",
hindi:"नमस्ते"
},

"YES": {
english:"Yes",
telugu:"అవును",
hindi:"हाँ"
},

"NO": {
english:"No",
telugu:"కాదు",
hindi:"नहीं"
},

"THANK YOU": {
english:"Thank You",
telugu:"ధన్యవాదాలు",
hindi:"धन्यवाद"
},

"PLEASE": {
english:"Please",
telugu:"దయచేసి",
hindi:"कृपया"
},

"SORRY": {
english:"Sorry",
telugu:"క్షమించండి",
hindi:"माफ़ कीजिए"
},

"ALL DONE": {
english:"All Done",
telugu:"పూర్తయింది",
hindi:"हो गया"
},

"I LOVE YOU": {
english:"I Love You",
telugu:"నేను నిన్ను ప్రేమిస్తున్నాను",
hindi:"मैं तुमसे प्यार करता हूँ"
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

"A":{
english:"A",
telugu:"ఏ",
hindi:"ए"
},

"B":{
english:"B",
telugu:"బీ",
hindi:"बी"
}

}

if(dictionary[word]){
return dictionary[word][language]
}

return ""

}