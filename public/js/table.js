function initTable(proprietati, leads, categorii) {
    const tbody = document.querySelector('#tabel tbody');
    tbody.innerHTML = '';
  
    proprietati.forEach((p, idx) => {
      const adresa = `${p.oras}, ${p.strada}, Nr. ${p.numar}`;
      const etichete = leads[adresa] || [];
  
      const tr = document.createElement('tr');
      tr.innerHTML = `
        <td>${p.oras}</td>
        <td>${p.strada}</td>
        <td>${p.numar}</td>
        <td>${p['descriere lucrare']}</td>
        <td>${p['data autorizatie']}</td>
        <td>${p['nume solicitant']}</td>
        <td>${etichete.join(', ')}</td>
        <td><button onclick="editEtichete('${adresa}')">✏️</button></td>
      `;
      tbody.appendChild(tr);
    });
  }
  