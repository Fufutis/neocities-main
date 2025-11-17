 // === Config: set your birthday (month is 0-based: 10 = November) ===
  const BDAY_MONTH = 10; // November
  const BDAY_DAY   = 17; // 17th

  const elMsg  = document.getElementById('bday-message');
  const elBox  = document.getElementById('bday-timer');
  const elDays = document.getElementById('days');
  const elHrs  = document.getElementById('hours');
  const elMin  = document.getElementById('mins');
  const elSec  = document.getElementById('secs');

  function midnightAfter(date) {
    // returns the local midnight after the given date
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1, 0, 0, 0, 0);
  }

  function getState(now) {
    const todayMid = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const bdayThisYear = new Date(now.getFullYear(), BDAY_MONTH, BDAY_DAY, 0, 0, 0, 0);
    const endOfBday = midnightAfter(bdayThisYear);

    // On the birthday (any time that day)
    if (todayMid.getTime() === bdayThisYear.getTime()) {
      return { mode: 'birthday', until: endOfBday };
    }

    // Before the birthday this year
    if (now < bdayThisYear) {
      return { mode: 'countdown', target: bdayThisYear };
    }

    // After the birthday -> next year's birthday
    const next = new Date(now.getFullYear() + 1, BDAY_MONTH, BDAY_DAY, 0, 0, 0, 0);
    return { mode: 'countdown', target: next };
  }

  function two(n) { return String(n).padStart(2, '0'); }

  function renderCountdown(ms) {
    const totalSeconds = Math.max(0, Math.floor(ms / 1000));
    const days  = Math.floor(totalSeconds / 86400);
    const hours = Math.floor((totalSeconds % 86400) / 3600);
    const mins  = Math.floor((totalSeconds % 3600) / 60);
    const secs  = totalSeconds % 60;

    elDays.textContent = days;
    elHrs.textContent  = two(hours);
    elMin.textContent  = two(mins);
    elSec.textContent  = two(secs);
  }

  function tick() {
    const now = new Date();
    const state = getState(now);

    if (state.mode === 'birthday') {
      // Show message all day; hide the countdown
      elMsg.textContent = 'HAPPYBIRTHDAYYY!!!';
      elBox.style.display = 'none';

      // When the day finishes, the next tick will switch back to countdown automatically
      if (now >= state.until) {
        // Force an immediate refresh to flip to next year's countdown
        requestAnimationFrame(tick);
      }
      return;
    }

    // Countdown mode
    elMsg.textContent = 'Countdown to Nov 17';
    elBox.style.display = 'flex';
    renderCountdown(state.target - now);
  }

  // Start
  window.addEventListener('DOMContentLoaded', () => {
    tick();
    setInterval(tick, 1000);
  });