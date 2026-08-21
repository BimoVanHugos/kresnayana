import type { backendInterface, UserRole } from "../backend";

export const mockBackend: backendInterface = {
  getBusinessInfo: async () => ({
    name: "Kresnayana",
    tagline: "Advokat & Konsultan Hukum",
    phone: "+62 21 5550 1234",
    email: "halo@kresnayana.id",
    address: "Menara Kresnayana Lt. 12, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190",
    openingHours: [
      { days: "Senin – Jumat", hours: "09.00 – 17.00 WIB" },
      { days: "Sabtu", hours: "09.00 – 13.00 WIB" },
    ],
  }),
  getServices: async () => [
    {
      id: BigInt(1),
      name: "Hukum Korporasi",
      description:
        "Pendirian perusahaan, penyusunan anggaran dasar, dan pendampingan transaksi bisnis serta tata kelola perusahaan.",
      price: "Konsultasi awal gratis",
      duration: "60 menit",
    },
    {
      id: BigInt(2),
      name: "Litigasi & Penyelesaian Sengketa",
      description:
        "Pendampingan perkara perdata dan pidana di pengadilan, arbitrase, serta mediasi untuk menyelesaikan sengketa secara efektif.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
    {
      id: BigInt(3),
      name: "Hukum Properti & Pertanahan",
      description:
        "Pendampingan jual beli properti, sertifikasi tanah, dan penyelesaian sengketa kepemilikan serta perizinan.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
    {
      id: BigInt(4),
      name: "Hukum Keluarga",
      description:
        "Pendampingan perkara perceraian, waris, dan perwalian dengan pendekatan yang bijaksana dan menjaga kerahasiaan klien.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
  ],
  getTeam: async () => [
    {
      id: BigInt(1),
      name: "I Made Kresnayana, S.H., M.H.",
      role: "Managing Partner",
      bio: "Berpengalaman lebih dari 20 tahun dalam hukum korporasi dan litigasi, memimpin praktik dengan integritas tinggi.",
      photo: "",
    },
    {
      id: BigInt(2),
      name: "Ni Luh Ayu Pradnyani, S.H.",
      role: "Partner – Hukum Properti",
      bio: "Spesialis hukum properti dan pertanahan dengan rekam jejak penyelesaian sengketa yang solid.",
      photo: "",
    },
    {
      id: BigInt(3),
      name: "Gede Arya Wibawa, S.H., LL.M.",
      role: "Senior Associate",
      bio: "Fokus pada hukum keluarga dan penyelesaian sengketa alternatif dengan pendekatan yang humanis.",
      photo: "",
    },
  ],
  getTestimonials: async () => [
    {
      id: BigInt(1),
      quote:
        "Tim Kresnayana sangat profesional dan responsif. Mereka berhasil menyelesaikan sengketa properti kami dengan hasil yang memuaskan.",
      author: "Bapak Hendra Wijaya",
    },
    {
      id: BigInt(2),
      quote:
        "Pendampingan hukum korporasi yang teliti dan komunikatif. Sangat direkomendasikan untuk kebutuhan bisnis.",
      author: "Ibu Ratna Sari, Direktur PT Nusantara",
    },
  ],
  getGallery: async () => [
    {
      id: BigInt(1),
      url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
      caption: "Ruang konsultasi klien",
    },
    {
      id: BigInt(2),
      url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80",
      caption: "Perpustakaan hukum",
    },
    {
      id: BigInt(3),
      url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
      caption: "Penandatanganan dokumen",
    },
  ],
  isCallerAdmin: async () => false,
  getCallerUserRole: async () => "guest" as UserRole,
  listBookingRequests: async () => [],
  submitBookingRequest: async () => BigInt(1),
  setBookingRequestHandled: async () => undefined,
  deleteBookingRequest: async () => undefined,
  assignCallerUserRole: async () => undefined,
  schema: async () => "",
  execute: async () => ({ hasMore: false, rows: [] }),
  _initialize_access_control: async () => undefined,
  _internet_identity_sign_in_start: async () => new Uint8Array(),
  _internet_identity_sign_in_finish: async () => ({ __kind__: "ok", ok: null }),
  __accessControlState: async () => undefined,
  __bookingRequests: async () => undefined,
  __businessInfo: async () => ({
    name: "Kresnayana",
    tagline: "Advokat & Konsultan Hukum",
    phone: "+62 21 5550 1234",
    email: "halo@kresnayana.id",
    address: "Menara Kresnayana Lt. 12, Jl. Jend. Sudirman Kav. 52-53, Jakarta Selatan 12190",
    openingHours: [
      { days: "Senin – Jumat", hours: "09.00 – 17.00 WIB" },
      { days: "Sabtu", hours: "09.00 – 13.00 WIB" },
    ],
  }),
  __gallery: async () => [
    {
      id: BigInt(1),
      url: "https://images.unsplash.com/photo-1589829545856-d10d557cf95f?auto=format&fit=crop&w=800&q=80",
      caption: "Ruang konsultasi klien",
    },
    {
      id: BigInt(2),
      url: "https://images.unsplash.com/photo-1505664194779-8beaceb93744?auto=format&fit=crop&w=800&q=80",
      caption: "Perpustakaan hukum",
    },
    {
      id: BigInt(3),
      url: "https://images.unsplash.com/photo-1450101499163-c8848c66ca85?auto=format&fit=crop&w=800&q=80",
      caption: "Penandatanganan dokumen",
    },
  ],
  __nextRequestId: async () => BigInt(0),
  __services: async () => [
    {
      id: BigInt(1),
      name: "Hukum Korporasi",
      description:
        "Pendirian perusahaan, penyusunan anggaran dasar, dan pendampingan transaksi bisnis serta tata kelola perusahaan.",
      price: "Konsultasi awal gratis",
      duration: "60 menit",
    },
    {
      id: BigInt(2),
      name: "Litigasi & Penyelesaian Sengketa",
      description:
        "Pendampingan perkara perdata dan pidana di pengadilan, arbitrase, serta mediasi untuk menyelesaikan sengketa secara efektif.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
    {
      id: BigInt(3),
      name: "Hukum Properti & Pertanahan",
      description:
        "Pendampingan jual beli properti, sertifikasi tanah, dan penyelesaian sengketa kepemilikan serta perizinan.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
    {
      id: BigInt(4),
      name: "Hukum Keluarga",
      description:
        "Pendampingan perkara perceraian, waris, dan perwalian dengan pendekatan yang bijaksana dan menjaga kerahasiaan klien.",
      price: "Berdasarkan kesepakatan",
      duration: "Sesuai kebutuhan",
    },
  ],
  __team: async () => [
    {
      id: BigInt(1),
      name: "I Made Kresnayana, S.H., M.H.",
      role: "Managing Partner",
      bio: "Berpengalaman lebih dari 20 tahun dalam hukum korporasi dan litigasi, memimpin praktik dengan integritas tinggi.",
      photo: "",
    },
    {
      id: BigInt(2),
      name: "Ni Luh Ayu Pradnyani, S.H.",
      role: "Partner – Hukum Properti",
      bio: "Spesialis hukum properti dan pertanahan dengan rekam jejak penyelesaian sengketa yang solid.",
      photo: "",
    },
    {
      id: BigInt(3),
      name: "Gede Arya Wibawa, S.H., LL.M.",
      role: "Senior Associate",
      bio: "Fokus pada hukum keluarga dan penyelesaian sengketa alternatif dengan pendekatan yang humanis.",
      photo: "",
    },
  ],
  __testimonials: async () => [
    {
      id: BigInt(1),
      quote:
        "Tim Kresnayana sangat profesional dan responsif. Mereka berhasil menyelesaikan sengketa properti kami dengan hasil yang memuaskan.",
      author: "Bapak Hendra Wijaya",
    },
    {
      id: BigInt(2),
      quote:
        "Pendampingan hukum korporasi yang teliti dan komunikatif. Sangat direkomendasikan untuk kebutuhan bisnis.",
      author: "Ibu Ratna Sari, Direktur PT Nusantara",
    },
  ],
};
