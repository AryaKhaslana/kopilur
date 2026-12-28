export const STORE_CONFIG = {
  brandName: "KOPILUR",
  brandFullName: "KOPILUR (Kopi Sedulur)",
  isSimulation: true,
  simulationNotice:
    "Seluruh harga, alamat, jam buka, kode promo, dan nomor WhatsApp pada situs ini adalah data simulasi studi kasus ITC 9.0.",
  // Nomor simulasi publik sesuai PRD Bag. 9.2 (bukan nomor pribadi anggota tim).
  whatsappNumber: "6281200000000",
  whatsappLabel: "Nomor Simulasi Demo ITC 9.0",
  openHours: "08.00 - 22.00 WIB (Setiap Hari, Simulasi)",
  address: "Jl. Sudut Sedulur No. 12, Sidoarjo, Jawa Timur (Alamat Simulasi)",
  mapsUrl: "https://maps.google.com/?q=Sidoarjo+Jawa+Timur",
  cartStorageKey: "kopilur_cart_v2",
  promo: {
    code: "SEDULUR10",
    discountPercent: 10,
    label: "Diskon Simulasi 10%",
  },
  limits: {
    minQty: 1,
    maxQty: 20,
    minNameLen: 2,
    maxNameLen: 60,
    minAddressLen: 5,
    maxAddressLen: 160,
    maxNoteLen: 120,
    maxWaUrlLen: 1800,
  },
} as const;