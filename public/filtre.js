document.getElementById('filtruOras').addEventListener('input', applyFilters);
document.getElementById('filtruEticheta').addEventListener('input', applyFilters);

function applyFilters() {
  const oras = document.getElementById('filtruOras').value.toLowerCase();
  const eticheta = document.getElementById('filtruEticheta').value.toLowerCase();

  Array.from(tbody.children).forEach(tr => {
    const orasText = tr.children[0].textContent.toLowerCase();
    const eticheteText = tr.children[6].textContent.toLowerCase();
    const match = orasText.includes(oras) && eticheteText.includes(eticheta);
    tr.style.display = match ? '' : 'none';
  });
}
