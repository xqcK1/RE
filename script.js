let titleText = "Ciao Reuda 💖";
let subtitleText = "Ho preparato un piccolo pensierino per te hihi";

let i = 0;
let j = 0;

// TYPEWRITER EFFECT
function typeWriter() {
    if (i < titleText.length) {
        document.getElementById("title").innerHTML += titleText.charAt(i);
        i++;
        setTimeout(typeWriter, 80);
    } else if (j < subtitleText.length) {
        document.getElementById("subtitle").innerHTML += subtitleText.charAt(j);
        j++;
        setTimeout(typeWriter, 50);
    }
}

// START TYPEWRITER ON LOAD
typeWriter();


// GO TO SECTION 1
function nextStep() {
    document.querySelector(".container").style.display = "none";
    document.getElementById("section1").classList.remove("hidden");
}


// SHOW LOVE MESSAGE + THEN PHOTOS + THEN FINAL
function showLove() {
    // Show message
    document.getElementById("loveText").classList.remove("hidden");

    // Show photos after a bit
    setTimeout(() => {
        document.getElementById("section2").classList.remove("hidden");
    }, 1500);

    // Show final section after more time
    setTimeout(() => {
        document.getElementById("final").classList.remove("hidden");
    }, 3000);
}


// OPTIONAL: BUTTON TO GO TO FINAL (if you added it)
function goToFinal() {
    document.getElementById("final").classList.remove("hidden");
}


// FINAL MESSAGE REVEAL
function showFinal() {
    document.getElementById("finalMessage").classList.remove("hidden");
}