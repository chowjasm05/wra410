//Stop all audio on page load//
document.querySelectorAll("audio").forEach(a => {
    a.pause();
    a.currentTime = 0;
    a.volume = 0;
});

let isMuted = false

//Fade audio helper//
function fadeAudio(audio, targetVolume, duration) {
    const startVolume = audio.volume;
    const volumeChange = targetVolume - startVolume;
    const startTime = performance.now();

    function updateVolume(time) {
        const elapsed = time - startTime;
        const progress = Math.min(elapsed / duration, 1);
        audio.volume = startVolume + volumeChange * progress;

        if (progress < 1) {
            requestAnimationFrame(updateVolume);
        }
    }

    requestAnimationFrame(updateVolume);
}

//Stop all audio except the active one//
function stopAllAudioExcept(activeAudio) {
    document.querySelectorAll("audio").forEach(a => {
        if (a !== activeAudio) {
            a.pause();
            a.currentTime = 0;
            a.volume = 0;
        }
    });
}


//Carousel logic//
const buttons = document.querySelectorAll("[data-carousel-button]");

buttons.forEach(button => {
    button.addEventListener("click", () => {

        button.blur();

        const offset = button.dataset.carouselButton === "next" ? 1 : -1;
        const slides = button.closest("[data-carousel]").querySelector("[data-slides]");

        const activeSlide = slides.querySelector("[data-active]");
        const children = [...slides.children];
        let newIndex = children.indexOf(activeSlide) + offset;

        if (newIndex < 0) newIndex = children.length - 1;
        if (newIndex >= children.length) newIndex = 0;

        //Fade OUT old slide audio//
        const oldAudio = activeSlide.querySelector("audio");
        if (oldAudio) {
            oldAudio.volume = 1; // ensure fade-out always works
            fadeAudio(oldAudio, 0, 500);
            setTimeout(() => {
                oldAudio.pause();
                oldAudio.currentTime = 0;
            }, 500);
        }

        //Switch slides//
        children[newIndex].dataset.active = true;
        delete activeSlide.dataset.active;

         // Reset mute state for new slide
        isMuted = false;
        audioToggle.classList.remove("muted");
        audioToggle.classList.add("unmuted");

        // Fade IN new slide audio
        const newAudio = children[newIndex].querySelector("audio");
        stopAllAudioExcept(newAudio);

        if (newAudio) {
            newAudio.pause();
            newAudio.currentTime = 0;
            newAudio.volume = 0;

            newAudio.play().then(() => {
                fadeAudio(newAudio, 0.03, 800);
            }).catch(() => {
                console.log("Autoplay blocked until user interacts.");
            });
        }
    });
});


//Audio toggle button//
const audioToggle = document.querySelector(".audioToggle");

audioToggle.addEventListener("click", () => {
    isMuted = !isMuted;

    const activeSlide = document.querySelector("[data-active]");
    const activeAudio = activeSlide.querySelector("audio");

    if (isMuted) {
        audioToggle.classList.remove("unmuted");
        audioToggle.classList.add("muted");
        if (activeAudio) {
            activeAudio.pause();
            activeAudio.currentTime = 0;
            activeAudio.volume = 0;
        }
    } else {
        audioToggle.classList.remove("muted");
        audioToggle.classList.add("unmuted");

        stopAllAudioExcept(activeAudio);

        if (activeAudio) {
            activeAudio.currentTime = 0;
            activeAudio.volume = 0;
            activeAudio.play().then(() => {
                fadeAudio(activeAudio, 0.03, 800);
            });
        }
    }
});

//Blurred background//
document.querySelectorAll(".slide").forEach(slide => {
    const img = slide.querySelector("img");
    if (!img) return;
    slide.style.setProperty("--bg", `url("${img.src}")`);
});
