import pyttsx3

engine = pyttsx3.init()

def speak_text(text):


  engine.setProperty("rate",150)
  engine.setProperty("volume",1.0)

  engine.say(text)
  engine.runAndWait()

