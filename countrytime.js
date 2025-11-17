(function () {
  const zones = [
    { key: 'cy', label: 'Cyprus',     tz: 'Asia/Nicosia'   },
    { key: 'lt', label: 'Lithuania',  tz: 'Europe/Vilnius' },
    { key: 'fi', label: 'Finland',    tz: 'Europe/Helsinki'},
    { key: 'se', label: 'Sweden',     tz: 'Europe/Stockholm'}
  ];

  function updateClocks() {
    const now = new Date();
    zones.forEach(z => {
      const timeFmt = new Intl.DateTimeFormat(undefined, {
        timeZone: z.tz, hour12: false,
        hour: '2-digit', minute: '2-digit', second: '2-digit'
      });
      const dateFmt = new Intl.DateTimeFormat(undefined, {
        timeZone: z.tz,
        weekday: 'long', year: 'numeric', month: 'long', day: '2-digit'
      });
      const t = document.getElementById(`${z.key}-time`);
      const d = document.getElementById(`${z.key}-date`);
      if (t && d) {
        t.textContent = timeFmt.format(now);
        d.textContent = dateFmt.format(now);
      }
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      updateClocks();
      setInterval(updateClocks, 1000);

      // Make them draggable if you have dragElement(handle)
      if (typeof dragElement === 'function') {
        dragElement(document.getElementById('card-cy'), document.getElementById('tab-cy'));
        dragElement(document.getElementById('card-lt'), document.getElementById('tab-lt'));
        dragElement(document.getElementById('card-fi'), document.getElementById('tab-fi'));
        dragElement(document.getElementById('card-se'), document.getElementById('tab-se'));
      }
    });
  } else {
    updateClocks();
    setInterval(updateClocks, 1000);
  }
})();
