let proprietati = [], coordonate = {}, categorii = {}, leads = {};

document.addEventListener('DOMContentLoaded', async () => {
  try {
    const [p, c, cat, l] = await Promise.all([
      fetch('/proprietati').then(r => r.ok ? r.json() : Promise.reject('proprietati')),
      fetch('/coordonate').then(r => r.ok ? r.json() : Promise.reject('coordonate')),
      fetch('/categorii_domenii').then(r => r.ok ? r.json() : Promise.reject('categorii_domenii')),
      fetch('/leads').then(r => r.ok ? r.json() : Promise.reject('leads'))
    ]);

    if (!Array.isArray(p)) throw new Error("Datele din /proprietati nu sunt un array valid");

    // Salvăm datele în variabile globale
    proprietati = p;
    coordonate = c;
    categorii = cat;
    leads = l;

    // Inițializăm componentele
    initFilter(proprietati);
    initTable(proprietati, leads);
    initMap(proprietati, coordonate);
  } catch (err) {
    console.error("Eroare la încărcarea datelor:", err);
    alert(`A apărut o problemă la încărcarea datelor: ${err}`);
  }
});
