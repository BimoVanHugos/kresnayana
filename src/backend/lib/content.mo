import Types "../types/content";

module {
  let businessInfo : Types.BusinessInfo = {
    name = "Kresnayana";
    tagline = "Kantor Hukum Kresnayana";
    phone = "0895 6349 93672";
    email = "halo@kresnayana.id";
    address = "Perum. Griya Melati Mas Extension Blok Q1 No. 10 Grand Depok City, Depok - Jawa Barat";
    openingHours = [
      { days = "Senin - Jumat"; hours = "09.00 - 17.00 WIB" },
      { days = "Sabtu"; hours = "09.00 - 13.00 WIB" },
      { days = "Minggu"; hours = "Libur" },
    ];
  };

  let services : [Types.Service] = [
    {
      id = 0;
      name = "Konsultasi Hukum";
      description = "Layanan konsultasi hukum untuk perorangan maupun badan usaha dalam berbagai bidang hukum, termasuk hukum perdata, pidana, dan bisnis.";
      price = "Rp 500.000";
      duration = "60 menit";
    },
    {
      id = 1;
      name = "Pendampingan Hukum";
      description = "Pendampingan hukum dalam proses penyelesaian sengketa, baik di dalam maupun di luar pengadilan, hingga tercapai hasil yang terbaik bagi klien.";
      price = "Hubungi kami";
      duration = "Sesuai kebutuhan";
    },
    {
      id = 2;
      name = "Pembelaan Hukum di Dalam Pengadilan";
      description = "Pembelaan hukum di persidangan untuk memastikan hak-hak dan kepentingan hukum klien terlindungi secara maksimal.";
      price = "Hubungi kami";
      duration = "Sesuai kebutuhan";
    },
    {
      id = 3;
      name = "Pembelaan Hukum di Luar Pengadilan";
      description = "Negosiasi, mediasi, dan upaya damai lainnya untuk menyelesaikan sengketa secara efektif tanpa melalui jalur pengadilan.";
      price = "Hubungi kami";
      duration = "Sesuai kebutuhan";
    },
    {
      id = 4;
      name = "Pembuatan dan Review Kontrak";
      description = "Penyusunan dan peninjauan kontrak bisnis agar sesuai dengan ketentuan hukum yang berlaku dan melindungi kepentingan klien.";
      price = "Hubungi kami";
      duration = "Sesuai kebutuhan";
    },
    {
      id = 5;
      name = "Pendirian Badan Usaha";
      description = "Pendampingan pendirian PT, CV, dan badan usaha lainnya, mulai dari penyusunan akta hingga pengurusan perizinan.";
      price = "Hubungi kami";
      duration = "Sesuai kebutuhan";
    },
  ];

  let team : [Types.TeamMember] = [
    {
      id = 0;
      name = "Kresnayana";
      role = "Advokat & Pendiri";
      bio = "Advokat berpengalaman dalam menangani perkara perdata, pidana, dan bisnis. Berkomitmen memberikan pendampingan hukum yang profesional, jujur, dan berintegritas bagi setiap klien.";
      photo = "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
    {
      id = 1;
      name = "Advokat Rekan";
      role = "Advokat";
      bio = "Spesialis dalam penyelesaian sengketa dan pendampingan hukum di pengadilan. Berpengalaman menangani berbagai perkara dengan pendekatan yang teliti dan strategis.";
      photo = "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
    {
      id = 2;
      name = "Tim Paralegal";
      role = "Paralegal";
      bio = "Mendukung penanganan perkara melalui riset hukum, penyusunan dokumen, dan administrasi perkara agar setiap proses berjalan lancar dan tertib.";
      photo = "https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=640";
    },
  ];

  let testimonials : [Types.Testimonial] = [
    {
      id = 0;
      author = "Bapak Andi";
      quote = "Pendampingan hukum dari Kresnayana sangat profesional dan komunikatif. Saya merasa tenang karena setiap proses dijelaskan dengan jelas.";
    },
    {
      id = 1;
      author = "Ibu Sari";
      quote = "Konsultasi hukumnya sangat membantu. Penjelasannya mudah dipahami dan solusinya tepat sasaran. Sangat direkomendasikan.";
    },
    {
      id = 2;
      author = "PT Mitra Usaha";
      quote = "Pembuatan kontrak bisnis kami ditangani dengan teliti dan sesuai kebutuhan. Tim Kresnayana responsif dan dapat diandalkan.";
    },
  ];

  let gallery : [Types.GalleryImage] = [
    {
      id = 0;
      url = "https://images.pexels.com/photos/5668473/pexels-photo-5668473.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Ruang konsultasi";
    },
    {
      id = 1;
      url = "https://images.pexels.com/photos/5669602/pexels-photo-5669602.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Meja kerja advokat";
    },
    {
      id = 2;
      url = "https://images.pexels.com/photos/5668858/pexels-photo-5668858.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Suasana kantor";
    },
    {
      id = 3;
      url = "https://images.pexels.com/photos/5668472/pexels-photo-5668472.jpeg?auto=compress&cs=tinysrgb&w=1200";
      caption = "Ruang pertemuan";
    },
  ];

  public func getBusinessInfo() : Types.BusinessInfo {
    businessInfo;
  };

  public func getServices() : [Types.Service] {
    services;
  };

  public func getTeam() : [Types.TeamMember] {
    team;
  };

  public func getTestimonials() : [Types.Testimonial] {
    testimonials;
  };

  public func getGallery() : [Types.GalleryImage] {
    gallery;
  };
};
