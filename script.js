const speakBtn = document.getElementById('speak-btn');
const earthModel = document.getElementById('earth-model');
const earthGlow = document.getElementById('earth-glow');
const dialogueText = document.getElementById('dialogue-text');
const predictionText = document.getElementById('prediction-text');
const bgOverlay = document.getElementById('bg-overlay');
const audio = document.getElementById('bg-music');

speakBtn.addEventListener('click', () => {
    // Start music on first interaction
    audio.play();

    // 1. Calculate Score (0 to 40)
    const transport = parseInt(document.getElementById('transport').value);
    const diet = parseInt(document.getElementById('diet').value);
    const energy = 10 - parseInt(document.getElementById('energy').value);
    const plastic = 10 - parseInt(document.getElementById('plastic').value);

    const totalScore = transport + diet + energy + plastic;
    updateEarthState(totalScore);
});

function updateEarthState(score) {
    let emotion, message, prediction, color, earthClass = "";

    if (score >= 30) {
        emotion = "Happy";
        message = "I feel alive because of your choices. Your kindness lets me breathe. 🌿";
        prediction = "2050: A green revival. The air is crisp, the oceans are blue, and we thrive together.";
        color = "rgba(46, 204, 113, 0.6)";
        audio.playbackRate = 1.0;
    } else if (score >= 15) {
        emotion = "Concerned";
        message = "You're trying, but I'm getting warmer. I need more help before it's too late. 😟";
        prediction = "2050: A world of extremes. Constant storms and vanishing coastlines, but hope remains.";
        color = "rgba(241, 196, 15, 0.6)";
        audio.playbackRate = 0.8;
    } else {
        emotion = "Angry";
        message = "You're hurting me. My soil is cracked and my lungs are filled with smoke. Stop. 😡";
        prediction = "2050: The Great Collapse. Unlivable heat zones and the end of many species. Silence.";
        color = "rgba(231, 76, 60, 0.6)";
        earthClass = "shaking dim";
        audio.playbackRate = 0.6; // Distorted effect
    }

    // Update UI
    earthModel.className = earthClass;
    earthGlow.style.boxShadow = `0 0 80px ${color}`;
    bgOverlay.style.filter = `hue-rotate(${score * 2}deg)`;
    
    // Animate Text Typing
    document.getElementById('earth-speech').classList.remove('hidden');
    typeWriter(message, dialogueText, () => {
        document.getElementById('prediction-section').classList.remove('hidden');
        predictionText.innerText = prediction;
        document.getElementById('prediction-section').scrollIntoView({ behavior: 'smooth' });
    });
}

function typeWriter(text, element, callback) {
    element.innerHTML = "";
    let i = 0;
    function type() {
        if (i < text.length) {
            element.innerHTML += text.charAt(i);
            i++;
            setTimeout(type, 50);
        } else if (callback) {
            callback();
        }
    }
    type();
}