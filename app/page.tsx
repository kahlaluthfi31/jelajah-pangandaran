"use client"

import { useEffect, useState } from "react"
import {
  Anchor,
  ArrowDown,
  ArrowRight,
  CalendarDays,
  Check,
  ChevronDown,
  Clock3,
  Compass,
  MapPin,
  Menu,
  Minus,
  Plus,
  ShieldCheck,
  Sparkles,
  Waves,
  X,
} from "lucide-react"

type TourPackage = {
  id: number
  title: string
  duration: string
  price: number
  summary: string
  destinations: string
  image: string
  imageAlt: string
  itinerary: string[]
  includes: string[]
  excludes: string[]
}

const WHATSAPP_NUMBER = "6281234567890"

// Icon attribution: Konstantin Filatov, https://www.svgrepo.com/svg/521923/whatsapp/
// CC BY: https://www.svgrepo.com/page/licensing/#CC%20Attribution
function WhatsAppIcon({ className }: { className?: string }) {
  return (
    <svg className={className} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" focusable="false">
      <path d="M6.014 8.00613C6.12827 7.1024 7.30277 5.87414 8.23488 6.01043L8.23339 6.00894C9.14051 6.18132 9.85859 7.74261 10.2635 8.44465C10.5504 8.95402 10.3641 9.4701 10.0965 9.68787C9.7355 9.97883 9.17099 10.3803 9.28943 10.7834C9.5 11.5 12 14 13.2296 14.7107C13.695 14.9797 14.0325 14.2702 14.3207 13.9067C14.5301 13.6271 15.0466 13.46 15.5548 13.736C16.3138 14.178 17.0288 14.6917 17.69 15.27C18.0202 15.546 18.0977 15.9539 17.8689 16.385C17.4659 17.1443 16.3003 18.1456 15.4542 17.9421C13.9764 17.5868 8 15.27 6.08033 8.55801C5.97237 8.24048 5.99955 8.12044 6.014 8.00613Z" />
      <path fillRule="evenodd" clipRule="evenodd" d="M12 23C10.7764 23 10.0994 22.8687 9 22.5L6.89443 23.5528C5.56462 24.2177 4 23.2507 4 21.7639V19.5C1.84655 17.492 1 15.1767 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23ZM6 18.6303L5.36395 18.0372C3.69087 16.4772 3 14.7331 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C11.0143 21 10.552 20.911 9.63595 20.6038L8.84847 20.3397L6 21.7639V18.6303Z" />
    </svg>
  )
}

const packages: TourPackage[] = [
  {
    id: 1,
    title: "Eksplorasi Pantai & Snorkeling",
    duration: "1 Hari / Full Day",
    price: 250000,
    summary: "Jelajahi taman laut, cagar alam, dan dua suasana pantai dalam satu hari.",
    destinations: "Pantai Timur, Pasir Putih, Cagar Alam Pananjung, Pantai Barat",
    image: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?auto=format&fit=crop&w=1000&q=85",
    imageAlt: "Snorkeling dan menjelajahi laut tropis",
    itinerary: [
      "08.00 — Penjemputan & briefing di Pantai Timur Pangandaran.",
      "08.30 — Menyeberang menggunakan perahu pesiar menuju Pantai Pasir Putih.",
      "09.30 — Snorkeling di Taman Laut & foto di bangkai kapal MV Viking Lagos.",
      "11.30 — Trekking ringan di Cagar Alam Pananjung (Goa Jepang & satwa liar).",
      "13.00 — Makan siang seafood tepi pantai & istirahat.",
      "15.30 — Santai sore & menikmati sunset di Pantai Barat Pangandaran.",
      "17.30 — Tur selesai.",
    ],
    includes: ["Perahu pesiar PP", "Alat snorkeling & pelampung", "Tiket masuk Cagar Alam", "1x makan siang seafood", "Pemandu lokal", "Dokumentasi foto"],
    excludes: ["Transportasi menuju Pangandaran", "Pengeluaran pribadi"],
  },
  {
    id: 2,
    title: "Adrenalin Green Canyon",
    duration: "1 Hari / Full Day",
    price: 350000,
    summary: "Susuri sungai dan tebing Green Canyon, lalu nikmati pesisir Batu Karas.",
    destinations: "Green Canyon (Cukang Taneuh) & Pantai Batu Karas",
    image: "/img/tebing-green-canyon.jpg",
    imageAlt: "Tebing hijau dan aliran sungai di alam tropis",
    itinerary: [
      "08.00 — Berkumpul di dermaga Ciseureuh, Green Canyon.",
      "08.30 — Persiapan perlengkapan safety (helm, pelampung, dekker) & pemanasan.",
      "09.00 — Susur sungai & body rafting melintasi tebing stalaktit dan air terjun Hujan Abadi.",
      "12.00 — Kembali ke dermaga, bilas, dan makan siang khas Sunda (Nasi Liwet).",
      "14.00 — Perjalanan menuju Pantai Batu Karas untuk bersantai atau belajar surfing pemula.",
      "17.00 — Kembali ke titik kumpul & tur selesai.",
    ],
    includes: ["Tiket & perahu Green Canyon", "Full body rafting + pemandu river guide", "Perlengkapan safety", "1x makan siang Nasi Liwet", "Dokumentasi underwater"],
    excludes: ["Papan surfing (opsional)", "Transportasi antar kota"],
  },
  {
    id: 3,
    title: "River Tubing Santai Citumang",
    duration: "1 Hari / Full Day",
    price: 225000,
    summary: "Body rafting santai di sungai jernih, ditutup sore rileks di tepi pantai.",
    destinations: "Sungai Citumang & Kampung Turis Pangandaran",
    image: "/img/sungai-citumang.jpg",
    imageAlt: "Sungai jernih mengalir di antara pepohonan tropis",
    itinerary: [
      "08.30 — Tiba di area wisata Citumang, briefing & pemasangan pelampung.",
      "09.00 — Body rafting santai menyusuri sungai jernih di tengah hutan jati & gua alam.",
      "12.00 — Makan siang paket liwet khas pedesaan di area Citumang.",
      "14.30 — Menuju kawasan Pantai Barat untuk bersepeda santai.",
      "16.30 — Makan sore/santai di kafe tepi pantai Kampung Turis Pamugaran.",
      "18.00 — Tur selesai.",
    ],
    includes: ["Tiket masuk Citumang", "Pemandu lokal", "Pelampung & dry bag", "1x makan siang", "Dokumentasi foto/video"],
    excludes: ["Sewa sepeda di Pantai Barat", "Pesanan makanan tambahan di Kampung Turis"],
  },
  {
    id: 4,
    title: "Hidden Gem Pesisir Barat",
    duration: "1 Hari / Full Day",
    price: 320000,
    summary: "Temukan tebing karang, konservasi penyu, dan gugusan pulau saat senja.",
    destinations: "Pantai Batu Hiu, Penangkaran Penyu, Pantai Batu Karas, Pantai Madasari",
    image: "/img/pantai-batu-hiu.jpg",
    imageAlt: "Ombak biru menghantam pesisir dan karang",
    itinerary: [
      "08.00 — Penjemputan peserta di area Pangandaran.",
      "08.45 — Menikmati panorama tebing karang Samudra Hindia di Pantai Batu Hiu.",
      "10.00 — Kunjungan edukasi ke Konservasi Penyu Batu Hiu.",
      "11.30 — Makan siang seafood segar di kawasan Pantai Batu Karas.",
      "14.00 — Eksplorasi gugusan pulau karang eksotis di Pantai Madasari hingga sunset.",
      "18.00 — Kembali ke titik awal & tur selesai.",
    ],
    includes: ["Transportasi AC lokal selama tur", "Tiket masuk semua pantai & penangkaran", "1x makan siang", "Air mineral", "Pemandu wisata"],
    excludes: ["Penginapan", "Tiket transportasi dari luar kota"],
  },
  {
    id: 5,
    title: "Liburan Lengkap 2 Hari 1 Malam",
    duration: "2 Hari 1 Malam / 2D1N",
    price: 750000,
    summary: "Paket menginap dengan perpaduan sungai, pantai, snorkeling, dan Green Canyon.",
    destinations: "Citumang, Pantai Timur/Barat, Pasir Putih, Green Canyon, Batu Karas",
    image: "/img/tebing-green-canyon.jpg",
    imageAlt: "Tebing hijau dan aliran sungai di Green Canyon",
    itinerary: [
      "Hari 1 — Penjemputan pagi → Body Rafting Citumang → Makan siang → Check-in hotel tepi pantai → Sunset Pantai Barat → Makan malam seafood di Kampung Turis.",
      "Hari 2 — Sunrise Pantai Timur → Perahu & Snorkeling Pasir Putih → Check-out hotel → Susur Perahu Green Canyon → Singgah Pantai Batu Karas → Pulang (17.00).",
    ],
    includes: ["Hotel AC 1 malam (sekamar berdua)", "Makan 4x", "Semua tiket masuk destinasi", "Perahu wisata", "Alat snorkeling", "Pemandu", "Dokumentasi"],
    excludes: ["Transportasi dari kota asal menuju Pangandaran"],
  },
  {
    id: 6,
    title: "Ekspedisi All-In 3 Hari 2 Malam",
    duration: "3 Hari 2 Malam / 3D2N",
    price: 1150000,
    summary: "Jelajahi ikon Pangandaran dari Citumang hingga Madasari dalam satu perjalanan.",
    destinations: "Citumang, Cagar Alam, Pasir Putih, Green Canyon, Batu Karas, Madasari, Aquarium Indonesia",
    image: "/img/pantai-pasir-putih.jpg",
    imageAlt: "Pantai Pasir Putih Pangandaran",
    itinerary: [
      "Hari 1 — Penjemputan → Body Rafting Citumang → Check-in hotel → Kunjungan Aquarium Indonesia Pangandaran → Makan malam tepi pantai.",
      "Hari 2 — Sunrise & Watersport Pantai Timur → Snorkeling Pasir Putih & Cagar Alam → Makan siang → Susur Sungai Green Canyon → Pantai Batu Karas → Makan malam.",
      "Hari 3 — Wisata tebing Pantai Batu Hiu → Eksplorasi Pantai Madasari → Belanja oleh-oleh khas Pangandaran → Check-out & pengantaran pulang (15.00).",
    ],
    includes: ["Hotel AC 2 malam", "Makan 7x", "Transportasi lokal full AC", "Seluruh tiket objek wisata & wahana perahu", "Pemandu profesional", "Dokumentasi lengkap"],
    excludes: ["Tiket kereta/pesawat/bus dari kota asal", "Pengeluaran pribadi"],
  },
]

const gallery = [
  { title: "Snorkeling Pasir Putih", location: "Taman Laut Pangandaran", image: packages[0].image, alt: "Snorkeling di laut tropis" },
  { title: "Tebing Green Canyon", location: "Cukang Taneuh", image: "/img/tebing-green-canyon.jpg", alt: "Tebing hijau di kawasan sungai" },
  { title: "Senja di Pantai Barat", location: "Pangandaran", image: "/img/senja-di-pantai.jpg", alt: "Matahari senja di tepian pantai" },
  { title: "Ombak Batu Karas", location: "Pesisir Pangandaran", image: "/img/ombak-batu-karas.jpg", alt: "Ombak di Pantai Batu Karas" },
]

const faqs = [
  {
    question: "Apakah harga paket bisa untuk rombongan kantor/keluarga besar?",
    answer: "Bisa. Tersedia harga khusus untuk grup di atas 15 orang. Silakan chat admin untuk penawaran sesuai kebutuhan rombongan.",
  },
  {
    question: "Bagaimana sistem pembayarannya setelah klik tombol WhatsApp?",
    answer: "Admin akan mengecek ketersediaan jadwal terlebih dahulu, lalu mengirimkan invoice DP 30% untuk mengunci jadwal. Tidak ada pembayaran di website ini.",
  },
  {
    question: "Apakah aman untuk anak-anak dan pemula yang tidak bisa berenang?",
    answer: "Aktivitas air menggunakan pelampung standar dan didampingi pemandu. Mohon informasikan usia dan kondisi peserta kepada admin agar aktivitas dapat disesuaikan.",
  },
  {
    question: "Di mana titik kumpul (meeting point) keberangkatan?",
    answer: "Titik kumpul dapat di area Pantai Barat/Timur Pangandaran, Terminal Pangandaran, atau penjemputan langsung di hotel area Pangandaran.",
  },
]

const formatRupiah = (amount: number) =>
  new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(amount)

const localToday = () => {
  const today = new Date()
  const offset = today.getTimezoneOffset()
  return new Date(today.getTime() - offset * 60_000).toISOString().slice(0, 10)
}

export default function Home() {
  const [activePackage, setActivePackage] = useState<number | null>(null)
  const [travelerName, setTravelerName] = useState("")
  const [travelDate, setTravelDate] = useState("")
  const [travelers, setTravelers] = useState(1)
  const [formError, setFormError] = useState("")
  const [openFaq, setOpenFaq] = useState<number | null>(0)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const selectedPackage = packages.find((item) => item.id === activePackage)

  const openBooking = (id: number) => {
    setActivePackage(id)
    setFormError("")
  }

  const closeBooking = () => {
    setActivePackage(null)
    setFormError("")
  }

  useEffect(() => {
    if (activePackage === null) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = "hidden"

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeBooking()
    }
    window.addEventListener("keydown", handleEscape)

    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener("keydown", handleEscape)
    }
  }, [activePackage])

  const sendWhatsApp = () => {
    if (!selectedPackage) return
    if (!travelerName.trim() || !travelDate) {
      setFormError("Mohon isi nama pemesan dan tanggal keberangkatan.")
      return
    }
    if (travelDate < localToday()) {
      setFormError("Tanggal keberangkatan tidak boleh sebelum hari ini.")
      return
    }

    const total = selectedPackage.price * travelers
    const message = `Halo Jelajah Pangandaran! Saya ingin melakukan pemesanan paket wisata berikut:
- Paket: ${selectedPackage.title}
- Nama Pemesan: ${travelerName.trim()}
- Tanggal Wisata: ${travelDate}
- Jumlah Peserta: ${travelers} orang
- Estimasi Total: Rp ${formatRupiah(total)}
Mohon info ketersediaan jadwalnya. Terima kasih!`
    window.open(`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`, "_blank", "noopener,noreferrer")
  }

  return (
    <main>
      <div className="concept-note"> Contoh Proyek Lala Code Studio <span className="concept-divider">-</span> Gambaran website travel &amp; tour</div>
      <header className="site-header">
        <a className="brand" href="#beranda" aria-label="Jelajah Pangandaran, beranda">
          <span className="brand-mark"><Waves size={21} /></span>
          <span>jelajah<span className="brand-accent">.</span><small>PANGANDARAN</small></span>
        </a>
        <button className="menu-toggle" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}>
          {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
        </button>
        <nav className={mobileMenuOpen ? "nav-links nav-open" : "nav-links"} aria-label="Navigasi utama">
          <a onClick={() => setMobileMenuOpen(false)} href="#paket">Paket wisata</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#galeri">Galeri</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#ulasan">Ulasan</a>
          <a onClick={() => setMobileMenuOpen(false)} href="#faq">FAQ</a>
          <a className="nav-cta" onClick={() => setMobileMenuOpen(false)} href="#kontak">Hubungi kami <ArrowRight size={15} /></a>
        </nav>
      </header>

      <section id="beranda" className="hero">
        <div className="hero-photo" role="img" aria-label="Laut biru dan pantai tropis Pangandaran" />
        <div className="hero-shade" />
        <div className="hero-content">
          <div className="eyebrow hero-eyebrow"><span /> PESISIR SELATAN JAWA BARAT</div>
          <h1>Waktu terbaikmu<br />ada di <em>Pangandaran.</em></h1>
          <p>Dari jernihnya sungai sampai hangatnya senja di tepi laut. Kami siapkan petualangan, kamu tinggal menikmati.</p>
          <div className="hero-actions">
            <a className="button button-sand" href="#paket">Temukan perjalanan <ArrowRight size={17} /></a>
            <a className="hero-text-link" href="#cerita">Kenali Pangandaran <ArrowDown size={15} /></a>
          </div>
        </div>
        <div className="hero-caption"><MapPin size={14} /> Pangandaran, Jawa Barat</div>
        <div className="hero-index"><span>01</span> / 06</div>
        <div className="hero-bottom">
          <span><Waves size={16} /> Laut, sungai &amp; cerita lokal</span>
          <span>6 pengalaman pilihan <ArrowDown size={14} /></span>
        </div>
      </section>

      <section id="cerita" className="intro-section section-wrap">
        <div className="intro-kicker"><span className="eyebrow">LIBURAN DENGAN RASA LOKAL</span><span className="fine-line" /></div>
        <div className="intro-grid">
          <h2>Tarik napas.<br /><em>Petualangan</em> dimulai.</h2>
          <div className="intro-copy">
            <p>Pangandaran punya banyak cara untuk membuatmu jatuh hati. Kami merangkai pengalaman pesisir, alam, dan kuliner lokal dalam perjalanan yang terasa lebih dekat.</p>
            <a className="underlined-link" href="#paket">Lihat pilihan perjalanan <ArrowRight size={16} /></a>
          </div>
        </div>
        <div className="experience-strip">
          <div><span className="strip-icon"><Compass size={18} /></span><span><b>Alam yang beragam</b><small>Pantai, sungai, dan cagar alam</small></span></div>
          <div><span className="strip-icon"><Anchor size={18} /></span><span><b>Teman perjalanan lokal</b><small>Jelajah ditemani pemandu</small></span></div>
          <div><span className="strip-icon"><ShieldCheck size={18} /></span><span><b>Perjalanan terencana</b><small>Detail jadwal dan fasilitas jelas</small></span></div>
        </div>
      </section>

      <section id="paket" className="packages-section">
        <div className="section-wrap">
          <div className="section-heading">
            <div><span className="eyebrow">PILIH CARA JELAJAHMU</span><h2>Perjalanan <em>pilihan.</em></h2></div>
            <p>Setiap perjalanan punya ceritanya sendiri. Temukan yang paling pas untuk liburanmu.</p>
          </div>
          <div className="package-grid">
            {packages.map((pkg, index) => {
              const isOpen = activePackage === pkg.id
              return (
                <article className={`package-card ${isOpen ? "package-expanded" : ""}`} id={`package-${pkg.id}`} key={pkg.id}>
                  <div className="package-image-wrap">
                    <img src={pkg.image} alt={pkg.imageAlt} className="package-image" />
                    <span className="package-number">0{pkg.id} <i>/ 06</i></span>
                    <span className="package-duration"><Clock3 size={13} /> {pkg.duration}</span>
                  </div>
                  <div className="package-content">
                    <div className="package-dest"><MapPin size={13} /> {pkg.destinations}</div>
                    <h3>{pkg.title}</h3>
                    <p className="package-summary">{pkg.summary}</p>
                    <div className="package-card-bottom">
                      <div><small>Mulai dari</small><strong>Rp {formatRupiah(pkg.price)}<i> / orang</i></strong></div>
                      <button className="details-toggle" onClick={() => openBooking(pkg.id)} aria-expanded={isOpen}>
                        Lihat detail <ArrowRight size={16} />
                      </button>
                    </div>
                  </div>
                </article>
              )
            })}
          </div>
          <p className="price-note">Harga dan nama usaha pada halaman ini merupakan data fiktif untuk keperluan contoh.</p>
        </div>
      </section>

      {selectedPackage && (
        <div className="package-modal-backdrop" role="presentation" onMouseDown={(event) => {
          if (event.target === event.currentTarget) closeBooking()
        }}>
          <div className="package-modal" role="dialog" aria-modal="true" aria-labelledby="package-modal-title">
            <button className="modal-close" type="button" onClick={closeBooking} aria-label="Tutup detail paket"><X size={20} /></button>
            <div className="modal-hero">
              <img src={selectedPackage.image} alt={selectedPackage.imageAlt} />
              <div className="modal-hero-overlay" />
              <div className="modal-hero-copy">
                <span className="eyebrow">PAKET 0{selectedPackage.id} · {selectedPackage.duration}</span>
                <h3 id="package-modal-title">{selectedPackage.title}</h3>
                <p><MapPin size={13} /> {selectedPackage.destinations}</p>
              </div>
              <strong className="modal-price">Rp {formatRupiah(selectedPackage.price)}<small> / orang</small></strong>
            </div>
            <div className="modal-body">
              <div className="modal-main">
                <div className="detail-block">
                  <h4><CalendarDays size={16} /> Itinerary perjalanan</h4>
                  <ul className="timeline">{selectedPackage.itinerary.map((item) => <li key={item}>{item}</li>)}</ul>
                </div>
                <div className="detail-columns">
                  <div className="detail-block"><h4><Check size={16} /> Termasuk</h4><ul className="check-list">{selectedPackage.includes.map((item) => <li key={item}>{item}</li>)}</ul></div>
                  <div className="detail-block"><h4><X size={16} /> Tidak termasuk</h4><ul className="exclude-list">{selectedPackage.excludes.map((item) => <li key={item}>{item}</li>)}</ul></div>
                </div>
              </div>
              <div className="booking-box modal-booking">
                <div className="booking-heading"><div><span className="eyebrow">MULAI RENCANAKAN</span><h4>Pesan perjalananmu</h4></div><span className="no-payment">Tanpa pembayaran online</span></div>
                <label className="field-label">Nama pemesan<input type="text" value={travelerName} onChange={(event) => { setTravelerName(event.target.value); setFormError("") }} placeholder="Nama lengkap" autoComplete="name" /></label>
                <label className="field-label">Tanggal keberangkatan<input type="date" min={localToday()} value={travelDate} onChange={(event) => { setTravelDate(event.target.value); setFormError("") }} /></label>
                <div className="booking-row">
                  <div className="field-label">Jumlah peserta<div className="quantity-control"><button type="button" aria-label="Kurangi peserta" onClick={() => setTravelers(Math.max(1, travelers - 1))}><Minus size={15} /></button><span>{travelers}</span><button type="button" aria-label="Tambah peserta" onClick={() => setTravelers(travelers + 1)}><Plus size={15} /></button></div></div>
                  <div className="total-box"><span>Estimasi total</span><strong>Rp {formatRupiah(selectedPackage.price * travelers)}</strong><small>Rp {formatRupiah(selectedPackage.price)} × {travelers} peserta</small></div>
                </div>
                {formError && <p className="form-error" role="alert">{formError}</p>}
                <button className="whatsapp-button" type="button" onClick={sendWhatsApp}><WhatsAppIcon className="wa-icon" /> Pesan via WhatsApp <ArrowRight size={16} /></button>
                <p className="booking-disclaimer">Jadwal dan ketersediaan akan dikonfirmasi oleh admin melalui WhatsApp.</p>
              </div>
            </div>
          </div>
        </div>
      )}

      <section id="galeri" className="gallery-section section-wrap">
        <div className="section-heading gallery-heading">
          <div><span className="eyebrow">POTONGAN CERITA DARI PANTAI</span><h2>Rasanya ingin <em>kembali.</em></h2></div>
          <p>Sudut-sudut Pangandaran yang membuat perjalanan terasa istimewa.</p>
        </div>
        <div className="gallery-grid">
          {gallery.map((item, index) => <a className={`gallery-item gallery-item-${index + 1}`} href="#paket" key={item.title}>
            <img src={item.image} alt={item.alt} />
            <span className="gallery-label"><small>{item.location}</small><strong>{item.title}</strong></span>
            <span className="gallery-arrow"><ArrowRight size={17} /></span>
          </a>)}
        </div>
        <p className="photo-credit">Foto lokal bersumber dari <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a>. Foto snorkeling sementara menggunakan <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash License</a>.</p>
      </section>

      <section id="ulasan" className="reviews-section">
        <div className="section-wrap">
          <div className="section-heading review-heading">
            <div><span className="eyebrow">CERITA PARA PENJELAJAH</span><h2>Kenangan yang <em>dibawa pulang.</em></h2></div>
            <span className="sample-review-tag">CONTOH ULASAN</span>
          </div>
          <div className="review-grid">
            {[
              { name: "Rina & Keluarga", city: "Bandung", tour: "Eksplorasi Pantai & Snorkeling", quote: "Anak-anak senang sekali lihat ikan warna-warni. Pemandunya sabar, itinerary-nya juga santai jadi semua bisa menikmati." },
              { name: "Dimas Pratama", city: "Jakarta", tour: "Adrenalin Green Canyon", quote: "Green Canyon-nya keren banget, body rafting jadi pengalaman yang nggak terlupakan. Makan siangnya juga enak!" },
              { name: "Sarah Wijaya", city: "Yogyakarta", tour: "Liburan Lengkap 2 Hari 1 Malam", quote: "Suka karena tinggal menikmati, semuanya sudah terjadwal. Sunset di Pantai Barat jadi penutup hari yang sempurna." },
            ].map((review) => <article className="review-card" key={review.name}>
              <div className="review-card-top"><span className="review-stars" aria-label="Contoh rating 5 dari 5">★★★★★</span><span className="review-label">Contoh ulasan</span></div>
              <blockquote>“{review.quote}”</blockquote>
              <div className="review-tour"><Sparkles size={14} /> {review.tour}</div>
              <div className="review-person"><span className="avatar">{review.name.slice(0, 1)}</span><span><b>{review.name}</b><small>{review.city}</small></span></div>
            </article>)}
          </div>
          <p className="review-disclaimer">Ulasan dan nama di atas adalah contoh fiktif untuk ilustrasi desain.</p>
        </div>
      </section>

      <section id="faq" className="faq-section section-wrap">
        <div className="faq-intro"><span className="eyebrow">ADA YANG INGIN DITANYAKAN?</span><h2>Info sebelum<br /><em>berangkat.</em></h2><p>Belum menemukan jawaban? Tim kami siap membantu merencanakan perjalananmu.</p><a className="underlined-link" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><WhatsAppIcon className="wa-icon" /> Tanya lewat WhatsApp <ArrowRight size={16} /></a></div>
        <div className="faq-list">{faqs.map((faq, index) => <div className={`faq-item ${openFaq === index ? "faq-active" : ""}`} key={faq.question}>
          <button onClick={() => setOpenFaq(openFaq === index ? null : index)} aria-expanded={openFaq === index}><span className="faq-index">0{index + 1}</span><span>{faq.question}</span><ChevronDown size={18} className="faq-chevron" /></button>
          {openFaq === index && <p>{faq.answer}</p>}
        </div>)}</div>
      </section>

      <section id="kontak" className="contact-section">
        <div className="contact-photo" />
        <div className="contact-content">
          <span className="eyebrow">SAMPAI JUMPA DI PANGANDARAN</span>
          <h2>Liburanmu<br />mulai dari <em>sini.</em></h2>
          <p>Punya tanggal incaran atau ingin tanya dulu? Ceritakan rencanamu, kami bantu pilihkan perjalanan yang pas.</p>
          <a className="contact-whatsapp" href={`https://wa.me/${WHATSAPP_NUMBER}`} target="_blank" rel="noreferrer"><WhatsAppIcon className="wa-icon" /> Chat WhatsApp <ArrowRight size={17} /></a>
          <small className="fictional-number">Nomor contoh: +62 812-3456-7890</small>
        </div>
        <div className="contact-side">
          <div><span className="eyebrow">KUNJUNGI KAMI</span><p>Jl. Pantai Barat No. 45,<br />Pananjung, Pangandaran,<br />Jawa Barat</p></div>
          <div><span className="eyebrow">JAM OPERASIONAL</span><p>Setiap hari<br />08.00 – 20.00 WIB</p></div>
          <span className="address-disclaimer">Alamat contoh untuk kebutuhan konsep.</span>
        </div>
      </section>

      <footer className="site-footer">
        <a className="brand footer-brand" href="#beranda"><span className="brand-mark"><Waves size={19} /></span><span>jelajah<span className="brand-accent">.</span><small>PANGANDARAN</small></span></a>
        <div className="footer-note">Website ini adalah proyek portofolio konsep agen wisata Jelajah Pangandaran.</div>
        <div className="footer-credits"><span>Foto lokal dari <a href="https://commons.wikimedia.org/" target="_blank" rel="noreferrer">Wikimedia Commons</a></span><span>Foto snorkeling sementara: <a href={packages[0].image} target="_blank" rel="noreferrer">Unsplash</a> (Unsplash License)</span></div>
        <span className="footer-copy">© 2025 Jelajah Pangandaran · Proyek contoh</span>
      </footer>
    </main>
  )
}
