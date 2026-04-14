/* ============================================
   Askasia Kopi — JavaScript
   main.js
   ============================================ */

// ---------- SCROLL REVEAL (Fade-in) ----------
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
    }
  });
}, { threshold: 0.15 });

document.querySelectorAll('.fade-in').forEach((el) => observer.observe(el));


// ---------- MENU TABS + FILTER ----------
const tabs = document.querySelectorAll('.tab');
const items = document.querySelectorAll('.menu-item');

tabs.forEach(tab => {
  tab.addEventListener('click', () => {

    tabs.forEach(t => t.classList.remove('active'));
    tab.classList.add('active');

    const filter = tab.getAttribute('data-filter');

    items.forEach(item => {
      const category = item.getAttribute('data-category');

      if (filter === 'all' || category === filter) {
        item.style.display = 'block';
      } else {
        item.style.display = 'none';
      }
    });

  });
});


// ---------- FUNGSI CEK STATUS BUKA / TUTUP ----------
function cekStatus(jamOperasional) {
  const sekarang = new Date();
  const jamNow = sekarang.getHours();
  const menitNow = sekarang.getMinutes();

  const [buka, tutup] = jamOperasional.split(' – ');

  const [jamBuka, menitBuka] = buka.split('.').map(Number);
  const [jamTutup, menitTutup] = tutup.split('.').map(Number);

  const waktuNow = jamNow * 60 + menitNow;
  const waktuBuka = jamBuka * 60 + menitBuka;
  const waktuTutup = jamTutup * 60 + menitTutup;

  return (waktuNow >= waktuBuka && waktuNow < waktuTutup) ? 'buka' : 'tutup';
}


// ---------- JAM OPERASIONAL ----------
const hariIni = new Date().getDay();

const jadwal = [
  { label: 'Minggu', jam: '08.00 – 21.00' },
  { label: 'Senin',  jam: '07.00 – 22.00' },
  { label: 'Selasa', jam: '07.00 – 22.00' },
  { label: 'Rabu',   jam: '07.00 – 22.00' },
  { label: 'Kamis',  jam: '07.00 – 22.00' },
  { label: 'Jumat',  jam: '07.00 – 22.00' },
  { label: 'Sabtu',  jam: '08.00 – 23.00' },
];

const rows = [
  { label: 'Senin',  jam: '07.00 – 22.00', days: [1] },
  { label: 'Selasa', jam: '07.00 – 22.00', days: [2] },
  { label: 'Rabu',   jam: '07.00 – 22.00', days: [3] },
  { label: 'Kamis',  jam: '07.00 – 22.00', days: [4] },
  { label: 'Jumat',  jam: '07.00 – 22.00', days: [5] },
  { label: 'Sabtu',  jam: '08.00 – 23.00', days: [6] },
  { label: 'Minggu', jam: '08.00 – 21.00', days: [0] },
];

const table = document.querySelector('.hours-table');

if (table) {
  table.innerHTML = '';

  rows.forEach((row) => {
    const isToday = row.days.includes(hariIni);
    const namaHari = jadwal[hariIni].label;

    const tr = document.createElement('tr');

    const tdLabel = document.createElement('td');
    tdLabel.textContent = isToday
      ? `${row.label} (Hari ini)`
      : row.label;

    if (isToday) tdLabel.classList.add('today');

    const tdJam = document.createElement('td');

    if (isToday) {
      const status = cekStatus(row.jam);

      if (status === 'buka') {
        tdJam.textContent = `${row.jam} ✦ Buka`;
        tdJam.classList.add('open');
      } else {
        tdJam.textContent = `${row.jam} ✦ Tutup`;
        tdJam.classList.add('closed');
      }

    } else {
      tdJam.textContent = row.jam;
    }

    if (isToday) tdJam.classList.add('today');

    tr.appendChild(tdLabel);
    tr.appendChild(tdJam);
    table.appendChild(tr);
  });
}