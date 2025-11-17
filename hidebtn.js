  document.addEventListener("DOMContentLoaded", function () {
    //- - - - - - THIS IS LITHUANIA - - - - - - 
    const btnlt = document.getElementById("toggle-lt-btn");
    const lt = document.getElementById("time-lt");

    btnlt.addEventListener("click", () => {
      const nowHidden = lt.classList.toggle("is-hidden");
      // update button text
      btnlt.textContent = nowHidden ? "Show Lithuania" : "Hide Lithuania";
      btnlt.setAttribute("aria-expanded", String(!nowHidden));
    });
    //- - - - - - THIS IS LITHUANIA - - - - - - 

    //- - - - - - THIS IS CYPRUS - - - - - - 
    const btncy = document.getElementById("toggle-cy-btn");
    const cy = document.getElementById("time-cy");

    btncy.addEventListener("click", () => {
      const nowHidden = cy.classList.toggle("is-hidden");
      // update button text
      btncy.textContent = nowHidden ? "Show Cyprus" : "Hide Cyprus";
      btncy.setAttribute("aria-expanded", String(!nowHidden));
    });
    //- - - - - - THIS IS CYPRUS - - - - - - 
    //- - - - - - THIS IS NORDIC - - - - - - 
    const btnnordic = document.getElementById("toggle-nordic-btn");
    const nordic = document.getElementById("time-nordic");

    btnnordic.addEventListener("click", () => {
      const nowHidden = nordic.classList.toggle("is-hidden");
      // update button text + a11y state
      btnnordic.textContent = nowHidden ? "Show Nordic" : "Hide Nordic";
      btnnordic.setAttribute("aria-expanded", String(!nowHidden));
    });
    //- - - - - - THIS IS NORDIC - - - - - - 
    
  })
  // - - - - - - THIS IS COUNTDOWN - - - - - -
document.addEventListener("DOMContentLoaded", function () {
  
  const countdownBtn = document.getElementById("toggle-countdown");
  const countdown = document.getElementById("countdown");
  const overlay = document.getElementById("no-overlay");
  const errorSound = document.getElementById("error-sound");

  let hideAttemptCount = 0; // counts attempts to close countdown only

  countdownBtn.addEventListener("click", () => {

    const isHidden = countdown.classList.contains("is-hidden");

    // If countdown is hidden → show normally (no trolling)
    if (isHidden) {
      const nowHidden = countdown.classList.toggle("is-hidden"); // will show
      countdownBtn.textContent = nowHidden ? "Show Countdown" : "Hide Countdown";
      countdownBtn.setAttribute("aria-expanded", String(!nowHidden));
      return;
    }

    // If countdown is visible → this click tries to hide it
    hideAttemptCount++;

    // Attempt #1 show NO screen
    if (hideAttemptCount === 1) {
      overlay.classList.remove("is-hidden");
      countdownBtn.disabled = true;

      setTimeout(() => {
        overlay.classList.add("is-hidden");
        countdownBtn.disabled = false;
      }, 3000);

      return; // DO NOT hide countdown
    }

    // Attempt #2 error sound
    if (hideAttemptCount === 2) {
      if (errorSound) {
        errorSound.currentTime = 0;
        errorSound.play().catch(() => {});
      }
      return; // DO NOT hide countdown
    }

    // Attempt #3+ normal toggle
    const nowHidden = countdown.classList.toggle("is-hidden");
    countdownBtn.textContent = nowHidden ? "Show Countdown" : "Hide Countdown";
    countdownBtn.setAttribute("aria-expanded", String(!nowHidden));
  });

});
