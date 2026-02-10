document.addEventListener('DOMContentLoaded', function(){
  const skillFills = document.querySelectorAll('.skill-fill');
  const projectCards = document.querySelectorAll('.project-card');
  const container = document.querySelector('.container');

  // animar preenchimento das barras de habilidade e contagem numérica suave
  skillFills.forEach((el, i) => {
    const target = Number(el.getAttribute('data-target') || el.dataset.target || 0);
    const percentEl = el.closest('.skill').querySelector('.skill-percent');
    const duration = 900; // ms
    setTimeout(()=>{
      // anima largura
      el.style.transition = `width ${duration}ms cubic-bezier(.2,.9,.3,1)`;
      el.style.width = target + '%';

      // anima contador
      if (percentEl){
        let start = null;
        const from = 0;
        function step(ts){
          if (!start) start = ts;
          const progress = Math.min((ts - start) / duration, 1);
          const current = Math.floor(from + (target - from) * progress);
          percentEl.textContent = current + '%';
          if (progress < 1) requestAnimationFrame(step);
          else percentEl.textContent = target + '%';
        }
        requestAnimationFrame(step);
      }
    }, 300 + i * 220);
  });

  // revelar project cards com stagger
  projectCards.forEach((p, i) => setTimeout(()=> p.classList.add('show'), 600 + i * 220));

  // entrada suave do container
  if (container) setTimeout(()=> container.classList.add('loaded'), 120);
});
