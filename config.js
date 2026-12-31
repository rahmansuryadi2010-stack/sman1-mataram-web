window.SCHOOL_CONFIG = {
  school: {
    name: "SMA Negeri 1 Mataram",
    badge: "Kohort & Komunitas Akademik",
    tagline: "Ruang pembinaan sains, kepemimpinan siswa, dan kolaborasi riset di Mataram, Lombok.",
    about: "SMA Negeri 1 Mataram mendukung pengembangan prestasi akademik, olimpiade sains, serta tata kelola organisasi siswa yang terstruktur.",
    address: "Jl. Pendidikan, Mataram, Lombok, Nusa Tenggara Barat",
    hours: "Layanan informasi: Senin–Jumat, 07.30–15.00 WITA"
  },
  stats: [
    { value: "10", label: "Bidang OSN HEROES (termasuk AI)" },
    { value: "4+", label: "Fasilitas Utama Kampus" },
    { value: "Helix", label: "Kohort HEROES 2026/2027" },
    { value: "MPK", label: "Sinergi Organisasi Siswa" }
  ],
  facilities: [
    { title: "Aula Rinjani", desc: "Pusat kegiatan akademik, seminar, dan agenda besar sekolah." },
    { title: "Laboratorium Komputer", desc: "Fasilitas komputasi, simulasi, dan pelatihan pemrograman." },
    { title: "Laboratorium Fisika", desc: "Praktikum mekanika, kelistrikan, dan eksperimen terukur." },
    { title: "Perpustakaan", desc: "Referensi cetak, arsip kompetisi, dan ruang baca mandiri." }
  ],
  organizations: [
    {
      name: "HEROES (Kohort Helix)",
      category: "Sains & Olimpiade",
      desc: "Himpunan Gemar Olimpiade Sains dengan pembinaan 10 bidang OSN termasuk Artificial Intelligence."
    },
    {
      name: "MPK SMAN 1 Mataram",
      category: "Kepemimpinan",
      desc: "Majelis Perwakilan Kelas yang mengawal aspirasi, kesepakatan internal, dan evaluasi program."
    },
    {
      name: "KIR / Ristek",
      category: "Sains & Olimpiade",
      desc: "Wadah penelitian pelajar, penulisan ilmiah, dan pengembangan prototipe."
    }
  ],
  media: [
    {
      type: "image",
      src: "assets/images/aula-rinjani.jpg",
      title: "Dokumentasi Aula Rinjani",
      fallbackText: "Taruh foto di assets/images/aula-rinjani.jpg"
    },
    {
      type: "video",
      src: "assets/videos/cuplikan-lab.mp4",
      title: "Cuplikan Singkat Kegiatan Lab",
      fallbackText: "Taruh video pendek di assets/videos/cuplikan-lab.mp4"
    },
    {
      type: "embed",
      src: "",
      title: "Embed Video YouTube (isi URL embed di config.js)",
      fallbackText: "Isi property 'src' embed YouTube di config.js untuk menampilkan video."
    }
  ],
  announcements: [
    { title: "Pembaruan Jadwal Pembinaan", date: "2026/2027", body: "Sesuaikan pengumuman resmi langsung dari config.js atau plugin." }
  ]
};