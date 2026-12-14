/* jquery-features.js - jQuery: selector, manipulasi, event, efek, AJAX */
$(function () {
  'use strict';

  // ---- Menu mobile (efek slideToggle + event click) ----
  $('#menuToggle').click(function () { $('#mainNav').slideToggle(200); });
  $('#mainNav a').click(function () { if ($(window).width() < 761) $('#mainNav').slideUp(150); });

  // ---- Efek fokus pada kolom formulir (event focus & blur) ----
  $('#formPengaduan').find('input, select, textarea')
    .on('focus', function () { $(this).closest('.field').addClass('fokus'); })
    .on('blur', function () { $(this).closest('.field').removeClass('fokus'); });

  // ---- Pencarian laporan (event keyup) ----
  $('#cari').keyup(function () { window.Pengaduan.render(); });

  // ---- Hapus laporan: event .on() delegasi untuk elemen dinamis ----
  $('#tabelLaporan').on('click', '.btn-hapus', function () {
    const id = parseInt($(this).data('id'), 10);
    const $baris = $(this).closest('tr');
    if (!confirm('Hapus laporan ' + $baris.find('td:first').text() + '?')) return;
    $baris.fadeOut(300, function () {
      $(this).remove();            // hapus elemen baris
      window.Pengaduan.hapus(id);  // hapus dari array + simpan + render ulang
    });
  });

  // ---- AJAX 1: kategori dari data/kategori.json ----
  const kategoriCadangan = ['Fasilitas & Sarana', 'Akademik', 'Keuangan', 'Layanan Online & IT', 'Keamanan & Ketertiban', 'Lainnya'];

  function isiOpsiKategori(namaList) {
    $.each(namaList, function (i, nama) {
      $('#kategori-form, #filterKategori').append($('<option>').val(nama).text(nama));
    });
  }

  $.ajax({ url: 'data/kategori.json', method: 'GET', dataType: 'json' })
    .done(function (data) {
      const $wadah = $('#daftarKategori');
      const nama = [];
      $.each(data, function (i, k) {
        nama.push(k.nama);
        $wadah.append(
          '<article class="kartu" data-nama="' + k.nama + '">' +
            '<div class="ikon" aria-hidden="true">' + k.ikon + '</div>' +
            '<h3>' + k.nama + '</h3><p>' + k.deskripsi + '</p>' +
            '<p><small>Estimasi respons: <b>' + k.respon + '</b></small></p>' +
            '<div class="contoh"><b>Contoh:</b> ' + k.contoh + '</div>' +
            '<button type="button" class="btn small btn-pilih">Laporkan masalah ini</button>' +
          '</article>');
      });
      isiOpsiKategori(nama);
      $('#pesanKategori').removeClass('err').addClass('ok').text('Berhasil memuat ' + data.length + ' kategori dari data/kategori.json.').delay(2500).fadeOut(400);
    })
    .fail(function (xhr, status) {
      isiOpsiKategori(kategoriCadangan);
      $('#pesanKategori').removeClass('ok').addClass('err').html('Gagal memuat kategori (' + status + '). Jalankan website lewat server lokal (misalnya Live Server) atau GitHub Pages, bukan dengan membuka file langsung.');
    });

  // Efek kartu: mouseenter / mouseleave / click (delegasi)
  $('#daftarKategori')
    .on('mouseenter', '.kartu', function () { $(this).addClass('aktif').find('.contoh').stop(true, true).slideDown(150); })
    .on('mouseleave', '.kartu', function () { $(this).removeClass('aktif').find('.contoh').stop(true, true).slideUp(150); })
    .on('click', '.kartu', function () { $(this).find('.contoh').slideToggle(150); })
    .on('click', '.btn-pilih', function (e) {
      e.stopPropagation();
      $('#kategori-form').val($(this).closest('.kartu').data('nama'));
      document.getElementById('form').scrollIntoView({ behavior: 'smooth' });
      $('#judul').focus();
    });

  // ---- AJAX 2: FAQ dari data/faq.json menggunakan $.get ----
  $.get('data/faq.json', function (data) {
    const $faq = $('#daftarFaq');
    $.each(data, function (i, f) {
      $faq.append(
        $('<div class="faq-item">').append(
          $('<button type="button" class="faq-q">').text(f.tanya),
          $('<div class="faq-a">').text(f.jawab)
        ));
    });
    $('#pesanFaq').removeClass('err').addClass('ok').text('Berhasil memuat ' + data.length + ' pertanyaan.').delay(2500).fadeOut(400);
  }, 'json').fail(function () {
    $('#pesanFaq').addClass('err').text('Gagal memuat bantuan. Pastikan file data/faq.json tersedia dan website dibuka lewat server.');
  });

  $('#daftarFaq').on('click', '.faq-q', function () { $(this).next('.faq-a').slideToggle(200); });

  // ---- Penghitung karakter & tombol reset memakai .text() dan .val() ----
  $('#deskripsi').keyup(function () {
    const n = $(this).val().length;
    $('#hitungKarakter').text(n + '/500 karakter').css('color', n > 0 && n < 20 ? '#b3261e' : '');
  });
  $('#btnReset').click(function () { $('#hitungKarakter').text('0/500 karakter'); });
});
