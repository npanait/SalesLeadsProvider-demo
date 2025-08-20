document.getElementById('uploadForm').addEventListener('submit', async e => {
    e.preventDefault();
    const formData = new FormData(e.target);
    const res = await fetch('/upload', { method: 'POST', body: formData });
    const msg = await res.text();
    document.getElementById('uploadStatus').textContent = msg;
    if (msg.includes('✅')) init();
  });
  