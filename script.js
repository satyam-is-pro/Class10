(function(){
  const target = new Date(2026, 1, 17, 0, 0, 0); // months are 0-indexed: 1 = February

  const els = {
    weeks: document.getElementById('weeks'),
    days: document.getElementById('days'),
    hours: document.getElementById('hours'),
    minutes: document.getElementById('minutes'),
    seconds: document.getElementById('seconds'),
    celebrate: document.getElementById('celebrate')
  };

  function pad(n){return String(n).padStart(2,'0');}

  function update(){
    const now = new Date();
    let diff = target.getTime() - now.getTime();

    if(diff <= 0){
      // reached or passed
      els.days.textContent = '00';
      els.hours.textContent = '00';
      els.minutes.textContent = '00';
      els.seconds.textContent = '00';
      els.celebrate.style.display = 'block';
      // stop interval
      clearInterval(intervalId);
      return;
    }

  const sec = Math.floor(diff/1000) % 60;
  const min = Math.floor(diff/1000/60) % 60;
  const hrs = Math.floor(diff/1000/60/60) % 24;
  const totalDays = Math.floor(diff/1000/60/60/24);

  // compute weeks and leftover days
  const weeks = Math.floor(totalDays / 7);
  const days = totalDays % 7;

  // update with subtle animation on change
  setIfChanged(els.weeks, String(weeks));
  setIfChanged(els.days, String(days));
    setIfChanged(els.hours, pad(hrs));
    setIfChanged(els.minutes, pad(min));
    setIfChanged(els.seconds, pad(sec));
  }

  function setIfChanged(el, value){
    if(el.textContent !== value){
      el.textContent = value;
      el.classList.remove('pulse');
      // force reflow for restarting animation
      void el.offsetWidth;
      el.classList.add('pulse');
    }
  }

  // initial update
  update();
  const intervalId = setInterval(update, 1000);
})();
