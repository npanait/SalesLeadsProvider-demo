document.addEventListener('DOMContentLoaded', async () => {
  const tabel = document.getElementById('tabel-etichete');

  try {
    const etichete = await fetch('/etichete').then(r => r.json());

    tabel.innerHTML = `
      <tr>
        <th>ID</th>
        <th>Nume</th>
        <th>Acțiuni</th>
      </tr>
      ${etichete.map(e => `
        <tr data-id="${e.id}">
          <td>${e.id}</td>
          <td>${e.nume}</td>
          <td>
            <button class="sterge-btn">Șterge</button>
          </td>
        </tr>
      `).join('')}
    `;

    // Adăugăm evenimentul de ștergere
    tabel.querySelectorAll('.sterge-btn').forEach(btn => {
      btn.addEventListener('click', async () => {
        const tr = btn.closest('tr');
        const id = tr.dataset.id;

        if (confirm(`Sigur vrei să ștergi eticheta cu ID ${id}?`)) {
          const res = await fetch(`/etichete/${id}`, { method: 'DELETE' });
          if (res.ok) {
            tr.remove();
          } else {
            alert('Eroare la ștergere');
          }
        }
      });
    });
  } catch (err) {
    console.error('Eroare la încărcarea etichetelor:', err);
  }
});
