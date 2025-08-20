function initFilter(data) {
    const select = document.getElementById('filtruOras');
    const orase = [...new Set(data.map(p => p.oras))].sort();
  
    orase.forEach(oras => {
      const opt = document.createElement('option');
      opt.value = oras;
      opt.textContent = oras;
      select.appendChild(opt);
    });
  
    select.addEventListener('change', () => {
      const val = select.value;
      const filtrate = val ? proprietati.filter(p => p.oras === val) : proprietati;
      initTable(filtrate, leads);
      updateMap(filtrate, coordonate);
    });
  }
  