import express from 'express';
import path from 'path';
import { fileURLToPath } from 'url';
import fs from 'fs-extra';
import dotenv from 'dotenv';
import { geocodeAll } from './utils/geocode.js';

dotenv.config();
const __dirname = path.dirname(fileURLToPath(import.meta.url));
const app = express();
const PORT = 3000;

app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

const dataDir = path.join(__dirname, 'data');

// Geocodare la pornire
await geocodeAll(path.join(dataDir, 'proprietati.json'), path.join(dataDir, 'coordonate.json'), process.env.GOOGLE_MAPS_API_KEY);

// Rute API
app.get('/proprietati', async (req, res) => {
  const data = await fs.readJson(path.join(dataDir, 'proprietati.json'));
  res.json(data);
});

app.get('/coordonate', async (req, res) => {
  const data = await fs.readJson(path.join(dataDir, 'coordonate.json'));
  res.json(data);
});

app.get('/categorii_domenii', async (req, res) => {
  const data = await fs.readJson(path.join(dataDir, 'categorii_domenii.json'));
  res.json(data);
});

app.get('/leads', async (req, res) => {
  const data = await fs.readJson(path.join(dataDir, 'leads_per_proprietate.json'));
  res.json(data);
});

// app.use('/etichete', require('./routes/etichete'));


app.post('/leads', async (req, res) => {
  const { adresa, etichete } = req.body;
  const leadsPath = path.join(dataDir, 'leads_per_proprietate.json');
  const leads = await fs.readJson(leadsPath);
  leads[adresa] = etichete;
  await fs.writeJson(leadsPath, leads, { spaces: 2 });
  res.send('✅ Etichete salvate');
});

app.listen(PORT, () => {
  console.log(`✅ Server pornit pe http://localhost:${PORT}`);
});
