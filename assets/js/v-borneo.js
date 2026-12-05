/* TAPIS: halaman Konteks Kalimantan (LKTI FISIP UPR 2026, Borneo Impact).
   Seluruh angka mengikuti naskah: Tabel 3, Gambar 6, Gambar 7, dan subbab Konteks Kalimantan. */
(function () {
  'use strict';
  var A = window.A, U = A.U, icon = U.icon, badge = U.badge, shell = A.shell;

  var PROV = [
    // nama, kab/kota, % Klaster 1, merchant QRIS, per 1.000 jiwa, LTKM 2025 (lokasi pelapor), salah tandai 1 sinyal, salah tandai 2-dari-3 (rho 0,4)
    ['Kalimantan Barat', 14, '71,4', '552.673', '97,0', 96, '5.526', '1.245'],
    ['Kalimantan Tengah', 14, '85,7', '397.654', '141,5', 64, '3.976', '896'],
    ['Kalimantan Selatan', 13, '61,5', '619.800', '145,0', 29, '6.197', '1.396'],
    ['Kalimantan Timur', 10, '70,0', '808.000', '199,7', 36, '8.079', '1.820'],
    ['Kalimantan Utara', 5, '80,0', '116.472', '157,4', 0, '1.165', '262']
  ];

  function bar(label, val, max, color, txt) {
    var w = Math.max(3, Math.round(val / max * 100));
    return '<div style="margin:8px 0">' +
      '<div class="small" style="display:flex;justify-content:space-between;gap:8px"><span>' + label + '</span><b class="num">' + txt + '</b></div>' +
      '<div style="height:10px;border-radius:6px;background:#E2E8F0;overflow:hidden;margin-top:4px">' +
        '<i style="display:block;height:100%;width:' + w + '%;background:' + color + ';border-radius:6px"></i>' +
      '</div></div>';
  }

  function viewKalimantan() {
    var rows = PROV.map(function (p) {
      return '<tr><td>' + p[0].replace('Kalimantan ', 'Kal. ') + '</td><td class="r num">' + p[3] + '</td><td class="r num">' + p[2] + '</td><td class="r num">' + p[6] + '</td><td class="r num">' + p[7] + '</td></tr>';
    }).join('');

    var body =
      '<div class="demo-strip">' + icon('info') +
        '<div><b>KONTEKS, BUKAN PERINGKAT RISIKO.</b> Kalimantan menjadi lokasi penerapan TAPIS. Halaman ini tidak menilai wilayah mana yang lebih berisiko judi daring.</div>' +
      '</div>' +

      '<div class="hello">' +
        '<div class="hello-eyebrow">BORNEO IMPACT &middot; LIMA PROVINSI KALIMANTAN</div>' +
        '<div class="hello-big num">56 <span>kabupaten/kota</span></div>' +
        '<div class="hello-kpis">' +
          '<div class="hk-box"><span>MERCHANT QRIS</span><b class="num">&plusmn;2,49 jt</b></div>' +
          '<div class="hk-box"><span>KLASTER 1</span><b class="num">73,2%</b></div>' +
          '<div class="hk-box"><span>LTKM 2025</span><b class="num">225</b></div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head-row"><div><span class="card-tag">TABEL 3 NASKAH</span><h3>Profil Lima Provinsi</h3></div>' + badge('hitungan') + '</div>' +
        '<div class="tblwrap mt8"><table class="tbl"><thead><tr><th>Provinsi</th><th class="r">Merchant</th><th class="r">K1 (%)</th><th class="r">1 sinyal</th><th class="r">2 dari 3</th></tr></thead><tbody>' +
          rows +
          '<tr><td><b>Kalimantan</b></td><td class="r num"><b>&plusmn;2,49 jt</b></td><td class="r num"><b>73,2</b></td><td class="r num"><b>24.943</b></td><td class="r num"><b>5.619</b></td></tr>' +
        '</tbody></table></div>' +
        A.src('K1 = porsi kab/kota di Klaster 1. 1 sinyal dan 2 dari 3 = merchant sah yang salah ditandai. BI (Laporan Perekonomian Provinsi, Agustus 2026), Antara, BPS, diolah. Periode data merchant tidak seragam. Kolom salah tandai adalah skenario: prevalensi proksi 0,0128%, sensitivitas 80%, FPR per sinyal 1%, korelasi antarsinyal 0,4.') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head-row"><div><span class="card-tag">SKENARIO SATU SIKLUS PENAPISAN</span><h3>Satu Sinyal vs Dua dari Tiga</h3></div>' + badge('asumsi') + '</div>' +
        bar('Merchant sah tertandai, satu sinyal (FPR 1%)', 24943, 24943, '#DC2626', '24.943') +
        bar('Merchant sah tertandai, dua dari tiga (korelasi 0,4)', 5619, 24943, '#EA580C', '5.619') +
        bar('Pelanggar yang diharapkan (prevalensi proksi)', 320, 24943, '#0F172A', '&plusmn;320') +
        '<p class="small mt8">Dengan satu sinyal, merchant sah yang masuk antrean sekitar 78 kali jumlah pelanggar. Aturan dua dari tiga menekan angka itu, tetapi manfaatnya bergantung pada korelasi antarsinyal.</p>' +
        '<div class="tblwrap mt8"><table class="tbl"><thead><tr><th>Korelasi antarsinyal</th><th class="r">FPR gabungan</th><th class="r">Penurunan salah tandai</th></tr></thead><tbody>' +
          '<tr><td>0 (independen)</td><td class="r num">0,030%</td><td class="r num">97,0%</td></tr>' +
          '<tr><td>0,4</td><td class="r num">0,225%</td><td class="r num">77,5%</td></tr>' +
          '<tr><td>0,6</td><td class="r num">0,422%</td><td class="r num">57,8%</td></tr>' +
        '</tbody></table></div>' +
        A.src('Perhitungan eksak normal multivariat (Gaussian copula), divalidasi Monte Carlo dua juta undian.') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head-row"><div><span class="card-tag">PEMBANDING MERCHANT</span><h3>Klaster Nasional Tidak Cukup</h3></div>' + badge('hitungan') + '</div>' +
        '<div class="reason"><span>' + badge('hitungan') + '</span><div><p><strong>41 dari 56 wilayah (73,2%)</strong> masuk Klaster 1 nasional (pertanian, perdagangan, pertambangan), sedangkan porsi nasional 56,8%. Jumlah klaster efektif Kalimantan hanya 1,69.</p></div></div>' +
        '<div class="reason"><span>' + badge('hitungan') + '</span><div><p>Klaster nasional K = 4 <strong>tidak stabil</strong>: rata-rata ARI bootstrap 0,428. Karena itu klaster nasional tidak dipakai sebagai pembanding tetap.</p></div></div>' +
        '<div class="reason"><span>' + badge('hitungan') + '</span><div><p>Klastering ulang khusus Kalimantan memisahkan <strong>40 wilayah tambang dan pertanian</strong> dari <strong>16 wilayah perkotaan dan pesisir</strong> (Jaccard 0,79 dan 0,54). Hasil ini diperlakukan sebagai hipotesis kerja.</p></div></div>' +
        '<div class="umkm-protect-box mt12">' + icon('shield') +
          '<div><b>Pembanding berlapis:</b> perkotaan/nonperkotaan, tipologi lokal per pulau, kategori usaha, lalu skala merchant. Dihitung ulang setiap triwulan.</div>' +
        '</div>' +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head-row"><div><span class="card-tag">AUDIT PROKSI</span><h3>Mengapa Tidak Ada Indeks Risiko Wilayah</h3></div>' + badge('resmi') + '</div>' +
        bar('LTKM 2025 tercatat di kantor pelapor DKI Jakarta', 97.86, 100, '#1D4ED8', '97,86%') +
        bar('LTKM 2025 di lima provinsi Kalimantan', 0.123, 100, '#0D9488', '0,123%') +
        bar('Porsi merchant QRIS Kalimantan (pembanding)', 5.6, 100, '#94A3B8', '&plusmn;5,6%') +
        '<p class="small mt8">Laporan dikirim oleh kantor pusat penyedia jasa keuangan, bukan dari lokasi transaksi (indeks Herfindahl-Hirschman 0,958). Data laporan per provinsi tidak sah dipakai untuk menyimpulkan risiko wilayah.</p>' +
        A.src('PPATK, Buletin Statistik APUPPT September 2026, Tabel 6, diolah.') +
      '</div>' +

      '<div class="card">' +
        '<div class="card-head-row"><div><span class="card-tag">LAPISAN KOMUNITAS &middot; USULAN UJI COBA</span><h3>Peran Mahasiswa Kalimantan</h3></div></div>' +
        '<div class="reason"><span class="num"><b>1</b></span><div><p><strong>Literasi modus</strong> penyalahgunaan identitas merchant dan rekening, termasuk cara melapor.</p></div></div>' +
        '<div class="reason"><span class="num"><b>2</b></span><div><p><strong>Paket bukti usaha:</strong> dokumen lokasi, nota, dan pola penjualan yang siap diajukan saat klarifikasi.</p></div></div>' +
        '<div class="reason"><span class="num"><b>3</b></span><div><p><strong>Pendampingan klarifikasi dan keberatan</strong> bagi usaha mikro yang kurang terbiasa dengan prosedur formal.</p></div></div>' +
        '<div class="reason"><span class="num"><b>4</b></span><div><p><strong>Pemantauan partisipatif:</strong> pencatatan anonim keluhan salah tandai sebagai umpan balik kalibrasi.</p></div></div>' +
        '<p class="small mt8">Usulan lokasi uji terbatas: <b>Kalimantan Tengah</b>. Kota Palangka Raya (Klaster 3, 96.581 merchant) dan Kabupaten Kotawaringin Timur (Klaster 1, 67.768 merchant) memungkinkan uji pembanding berbasis klaster dibanding pembanding nasional.</p>' +
      '</div>';

    shell('Konteks Kalimantan', 'Borneo Impact · LKTI FISIP UPR 2026', body, { back: true, nav: 'beranda' });
  }

  A.viewKalimantan = viewKalimantan;
})();
