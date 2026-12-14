/* main.js - JavaScript murni: variabel, array, fungsi, percabangan, perulangan, DOM, event */
(function () {
  'use strict';

  const KUNCI = 'helpdesk_laporan';
  let laporan = []; // array penampung semua laporan
  const byId = (id) => document.getElementById(id);
  const urutStatus = ['Menunggu', 'Diproses', 'Selesai'];

  // ---------- Penyimpanan (localStorage) ----------
  function simpan() { localStorage.setItem(KUNCI, JSON.stringify(laporan)); }

  function muat() {
    try { laporan = JSON.parse(localStorage.getItem(KUNCI)) || []; } catch (e) { laporan = []; }
    if (laporan.length === 0) { // data contoh agar tabel tidak kosong saat pertama dibuka
      laporan = [
        { id: 1, nama: 'Siti Aminah', nim: '2023010001', email: 'siti@email.com', telepon: '081234567890', kategori: 'Fasilitas & Sarana', tanggal: '2026-11-03', prioritas: 'Sedang', judul: 'AC ruang SB.607 tidak dingin', deskripsi: 'AC di ruang SB.607 tidak dingin sejak Senin sehingga kelas terasa panas.', status: 'Diproses' },
        { id: 2, nama: 'Rizky Pratama', nim: '2023010002', email: 'rizky@email.com', telepon: '082187654321', kategori: 'Layanan Online & IT', tanggal: '2026-11-05', prioritas: 'Tinggi', judul: 'Tidak bisa login portal akademik', deskripsi: 'Login portal akademik selalu gagal padahal kata sandi sudah benar.', status: 'Menunggu' }
      ];
      simpan();
    }
  }

  // ---------- Notifikasi ----------
  let timerNotif;
  function notif(pesan, galat) {
    const el = byId('notif');
    el.textContent = pesan;
    el.className = galat ? 'err' : '';
    el.style.display = 'block';
    clearTimeout(timerNotif);
    timerNotif = setTimeout(() => { el.style.display = 'none'; }, 3500);
  }

  // ---------- Validasi ----------
  function validasi(d) {
    const e = {};
    const hariIni = new Date().toISOString().slice(0, 10);
    const telBersih = d.telepon.replace(/[\s-]/g, '');

    if (d.nama === '') e.nama = 'Nama wajib diisi.';
    else if (d.nama.length < 3) e.nama = 'Nama minimal 3 karakter.';
    else if (!/^[A-Za-z\s.'-]+$/.test(d.nama)) e.nama = 'Nama hanya boleh berisi huruf dan spasi.';

    if (d.nim === '') e.nim = 'NIM wajib diisi.';
    else if (!/^\d{8,12}$/.test(d.nim)) e.nim = 'NIM harus berupa 8 sampai 12 digit angka.';

    if (d.email === '') e.email = 'Email wajib diisi.';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(d.email)) e.email = 'Format email tidak valid. Contoh: nama@email.com';

    if (d.telepon === '') e.telepon = 'Nomor telepon wajib diisi.';
    else if (!/^(\+62|62|0)8[1-9][0-9]{7,10}$/.test(telBersih)) e.telepon = 'Gunakan nomor seluler Indonesia, diawali 08 atau +62 (total 10-13 digit).';

    if (d.kategori === '') e.kategori = 'Pilih salah satu kategori masalah.';

    if (d.tanggal === '') e.tanggal = 'Tanggal kejadian wajib diisi.';
    else if (d.tanggal > hariIni) e.tanggal = 'Tanggal kejadian tidak boleh melewati hari ini.';

    if (!d.prioritas) e.prioritas = 'Pilih tingkat prioritas.';

    if (d.judul === '') e.judul = 'Judul laporan wajib diisi.';
    else if (d.judul.length < 5) e.judul = 'Judul minimal 5 karakter.';

    if (d.deskripsi === '') e.deskripsi = 'Deskripsi wajib diisi.';
    else if (d.deskripsi.length < 20) e.deskripsi = 'Deskripsi minimal 20 karakter (saat ini ' + d.deskripsi.length + ').';

    return e;
  }

  const daftarField = ['nama', 'nim', 'email', 'telepon', 'kategori', 'tanggal', 'prioritas', 'judul', 'deskripsi'];

  function bersihkanError() {
    for (const f of daftarField) {
      const p = byId('err-' + f);
      if (p) { p.textContent = ''; if (p.closest('.field')) p.closest('.field').classList.remove('invalid'); }
    }
  }

  function tampilkanError(errors) {
    let pertama = null;
    for (const f of daftarField) {
      if (!errors[f]) continue; // lewati field yang valid
      byId('err-' + f).textContent = errors[f];
      byId('err-' + f).closest('.field').classList.add('invalid');
      if (!pertama) pertama = f;
    }
    if (pertama) {
      const el = document.querySelector('[name="' + pertama + '"]');
      if (el) el.focus();
    }
  }

  // ---------- Submit formulir ----------
  function ambilData(form) {
    const pr = form.querySelector('input[name="prioritas"]:checked');
    return {
      nama: form.nama.value.trim(), nim: form.nim.value.trim(), email: form.email.value.trim(),
      telepon: form.telepon.value.trim(), kategori: form.kategori.value, tanggal: form.tanggal.value,
      prioritas: pr ? pr.value : '', judul: form.judul.value.trim(), deskripsi: form.deskripsi.value.trim()
    };
  }

  function nomorBaru() {
    let maks = 0;
    for (const l of laporan) { if (l.id > maks) maks = l.id; }
    return maks + 1;
  }

  function tangani(ev) {
    ev.preventDefault();
    bersihkanError();
    const data = ambilData(ev.target);
    const errors = validasi(data);
    if (Object.keys(errors).length > 0) {
      tampilkanError(errors);
      notif('Formulir belum benar. Periksa ' + Object.keys(errors).length + ' kolom yang ditandai.', true);
      return;
    }
    data.id = nomorBaru();
    data.status = 'Menunggu';
    laporan.push(data);
    simpan();
    render();
    ev.target.reset();
    byId('hitungKarakter').textContent = '0/500 karakter';
    notif('Pengaduan terkirim dengan nomor tiket ' + formatTiket(data.id) + '.');
    byId('laporan').scrollIntoView({ behavior: 'smooth' });
  }

  // ---------- Tampilan data ----------
  function formatTiket(id) { return 'LP-' + String(id).padStart(3, '0'); }

  function formatTanggal(iso) {
    const b = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
    const p = iso.split('-');
    return parseInt(p[2], 10) + ' ' + b[parseInt(p[1], 10) - 1] + ' ' + p[0];
  }

  function hitungStatistik() {
    let m = 0, p = 0, s = 0;
    for (const l of laporan) {
      switch (l.status) {
        case 'Menunggu': m++; break;
        case 'Diproses': p++; break;
        case 'Selesai': s++; break;
      }
    }
    byId('statTotal').textContent = laporan.length;
    byId('statMenunggu').textContent = m;
    byId('statProses').textContent = p;
    byId('statSelesai').textContent = s;
  }

  function sel(teks, kelas) {
    const td = document.createElement('td');
    td.textContent = teks;
    if (kelas) td.className = kelas;
    return td;
  }

  function render() {
    const tbody = byId('tabelLaporan');
    const kata = byId('cari').value.trim().toLowerCase();
    const kat = byId('filterKategori').value;
    tbody.innerHTML = '';
    let tampil = 0;

    for (const l of laporan) {
      if (kat !== '' && l.kategori !== kat) continue;
      const gabung = (l.nama + ' ' + l.nim + ' ' + l.judul).toLowerCase();
      if (kata !== '' && gabung.indexOf(kata) === -1) continue;

      const tr = document.createElement('tr');
      tr.setAttribute('data-id', l.id);
      tr.appendChild(sel(formatTiket(l.id)));

      const tdP = sel(l.nama); const sm = document.createElement('small'); sm.textContent = l.nim + ' | ' + l.telepon;
      tdP.appendChild(sm); tr.appendChild(tdP);

      tr.appendChild(sel(l.kategori));

      const tdL = sel(l.judul); const sm2 = document.createElement('small');
      sm2.textContent = formatTanggal(l.tanggal) + ' - ' + l.deskripsi; tdL.appendChild(sm2); tr.appendChild(tdL);

      tr.appendChild(sel(l.prioritas, l.prioritas === 'Tinggi' ? 'prio-tinggi' : ''));

      const tdS = document.createElement('td');
      const bs = document.createElement('button');
      bs.type = 'button'; bs.className = 'badge btn-status ' + l.status.toLowerCase();
      bs.style.border = '0'; bs.style.cursor = 'pointer';
      bs.setAttribute('data-id', l.id); bs.title = 'Klik untuk mengubah status'; bs.textContent = l.status;
      tdS.appendChild(bs); tr.appendChild(tdS);

      const tdA = document.createElement('td');
      const bh = document.createElement('button');
      bh.type = 'button'; bh.className = 'btn small danger btn-hapus';
      bh.setAttribute('data-id', l.id); bh.textContent = 'Hapus';
      tdA.appendChild(bh); tr.appendChild(tdA);

      tbody.appendChild(tr);
      tampil++;
    }

    if (tampil === 0) {
      const tr = document.createElement('tr'); tr.className = 'kosong';
      const td = document.createElement('td'); td.colSpan = 7;
      td.textContent = laporan.length === 0 ? 'Belum ada laporan. Buat pengaduan pertama Anda di formulir di atas.' : 'Tidak ada laporan yang cocok dengan pencarian.';
      tr.appendChild(td); tbody.appendChild(tr);
    }
    hitungStatistik();
  }

  function hapus(id) {
    let idx = -1;
    for (let i = 0; i < laporan.length; i++) {
      if (laporan[i].id === id) { idx = i; break; } // berhenti saat ketemu
    }
    if (idx === -1) return false;
    laporan.splice(idx, 1);
    simpan();
    render();
    notif('Laporan berhasil dihapus.');
    return true;
  }

  function ubahStatus(id) {
    for (const l of laporan) {
      if (l.id !== id) continue;
      l.status = urutStatus[(urutStatus.indexOf(l.status) + 1) % urutStatus.length];
      break;
    }
    simpan(); render();
  }

  // ---------- Inisialisasi & event ----------
  document.addEventListener('DOMContentLoaded', function () {
    muat();
    render();
    byId('tanggal').max = new Date().toISOString().slice(0, 10);
    byId('formPengaduan').addEventListener('submit', tangani);
    byId('formPengaduan').addEventListener('reset', bersihkanError);
    byId('tabelLaporan').addEventListener('click', function (ev) {
      const t = ev.target.closest('.btn-status');
      if (t) ubahStatus(parseInt(t.getAttribute('data-id'), 10));
    });
    byId('deskripsi').addEventListener('input', function () {
      byId('hitungKarakter').textContent = this.value.length + '/500 karakter';
    });
    byId('filterKategori').addEventListener('change', render);
  });

  // dipakai oleh jquery-features.js
  window.Pengaduan = { hapus: hapus, render: render, notif: notif };
})();
