
function editEtichete(adresa) {
    const modal = document.getElementById('eticheteModal');
    modal.innerHTML = '';
    modal.style.display = 'block';
  
    const form = document.createElement('form');
    form.innerHTML = `<h3>Etichete pentru: ${adresa}</h3>`;
  
    const selectCategorie = document.createElement('select');
    categorii.categorie.forEach(cat => {
      const opt = document.createElement('option');
      opt.value = cat;
      opt.textContent = cat;
      selectCategorie.appendChild(opt);
    });
  
    const selectDomeniu = document.createElement('select');
    categorii.domeniu.forEach(dom => {
      const opt = document.createElement('option');
      opt.value = dom;
      opt.textContent = dom;
      selectDomeniu.appendChild(opt);
    });
  
    const eticheteList = document.createElement('ul');
    const current = leads[adresa] || [];
    current.forEach(e => {
      const li = document.createElement('li');
      li.textContent = e;
      eticheteList.appendChild(li);
    });
  
    const btnAdd = document.createElement('button');
    btnAdd.textContent = 'Adaugă etichetă';
    btnAdd.type = 'button';
    btnAdd.onclick = () => {
      const eticheta = `${selectCategorie.value}-${selectDomeniu.value}`;
      const li = document.createElement('li');
      li.textContent = eticheta;
      eticheteList.appendChild(li);
    };
  
    const btnSave = document.createElement('button');
    btnSave.textContent = 'Salvează';
    btnSave.type = 'submit';
  
    form.append(selectCategorie, selectDomeniu, btnAdd, eticheteList, btnSave);
    modal.appendChild(form);
  
    form.onsubmit = async (e) => {
      e.preventDefault();
      const etichete = Array.from(eticheteList.children).map(li => li.textContent);
      await fetch('/leads', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adresa, etichete })
      });
      leads[adresa] = etichete;
      modal.style.display = 'none';
      initTable(proprietati, leads);
    };
  }
  