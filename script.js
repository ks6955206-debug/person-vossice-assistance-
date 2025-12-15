// Speech Recognition setup
const SpeechRecognition = window.SpeechRecognition || window.webkitSpeechRecognition;
const recognition = new SpeechRecognition();
recognition.continuous = true;
recognition.interimResults = false;

const output = document.getElementById("output");

recognition.onresult = (event) => {
  const transcript = event.results[event.results.length - 1][0].transcript.trim();
  output.textContent = "You said: " + transcript;
  respond(transcript.toLowerCase());
};

recognition.onerror = (event) => {
  output.textContent = "Error: " + event.error;
};

function startListening() {
  recognition.start();
  output.textContent = "Listening...";
}

function stopListening() {
  recognition.stop();
  output.textContent = "Stopped listening.";
}

// Speech Synthesis (Assistant's voice)
function speak(text) {
  const speech = new SpeechSynthesisUtterance(text);
  speech.lang = "en-US";
  window.speechSynthesis.speak(speech);
}

// Simple responses
function respond(message) {
  if (message.includes("hello")) {
    speak("Hello! How can I help you?");
  }else if (message.includes("who are you")) {
    speak("I am Oliver , Created by Kuldeep singhand aarti singh. I am fine, thank you! How can I assist you?");
  }
   else if (message.includes("time")) {
    const now = new Date();
    speak("The time is " + now.toLocaleTimeString());
  } else if (message.includes("date")) {
    const today = new Date();
    speak("Today's date is " + today.toDateString());
  } else if (message.includes("your name")) {
    speak("I am your personal voice assistant.");
  }else if (message.includes("open google")) {
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
  } else if (message.includes("open youtube")) {
    speak("Opening youtube");
    window.open("https://www.youtube.com", "_blank");
  }else if (message.includes("open google")) {
    speak("Opening Google");
    window.open("https://www.google.com", "_blank");
  }
   else {
    window.open('https://www.google.com/search?q=' + encodeURIComponent(message), '_blank');
    speak("Here are the search results for " + message);
  }
}