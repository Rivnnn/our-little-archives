/*
 * ============================================================
 *  OUR LITTLE ARCHIVES — data cerita
 *  Edit teks di sini. 1 objek = 1 scene = 1 halaman/spread.
 *  - text   : pisahkan paragraf dengan baris kosong
 *  - image  : stiker utama (halaman kiri)
 *  - accent : stiker pendamping kecil (opsional)
 *  - layout : "center" | "split" | "letter"
 *  Semua gambar ada di assets/images/*.webp
 * ============================================================
 */
export const BOOK_CONFIG = {
  musicFile: "assets/audio/bgm.mp3",
  scenes: [
    {
      id: 1,
      chapter: "Prolog",
      title: "Sebuah Perjalanan yang Berharga",
      caption: "Lembar pertama dari cerita panjang kita",
      text: `Selamat datang di arsip kecil ini.

Ini bukan sekadar kumpulan gambar atau tulisan biasa, melainkan potongan ingatan dari sebuah perjalanan panjang yang sangat berharga—dari hari pertama melangkah di bangku kuliah, hingga akhirnya tiba di titik kelulusan yang membanggakan.`,
      image: "assets/images/envelope-love.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "center",
    },
    {
      id: 2,
      chapter: "Bab 01 • Awal Mula",
      title: "Pertemuan Pertama Waktu Maba",
      caption: "Kesan pertama yang sederhana tapi membekas",
      text: `Disclaimer kecil: semua cerita di dalam buku ini ditulis murni dari sudut pandangku sendiri.

Waktu pertama kali bertemu di masa maba dulu, kita sama sekali belum saling kenal. Tapi entah kenapa, saat itu ada sesuatu yang berbeda pada dirimu—sesuatu yang sederhana, namun diam-diam meninggalkan perasaan hangat.`,
      image: "assets/images/maba.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 3,
      chapter: "Bab 02 • Kebetulan",
      title: "Berawal dari Minta Save Kontak",
      caption: "Obrolan pertama soal tugas & LMS",
      text: `Tanpa sengaja, waktu itu aku meminta save kontak ke teman-teman maba. Aku benar-benar tidak tahu siapa yang sedang aku chat saat itu.

Ternyata, orang di balik layar itu adalah sosok yang sama yang pernah membuat perasaan hangat waktu pertemuan maba. Dari obrolan singkat soal tugas dan LMS, kita pun mulai sering bertukar pesan.`,
      image: "assets/images/chatting.webp",
      accent: "assets/images/envelope-love.webp",
      layout: "split",
    },
    {
      id: 4,
      chapter: "Bab 03 • Saling Bantu",
      title: "Menyelesaikan Tugas Bersama",
      caption: "Selalu senang hati ikut membantu",
      text: `Hari-hari kuliah mulai berjalan, dan satu per satu tugas mulai berdatangan sampai sering bikin kamu kepusingan.

Di momen-momen itu, aku selalu senang hati setiap kali bisa ikut membantu mengurai hal-hal yang bikin kamu bingung.`,
      image: "assets/images/it-study-pink.webp",
      accent: "assets/images/sticker-stats.webp",
      layout: "split",
    },
    {
      id: 5,
      chapter: "Bab 04 • Lupa Waktu",
      title: "Obrolan Sampai Mall Hampir Tutup",
      caption: "Waktu berjalan terlalu cepat saat bercerita",
      text: `Lalu tibalah waktu di mana kita bermain di sebuah mall. Awalnya hanya pertemuan biasa, tapi obrolan kita mengalir begitu saja.

Kita berbincang panjang lebar hingga benar-benar lupa waktu, sampai tidak sadar lampu dan toko-toko di mall itu sudah bersiap untuk tutup.`,
      image: "assets/images/makan.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 6,
      chapter: "Bab 05 • Tujuan",
      title: "Cerita Panjang & Komitmen Baik",
      caption: "Saling memahami tujuan masing-masing",
      text: `Di hari itu juga, kita bercerita panjang lebar tentang apa sebenarnya tujuan kita masing-masing ke depan.

Dari obrolan jujur itu, kita sepakat untuk terus menjaga hubungan dengan baik dan saling mendukung langkah satu sama lain.`,
      image: "assets/images/sticker-stats.webp",
      accent: "assets/images/envelope-love.webp",
      layout: "split",
    },
    {
      id: 7,
      chapter: "Bab 06 • Layar Lebar",
      title: "Film-Film Seru Sebagai Alasan Bertemu",
      caption: "Alasan klasik yang selalu berhasil",
      text: `Setelah itu, kita banyak menonton film-film seru bersama agar bisa bertemu langsung.

Hahaha, entah kenapa rasanya waktu itu memang hanya film yang selalu berhasil jadi alasan paling pas buat mempertemukan kita.`,
      image: "assets/images/film.webp",
      accent: "assets/images/balloon-date-pink.webp",
      layout: "split",
    },
    {
      id: 8,
      chapter: "Bab 07 • Ruang Cerita",
      title: "Mendengarkan Setiap Ceritamu",
      caption: "Setiap cerita darimu selalu menarik untuk disimak",
      text: `Ada banyak momen di mana kamu bercerita tentang semuanya—tentang hari-harimu, keluh kesahmu, dan apa saja yang sedang terjadi.

Dan sejujurnya, aku selalu sangat suka setiap kali mendengarkan apa pun yang kamu ceritakan.`,
      image: "assets/images/memories-frame.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 9,
      chapter: "Bab 08 • Tiga Tahun",
      title: "Bersyukur di Dalam Prosesnya",
      caption: "Tiga tahun yang penuh cerita naik dan turun",
      text: `Tiga tahun saling mengenal tentu bukan waktu yang sebentar. Ada banyak fase naik dan turun yang terjadi di sepanjang jalan.

Meski begitu, aku selalu merasa sangat bersyukur karena pernah diberi kesempatan untuk ada di dalam proses perjalananmu.`,
      image: "assets/images/balloon-date-pink.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 10,
      chapter: "Bab 09 • Lepas Penat",
      title: "Tertawa Seperti Anak Kecil",
      caption: "Melupakan sejenak semua penat",
      text: `Di sela-sela kesibukan dan berbagai hal yang melelahkan, ada saatnya kita kembali bermain bersama.

Momen di mana kita melupakan sejenak semua beban pikiran, dan bersenang-senang lepas seperti kembali menjadi anak kecil.`,
      image: "assets/images/playlist.webp",
      accent: "assets/images/balloon-date-pink.webp",
      layout: "split",
    },
    {
      id: 11,
      chapter: "Bab 10 • Rasa Cemas",
      title: "Saat Kamu Mengalami Kendala di Jalan",
      caption: "Doa agar kamu selalu baik-baik saja",
      text: `Tidak semua hari berjalan mulus. Ada waktu di mana aku merasa sangat khawatir dan berat hati saat tahu kamu mengalami banyak kejadian yang tidak mengenakan di jalan.

Rasanya ikut sedih setiap kali mendengar kabar itu, dan selalu berharap kamu selalu dalam lindungan dan baik-baik saja.`,
      image: "assets/images/envelope-love.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 12,
      chapter: "Bab 11 • Timezone",
      title: "Dari Panik Jadi Pengalaman Seru",
      caption: "Panik sebentar, serunya berkali-kali lipat",
      text: `Salah satu momen yang paling aku ingat adalah saat kita bermain di Timezone bersama-sama.

Sebelumnya sempat ada kendala yang bikin panik, hahaha. Tapi alhamdulillah, setelah itu kita malah bisa mencoba banyak hal baru yang sangat menyenangkan.`,
      image: "assets/images/timezone.webp",
      accent: "assets/images/balloon-date-pink.webp",
      layout: "split",
    },
    {
      id: 13,
      chapter: "Bab 12 • Semester 5",
      title: "Melangkah ke Dunia Magang",
      caption: "Tumbuh menjadi jauh lebih tangguh",
      text: `Memasuki semester 5, kamu mulai menjalani masa magang. Dari jauh aku ikut merasa sangat bangga melihat setiap proses yang kamu lalui.

Banyak cerita baru dari tempat magangmu yang perlahan membentukmu menjadi pribadi yang jauh lebih tangguh dan lebih baik lagi.`,
      image: "assets/images/akutansi-pink.webp",
      accent: "assets/images/sticker-stats.webp",
      layout: "split",
    },
    {
      id: 14,
      chapter: "Bab 13 • Kerja Praktek",
      title: "Malam-Malam Overthinking Laporan KP",
      caption: "Satu fase berat yang berhasil kamu taklukkan",
      text: `Tibalah di fase krusial pembuatan laporan Kerja Praktek. Pasti setiap malam kepala penuh pikiran dan overthinking, bukan?

Banyak sekali kendala dan hal-hal yang ditakutkan saat menyusunnya. Tapi aku bersyukur bisa menemanimu melewati fase itu, dan alhamdulillah semuanya berhasil kamu tuntaskan.`,
      image: "assets/images/kertas.webp",
      accent: "assets/images/it-study-pink.webp",
      layout: "split",
    },
    {
      id: 15,
      chapter: "Bab 14 • Semester Akhir",
      title: "Perjuangan Revisi Tanpa Henti",
      caption: "Bolak-balik revisi tanpa kenal lelah",
      text: `Tidak lama dari itu, kamu menginjak semester terakhir di prodimu. Fase yang jauh lebih berat, tapi kamu benar-benar hebat bisa melewatinya.

Mulai dari tumpukan masalah laporan hingga proses bimbingan yang mengharuskanmu bolak-balik revisi tanpa kenal lelah.`,
      image: "assets/images/sticker-it-grind.webp",
      accent: "assets/images/kertas.webp",
      layout: "split",
    },
    {
      id: 16,
      chapter: "Bab 15 • Menjelang Sidang",
      title: "Mengejar Tanda Tangan & Sidang Dadakan",
      caption: "Perjuangan di balik jadwal sidang yang mendadak",
      text: `Banyak sekali hal terjadi saat masa bimbingan—entah harus bolak-balik ke kampus maupun ke rumah dosen pembimbing demi meminta tanda tangan.

Setelah melewati berbagai hal yang memberatkan itu, akhirnya kamu bisa melanjutkan ke tahap sidang dengan proses jadwal yang benar-benar dadakan.`,
      image: "assets/images/kertas.webp",
      accent: "assets/images/akutansi-pink.webp",
      layout: "split",
    },
    {
      id: 17,
      chapter: "Bab 16 • Melawan Ragu",
      title: "Menemani Sebelum Pintu Sidang",
      caption: "Berani maju melampaui rasa takut",
      text: `Menjelang hari itu, kamu banyak sekali overthinking. Aku sangat memahami betapa berat beban pikiranmu saat itu, dan aku bersyukur bisa hadir untuk menemani.

Hingga akhirnya, setelah sekian banyak ketakutan yang sempat menahan langkahmu, kamu berani maju dan semuanya ternyata bisa terselesaikan dengan baik.`,
      image: "assets/images/sticker-stats.webp",
      accent: "assets/images/envelope-love.webp",
      layout: "split",
    },
    {
      id: 18,
      chapter: "Bab 17 • Tuntas",
      title: "Keluar Ruangan dengan Senyum Lega",
      caption: "Dikelilingi oleh orang-orang yang tulus menyayangimu",
      text: `Aku merasa sangat bangga sekali ketika kamu akhirnya keluar dari ruangan dan berhasil menyelesaikan sidangmu.

Aku juga turut senang melihat kamu selalu dikelilingi oleh orang-orang yang sangat baik—dari awal masa perkuliahan, sampai akhirnya tiba waktunya memakai topi toga sendiri.`,
      image: "assets/images/polaroid-pink.webp",
      accent: "assets/images/sticker-toga.webp",
      layout: "split",
    },
    {
      id: 19,
      chapter: "Bab 18 • Jeda",
      title: "Hal-Hal yang Harus Ditunda",
      caption: "Tetap mendoakan yang paling baik",
      text: `Kita pernah membicarakan banyak hal dan rencana yang sepertinya untuk saat ini harus kita tunda terlebih dahulu.

Entah harus menunda berapa lama, saat ini aku hanya bisa terus mendoakan yang paling baik untuk setiap langkahmu.`,
      image: "assets/images/envelope-love.webp",
      accent: "assets/images/decorations-pink.webp",
      layout: "split",
    },
    {
      id: 20,
      chapter: "Bab 19 • Hari Kelulusan",
      title: "Dikelilingi Kebahagiaan & Hadiah",
      caption: "Rayakan setiap langkah yang sudah kamu tempuh",
      text: `Dan hari yang ditunggu itu akhirnya tiba. Kamu berdiri dengan penuh kebanggaan memegang tanda kelulusan yang sudah kamu perjuangkan mati-matian, dikelilingi banyak hadiah dan senyum hangat dari teman-temanmu.`,
      image: "assets/images/bouquet-pink.webp",
      accent: "assets/images/sticker-bouquet.webp",
      layout: "split",
    },
    {
      id: 21,
      chapter: "Epilog • Pesan Penutup",
      title: "Happy Graduation, untuk Kamu",
      caption: "Selamat atas gelar dan kelulusanmu!",
      graduationGreeting: "Happy Graduation! 🎓",
      text: `Aku bersyukur bisa mengikuti dan hadir saat proses awal kamu kuliah hingga lulus dengan bangga. Banyak hal yang tidak bisa aku ceritakan betapa aku sangat bangga dan bersyukur bisa mengenal kamu sampai saat ini.

Dan maaf apabila kita sudah di jarak yang benar-benar memiliki tujuannya masing-masing, dan aku jahat membicarakan ini kalau aku masih terus berdoa tujuannya masih tentang kamu.

Mari kita berproses lebih baik lagi, gapai apa yang benar-benar kita inginkan dan bisa kita banggakan untuk orang tua kita masing-masing. Terima kasih sudah ada di proses hidup ini.`,
      image: "assets/images/r-toga.webp",
      accent: "assets/images/sticker-toga.webp",
      layout: "letter",
      confetti: true,
    },
  ],
};
