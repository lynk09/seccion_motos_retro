 let totalRodadas = 0;
  const marcador = document.getElementById('contador-rodadas');
  const botonesRodar = document.querySelectorAll('.boton-rodar');
  const corazones = document.querySelectorAll('.icono-favorito');

  botonesRodar.forEach(boton => {
    boton.addEventListener('click', () => {
      totalRodadas++;
      marcador.textContent = `Rodadas (${totalRodadas})`;

      marcador.classList.remove('salto-marcador');
      void marcador.offsetWidth;
      marcador.classList.add('salto-marcador');

      const motico = document.createElement('span');
      motico.className = 'motico-animada';
      motico.textContent = '🏍️ +1';
      boton.appendChild(motico);

      setTimeout(() => {
        motico.remove();
      }, 1000);
    });
  });

  corazones.forEach(corazon => {
    corazon.addEventListener('click', () => {
      corazon.classList.toggle('activo');
      corazon.textContent = corazon.classList.contains('activo') ? '♥' : '♡';
    });
  });