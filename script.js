const textInput = document.getElementById('textInput');
const speakBtn = document.getElementById('speakBtn');
const stopBtn = document.getElementById('stopBtn');  // <-- new stop button
const voiceSelect = document.getElementById('voiceSelect');

let voices = [];

// Load all available voices
function loadVoices() {
  voices = speechSynthesis.getVoices();
  voiceSelect.innerHTML = voices
    .map((voice, i) => `<option value="${i}">${voice.name} (${voice.lang})</option>`)
    .join('');
}

speechSynthesis.onvoiceschanged = loadVoices;

// Speak Button
speakBtn.addEventListener('click', () => {
  const text = textInput.value.trim();
  if (!text) {
    alert("Please enter some text!");
    return;
  }

  // Cancel any previous speech first
  speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  const selectedVoice = voices[voiceSelect.value];
  utterance.voice = selectedVoice;

  speechSynthesis.speak(utterance);
});

// Stop Button
stopBtn.addEventListener('click', () => {
  speechSynthesis.cancel(); // stops any ongoing speech
});
