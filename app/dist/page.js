"use client";
"use strict";
exports.__esModule = true;
var react_1 = require("react");
var lucide_react_1 = require("lucide-react");
var WHATSAPP_NUMBER = "6281234567890";
// Icon attribution: Konstantin Filatov, https://www.svgrepo.com/svg/521923/whatsapp/
// CC BY: https://www.svgrepo.com/page/licensing/#CC%20Attribution
function WhatsAppIcon(_a) {
    var className = _a.className;
    return (React.createElement("svg", { className: className, xmlns: "http://www.w3.org/2000/svg", viewBox: "0 0 24 24", fill: "currentColor", "aria-hidden": "true", focusable: "false" },
        React.createElement("path", { d: "M6.014 8.00613C6.12827 7.1024 7.30277 5.87414 8.23488 6.01043L8.23339 6.00894C9.14051 6.18132 9.85859 7.74261 10.2635 8.44465C10.5504 8.95402 10.3641 9.4701 10.0965 9.68787C9.7355 9.97883 9.17099 10.3803 9.28943 10.7834C9.5 11.5 12 14 13.2296 14.7107C13.695 14.9797 14.0325 14.2702 14.3207 13.9067C14.5301 13.6271 15.0466 13.46 15.5548 13.736C16.3138 14.178 17.0288 14.6917 17.69 15.27C18.0202 15.546 18.0977 15.9539 17.8689 16.385C17.4659 17.1443 16.3003 18.1456 15.4542 17.9421C13.9764 17.5868 8 15.27 6.08033 8.55801C5.97237 8.24048 5.99955 8.12044 6.014 8.00613Z" }),
        React.createElement("path", { fillRule: "evenodd", clipRule: "evenodd", d: "M12 23C10.7764 23 10.0994 22.8687 9 22.5L6.89443 23.5528C5.56462 24.2177 4 23.2507 4 21.7639V19.5C1.84655 17.492 1 15.1767 1 12C1 5.92487 5.92487 1 12 1C18.0751 1 23 5.92487 23 12C23 18.0751 18.0751 23 12 23ZM6 18.6303L5.36395 18.0372C3.69087 16.4772 3 14.7331 3 12C3 7.02944 7.02944 3 12 3C16.9706 3 21 7.02944 21 12C21 16.9706 16.9706 21 12 21C11.0143 21 10.552 20.911 9.63595 20.6038L8.84847 20.3397L6 21.7639V18.6303Z" })));
}
var packages = [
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
        excludes: ["Transportasi menuju Pangandaran", "Pengeluaran pribadi"]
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
        excludes: ["Papan surfing (opsional)", "Transportasi antar kota"]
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
        excludes: ["Sewa sepeda di Pantai Barat", "Pesanan makanan tambahan di Kampung Turis"]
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
        excludes: ["Penginapan", "Tiket transportasi dari luar kota"]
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
        excludes: ["Transportasi dari kota asal menuju Pangandaran"]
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
        excludes: ["Tiket kereta/pesawat/bus dari kota asal", "Pengeluaran pribadi"]
    },
];
var gallery = [
    { title: "Snorkeling Pasir Putih", location: "Taman Laut Pangandaran", image: packages[0].image, alt: "Snorkeling di laut tropis" },
    { title: "Tebing Green Canyon", location: "Cukang Taneuh", image: "/img/tebing-green-canyon.jpg", alt: "Tebing hijau di kawasan sungai" },
    { title: "Senja di Pantai Barat", location: "Pangandaran", image: "/img/senja-di-pantai.jpg", alt: "Matahari senja di tepian pantai" },
    { title: "Ombak Batu Karas", location: "Pesisir Pangandaran", image: "/img/ombak-batu-karas.jpg", alt: "Ombak di Pantai Batu Karas" },
];
var faqs = [
    {
        question: "Apakah harga paket bisa untuk rombongan kantor/keluarga besar?",
        answer: "Bisa. Tersedia harga khusus untuk grup di atas 15 orang. Silakan chat admin untuk penawaran sesuai kebutuhan rombongan."
    },
    {
        question: "Bagaimana sistem pembayarannya setelah klik tombol WhatsApp?",
        answer: "Admin akan mengecek ketersediaan jadwal terlebih dahulu, lalu mengirimkan invoice DP 30% untuk mengunci jadwal. Tidak ada pembayaran di website ini."
    },
    {
        question: "Apakah aman untuk anak-anak dan pemula yang tidak bisa berenang?",
        answer: "Aktivitas air menggunakan pelampung standar dan didampingi pemandu. Mohon informasikan usia dan kondisi peserta kepada admin agar aktivitas dapat disesuaikan."
    },
    {
        question: "Di mana titik kumpul (meeting point) keberangkatan?",
        answer: "Titik kumpul dapat di area Pantai Barat/Timur Pangandaran, Terminal Pangandaran, atau penjemputan langsung di hotel area Pangandaran."
    },
];
var formatRupiah = function (amount) {
    return new Intl.NumberFormat("id-ID", { maximumFractionDigits: 0 }).format(amount);
};
var localToday = function () {
    var today = new Date();
    var offset = today.getTimezoneOffset();
    return new Date(today.getTime() - offset * 60000).toISOString().slice(0, 10);
};
function Home() {
    var _a = react_1.useState(null), activePackage = _a[0], setActivePackage = _a[1];
    var _b = react_1.useState(""), travelerName = _b[0], setTravelerName = _b[1];
    var _c = react_1.useState(""), travelDate = _c[0], setTravelDate = _c[1];
    var _d = react_1.useState(1), travelers = _d[0], setTravelers = _d[1];
    var _e = react_1.useState(""), formError = _e[0], setFormError = _e[1];
    var _f = react_1.useState(0), openFaq = _f[0], setOpenFaq = _f[1];
    var _g = react_1.useState(false), mobileMenuOpen = _g[0], setMobileMenuOpen = _g[1];
    var selectedPackage = packages.find(function (item) { return item.id === activePackage; });
    var openBooking = function (id) {
        setActivePackage(id);
        setFormError("");
    };
    var closeBooking = function () {
        setActivePackage(null);
        setFormError("");
    };
    react_1.useEffect(function () {
        if (activePackage === null)
            return;
        var previousOverflow = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        var handleEscape = function (event) {
            if (event.key === "Escape")
                closeBooking();
        };
        window.addEventListener("keydown", handleEscape);
        return function () {
            document.body.style.overflow = previousOverflow;
            window.removeEventListener("keydown", handleEscape);
        };
    }, [activePackage]);
    var sendWhatsApp = function () {
        if (!selectedPackage)
            return;
        if (!travelerName.trim() || !travelDate) {
            setFormError("Mohon isi nama pemesan dan tanggal keberangkatan.");
            return;
        }
        if (travelDate < localToday()) {
            setFormError("Tanggal keberangkatan tidak boleh sebelum hari ini.");
            return;
        }
        var total = selectedPackage.price * travelers;
        var message = "Halo Jelajah Pangandaran! Saya ingin melakukan pemesanan paket wisata berikut:\n- Paket: " + selectedPackage.title + "\n- Nama Pemesan: " + travelerName.trim() + "\n- Tanggal Wisata: " + travelDate + "\n- Jumlah Peserta: " + travelers + " orang\n- Estimasi Total: Rp " + formatRupiah(total) + "\nMohon info ketersediaan jadwalnya. Terima kasih!";
        window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener,noreferrer");
    };
    return (React.createElement("main", null,
        React.createElement("div", { className: "concept-note" },
            " Contoh Proyek Lala Code Studio ",
            React.createElement("span", { className: "concept-divider" }, "-"),
            " Gambaran website travel & tour"),
        React.createElement("header", { className: "site-header" },
            React.createElement("a", { className: "brand", href: "#beranda", "aria-label": "Jelajah Pangandaran, beranda" },
                React.createElement("span", { className: "brand-mark" },
                    React.createElement(lucide_react_1.Waves, { size: 21 })),
                React.createElement("span", null,
                    "jelajah",
                    React.createElement("span", { className: "brand-accent" }, "."),
                    React.createElement("small", null, "PANGANDARAN"))),
            React.createElement("button", { className: "menu-toggle", onClick: function () { return setMobileMenuOpen(!mobileMenuOpen); }, "aria-label": mobileMenuOpen ? "Tutup menu" : "Buka menu" }, mobileMenuOpen ? React.createElement(lucide_react_1.X, { size: 22 }) : React.createElement(lucide_react_1.Menu, { size: 22 })),
            React.createElement("nav", { className: mobileMenuOpen ? "nav-links nav-open" : "nav-links", "aria-label": "Navigasi utama" },
                React.createElement("a", { onClick: function () { return setMobileMenuOpen(false); }, href: "#paket" }, "Paket wisata"),
                React.createElement("a", { onClick: function () { return setMobileMenuOpen(false); }, href: "#galeri" }, "Galeri"),
                React.createElement("a", { onClick: function () { return setMobileMenuOpen(false); }, href: "#ulasan" }, "Ulasan"),
                React.createElement("a", { onClick: function () { return setMobileMenuOpen(false); }, href: "#faq" }, "FAQ"),
                React.createElement("a", { className: "nav-cta", onClick: function () { return setMobileMenuOpen(false); }, href: "#kontak" },
                    "Hubungi kami ",
                    React.createElement(lucide_react_1.ArrowRight, { size: 15 })))),
        React.createElement("section", { id: "beranda", className: "hero" },
            React.createElement("div", { className: "hero-photo", role: "img", "aria-label": "Laut biru dan pantai tropis Pangandaran" }),
            React.createElement("div", { className: "hero-shade" }),
            React.createElement("div", { className: "hero-content" },
                React.createElement("div", { className: "eyebrow hero-eyebrow" },
                    React.createElement("span", null),
                    " PESISIR SELATAN JAWA BARAT"),
                React.createElement("h1", null,
                    "Waktu terbaikmu",
                    React.createElement("br", null),
                    "ada di ",
                    React.createElement("em", null, "Pangandaran.")),
                React.createElement("p", null, "Dari jernihnya sungai sampai hangatnya senja di tepi laut. Kami siapkan petualangan, kamu tinggal menikmati."),
                React.createElement("div", { className: "hero-actions" },
                    React.createElement("a", { className: "button button-sand", href: "#paket" },
                        "Temukan perjalanan ",
                        React.createElement(lucide_react_1.ArrowRight, { size: 17 })),
                    React.createElement("a", { className: "hero-text-link", href: "#cerita" },
                        "Kenali Pangandaran ",
                        React.createElement(lucide_react_1.ArrowDown, { size: 15 })))),
            React.createElement("div", { className: "hero-caption" },
                React.createElement(lucide_react_1.MapPin, { size: 14 }),
                " Pangandaran, Jawa Barat"),
            React.createElement("div", { className: "hero-index" },
                React.createElement("span", null, "01"),
                " / 06"),
            React.createElement("div", { className: "hero-bottom" },
                React.createElement("span", null,
                    React.createElement(lucide_react_1.Waves, { size: 16 }),
                    " Laut, sungai & cerita lokal"),
                React.createElement("span", null,
                    "6 pengalaman pilihan ",
                    React.createElement(lucide_react_1.ArrowDown, { size: 14 })))),
        React.createElement("section", { id: "cerita", className: "intro-section section-wrap" },
            React.createElement("div", { className: "intro-kicker" },
                React.createElement("span", { className: "eyebrow" }, "LIBURAN DENGAN RASA LOKAL"),
                React.createElement("span", { className: "fine-line" })),
            React.createElement("div", { className: "intro-grid" },
                React.createElement("h2", null,
                    "Tarik napas.",
                    React.createElement("br", null),
                    React.createElement("em", null, "Petualangan"),
                    " dimulai."),
                React.createElement("div", { className: "intro-copy" },
                    React.createElement("p", null, "Pangandaran punya banyak cara untuk membuatmu jatuh hati. Kami merangkai pengalaman pesisir, alam, dan kuliner lokal dalam perjalanan yang terasa lebih dekat."),
                    React.createElement("a", { className: "underlined-link", href: "#paket" },
                        "Lihat pilihan perjalanan ",
                        React.createElement(lucide_react_1.ArrowRight, { size: 16 })))),
            React.createElement("div", { className: "experience-strip" },
                React.createElement("div", null,
                    React.createElement("span", { className: "strip-icon" },
                        React.createElement(lucide_react_1.Compass, { size: 18 })),
                    React.createElement("span", null,
                        React.createElement("b", null, "Alam yang beragam"),
                        React.createElement("small", null, "Pantai, sungai, dan cagar alam"))),
                React.createElement("div", null,
                    React.createElement("span", { className: "strip-icon" },
                        React.createElement(lucide_react_1.Anchor, { size: 18 })),
                    React.createElement("span", null,
                        React.createElement("b", null, "Teman perjalanan lokal"),
                        React.createElement("small", null, "Jelajah ditemani pemandu"))),
                React.createElement("div", null,
                    React.createElement("span", { className: "strip-icon" },
                        React.createElement(lucide_react_1.ShieldCheck, { size: 18 })),
                    React.createElement("span", null,
                        React.createElement("b", null, "Perjalanan terencana"),
                        React.createElement("small", null, "Detail jadwal dan fasilitas jelas"))))),
        React.createElement("section", { id: "paket", className: "packages-section" },
            React.createElement("div", { className: "section-wrap" },
                React.createElement("div", { className: "section-heading" },
                    React.createElement("div", null,
                        React.createElement("span", { className: "eyebrow" }, "PILIH CARA JELAJAHMU"),
                        React.createElement("h2", null,
                            "Perjalanan ",
                            React.createElement("em", null, "pilihan."))),
                    React.createElement("p", null, "Setiap perjalanan punya ceritanya sendiri. Temukan yang paling pas untuk liburanmu.")),
                React.createElement("div", { className: "package-grid" }, packages.map(function (pkg, index) {
                    var isOpen = activePackage === pkg.id;
                    return (React.createElement("article", { className: "package-card " + (isOpen ? "package-expanded" : ""), id: "package-" + pkg.id, key: pkg.id },
                        React.createElement("div", { className: "package-image-wrap" },
                            React.createElement("img", { src: pkg.image, alt: pkg.imageAlt, className: "package-image" }),
                            React.createElement("span", { className: "package-number" },
                                "0",
                                pkg.id,
                                " ",
                                React.createElement("i", null, "/ 06")),
                            React.createElement("span", { className: "package-duration" },
                                React.createElement(lucide_react_1.Clock3, { size: 13 }),
                                " ",
                                pkg.duration)),
                        React.createElement("div", { className: "package-content" },
                            React.createElement("div", { className: "package-dest" },
                                React.createElement(lucide_react_1.MapPin, { size: 13 }),
                                " ",
                                pkg.destinations),
                            React.createElement("h3", null, pkg.title),
                            React.createElement("p", { className: "package-summary" }, pkg.summary),
                            React.createElement("div", { className: "package-card-bottom" },
                                React.createElement("div", null,
                                    React.createElement("small", null, "Mulai dari"),
                                    React.createElement("strong", null,
                                        "Rp ",
                                        formatRupiah(pkg.price),
                                        React.createElement("i", null, " / orang"))),
                                React.createElement("button", { className: "details-toggle", onClick: function () { return openBooking(pkg.id); }, "aria-expanded": isOpen },
                                    "Lihat detail ",
                                    React.createElement(lucide_react_1.ArrowRight, { size: 16 }))))));
                })),
                React.createElement("p", { className: "price-note" }, "Harga dan nama usaha pada halaman ini merupakan data fiktif untuk keperluan contoh."))),
        selectedPackage && (React.createElement("div", { className: "package-modal-backdrop", role: "presentation", onMouseDown: function (event) {
                if (event.target === event.currentTarget)
                    closeBooking();
            } },
            React.createElement("div", { className: "package-modal", role: "dialog", "aria-modal": "true", "aria-labelledby": "package-modal-title" },
                React.createElement("button", { className: "modal-close", type: "button", onClick: closeBooking, "aria-label": "Tutup detail paket" },
                    React.createElement(lucide_react_1.X, { size: 20 })),
                React.createElement("div", { className: "modal-hero" },
                    React.createElement("img", { src: selectedPackage.image, alt: selectedPackage.imageAlt }),
                    React.createElement("div", { className: "modal-hero-overlay" }),
                    React.createElement("div", { className: "modal-hero-copy" },
                        React.createElement("span", { className: "eyebrow" },
                            "PAKET 0",
                            selectedPackage.id,
                            " \u00B7 ",
                            selectedPackage.duration),
                        React.createElement("h3", { id: "package-modal-title" }, selectedPackage.title),
                        React.createElement("p", null,
                            React.createElement(lucide_react_1.MapPin, { size: 13 }),
                            " ",
                            selectedPackage.destinations)),
                    React.createElement("strong", { className: "modal-price" },
                        "Rp ",
                        formatRupiah(selectedPackage.price),
                        React.createElement("small", null, " / orang"))),
                React.createElement("div", { className: "modal-body" },
                    React.createElement("div", { className: "modal-main" },
                        React.createElement("div", { className: "detail-block" },
                            React.createElement("h4", null,
                                React.createElement(lucide_react_1.CalendarDays, { size: 16 }),
                                " Itinerary perjalanan"),
                            React.createElement("ul", { className: "timeline" }, selectedPackage.itinerary.map(function (item) { return React.createElement("li", { key: item }, item); }))),
                        React.createElement("div", { className: "detail-columns" },
                            React.createElement("div", { className: "detail-block" },
                                React.createElement("h4", null,
                                    React.createElement(lucide_react_1.Check, { size: 16 }),
                                    " Termasuk"),
                                React.createElement("ul", { className: "check-list" }, selectedPackage.includes.map(function (item) { return React.createElement("li", { key: item }, item); }))),
                            React.createElement("div", { className: "detail-block" },
                                React.createElement("h4", null,
                                    React.createElement(lucide_react_1.X, { size: 16 }),
                                    " Tidak termasuk"),
                                React.createElement("ul", { className: "exclude-list" }, selectedPackage.excludes.map(function (item) { return React.createElement("li", { key: item }, item); }))))),
                    React.createElement("div", { className: "booking-box modal-booking" },
                        React.createElement("div", { className: "booking-heading" },
                            React.createElement("div", null,
                                React.createElement("span", { className: "eyebrow" }, "MULAI RENCANAKAN"),
                                React.createElement("h4", null, "Pesan perjalananmu")),
                            React.createElement("span", { className: "no-payment" }, "Tanpa pembayaran online")),
                        React.createElement("label", { className: "field-label" },
                            "Nama pemesan",
                            React.createElement("input", { type: "text", value: travelerName, onChange: function (event) { setTravelerName(event.target.value); setFormError(""); }, placeholder: "Nama lengkap", autoComplete: "name" })),
                        React.createElement("label", { className: "field-label" },
                            "Tanggal keberangkatan",
                            React.createElement("input", { type: "date", min: localToday(), value: travelDate, onChange: function (event) { setTravelDate(event.target.value); setFormError(""); } })),
                        React.createElement("div", { className: "booking-row" },
                            React.createElement("div", { className: "field-label" },
                                "Jumlah peserta",
                                React.createElement("div", { className: "quantity-control" },
                                    React.createElement("button", { type: "button", "aria-label": "Kurangi peserta", onClick: function () { return setTravelers(Math.max(1, travelers - 1)); } },
                                        React.createElement(lucide_react_1.Minus, { size: 15 })),
                                    React.createElement("span", null, travelers),
                                    React.createElement("button", { type: "button", "aria-label": "Tambah peserta", onClick: function () { return setTravelers(travelers + 1); } },
                                        React.createElement(lucide_react_1.Plus, { size: 15 })))),
                            React.createElement("div", { className: "total-box" },
                                React.createElement("span", null, "Estimasi total"),
                                React.createElement("strong", null,
                                    "Rp ",
                                    formatRupiah(selectedPackage.price * travelers)),
                                React.createElement("small", null,
                                    "Rp ",
                                    formatRupiah(selectedPackage.price),
                                    " \u00D7 ",
                                    travelers,
                                    " peserta"))),
                        formError && React.createElement("p", { className: "form-error", role: "alert" }, formError),
                        React.createElement("button", { className: "whatsapp-button", type: "button", onClick: sendWhatsApp },
                            React.createElement(WhatsAppIcon, { className: "wa-icon" }),
                            " Pesan via WhatsApp ",
                            React.createElement(lucide_react_1.ArrowRight, { size: 16 })),
                        React.createElement("p", { className: "booking-disclaimer" }, "Jadwal dan ketersediaan akan dikonfirmasi oleh admin melalui WhatsApp.")))))),
        React.createElement("section", { id: "galeri", className: "gallery-section section-wrap" },
            React.createElement("div", { className: "section-heading gallery-heading" },
                React.createElement("div", null,
                    React.createElement("span", { className: "eyebrow" }, "POTONGAN CERITA DARI PANTAI"),
                    React.createElement("h2", null,
                        "Rasanya ingin ",
                        React.createElement("em", null, "kembali."))),
                React.createElement("p", null, "Sudut-sudut Pangandaran yang membuat perjalanan terasa istimewa.")),
            React.createElement("div", { className: "gallery-grid" }, gallery.map(function (item, index) { return React.createElement("a", { className: "gallery-item gallery-item-" + (index + 1), href: "#paket", key: item.title },
                React.createElement("img", { src: item.image, alt: item.alt }),
                React.createElement("span", { className: "gallery-label" },
                    React.createElement("small", null, item.location),
                    React.createElement("strong", null, item.title)),
                React.createElement("span", { className: "gallery-arrow" },
                    React.createElement(lucide_react_1.ArrowRight, { size: 17 }))); })),
            React.createElement("p", { className: "photo-credit" },
                "Foto lokal bersumber dari ",
                React.createElement("a", { href: "https://commons.wikimedia.org/", target: "_blank", rel: "noreferrer" }, "Wikimedia Commons"),
                ". Foto snorkeling sementara menggunakan ",
                React.createElement("a", { href: "https://unsplash.com/license", target: "_blank", rel: "noreferrer" }, "Unsplash License"),
                ".")),
        React.createElement("section", { id: "ulasan", className: "reviews-section" },
            React.createElement("div", { className: "section-wrap" },
                React.createElement("div", { className: "section-heading review-heading" },
                    React.createElement("div", null,
                        React.createElement("span", { className: "eyebrow" }, "CERITA PARA PENJELAJAH"),
                        React.createElement("h2", null,
                            "Kenangan yang ",
                            React.createElement("em", null, "dibawa pulang."))),
                    React.createElement("span", { className: "sample-review-tag" }, "CONTOH ULASAN")),
                React.createElement("div", { className: "review-grid" }, [
                    { name: "Rina & Keluarga", city: "Bandung", tour: "Eksplorasi Pantai & Snorkeling", quote: "Anak-anak senang sekali lihat ikan warna-warni. Pemandunya sabar, itinerary-nya juga santai jadi semua bisa menikmati." },
                    { name: "Dimas Pratama", city: "Jakarta", tour: "Adrenalin Green Canyon", quote: "Green Canyon-nya keren banget, body rafting jadi pengalaman yang nggak terlupakan. Makan siangnya juga enak!" },
                    { name: "Sarah Wijaya", city: "Yogyakarta", tour: "Liburan Lengkap 2 Hari 1 Malam", quote: "Suka karena tinggal menikmati, semuanya sudah terjadwal. Sunset di Pantai Barat jadi penutup hari yang sempurna." },
                ].map(function (review) { return React.createElement("article", { className: "review-card", key: review.name },
                    React.createElement("div", { className: "review-card-top" },
                        React.createElement("span", { className: "review-stars", "aria-label": "Contoh rating 5 dari 5" }, "\u2605\u2605\u2605\u2605\u2605"),
                        React.createElement("span", { className: "review-label" }, "Contoh ulasan")),
                    React.createElement("blockquote", null,
                        "\u201C",
                        review.quote,
                        "\u201D"),
                    React.createElement("div", { className: "review-tour" },
                        React.createElement(lucide_react_1.Sparkles, { size: 14 }),
                        " ",
                        review.tour),
                    React.createElement("div", { className: "review-person" },
                        React.createElement("span", { className: "avatar" }, review.name.slice(0, 1)),
                        React.createElement("span", null,
                            React.createElement("b", null, review.name),
                            React.createElement("small", null, review.city)))); })),
                React.createElement("p", { className: "review-disclaimer" }, "Ulasan dan nama di atas adalah contoh fiktif untuk ilustrasi desain."))),
        React.createElement("section", { id: "faq", className: "faq-section section-wrap" },
            React.createElement("div", { className: "faq-intro" },
                React.createElement("span", { className: "eyebrow" }, "ADA YANG INGIN DITANYAKAN?"),
                React.createElement("h2", null,
                    "Info sebelum",
                    React.createElement("br", null),
                    React.createElement("em", null, "berangkat.")),
                React.createElement("p", null, "Belum menemukan jawaban? Tim kami siap membantu merencanakan perjalananmu."),
                React.createElement("a", { className: "underlined-link", href: "https://wa.me/" + WHATSAPP_NUMBER, target: "_blank", rel: "noreferrer" },
                    React.createElement(WhatsAppIcon, { className: "wa-icon" }),
                    " Tanya lewat WhatsApp ",
                    React.createElement(lucide_react_1.ArrowRight, { size: 16 }))),
            React.createElement("div", { className: "faq-list" }, faqs.map(function (faq, index) { return React.createElement("div", { className: "faq-item " + (openFaq === index ? "faq-active" : ""), key: faq.question },
                React.createElement("button", { onClick: function () { return setOpenFaq(openFaq === index ? null : index); }, "aria-expanded": openFaq === index },
                    React.createElement("span", { className: "faq-index" },
                        "0",
                        index + 1),
                    React.createElement("span", null, faq.question),
                    React.createElement(lucide_react_1.ChevronDown, { size: 18, className: "faq-chevron" })),
                openFaq === index && React.createElement("p", null, faq.answer)); }))),
        React.createElement("section", { id: "kontak", className: "contact-section" },
            React.createElement("div", { className: "contact-photo" }),
            React.createElement("div", { className: "contact-content" },
                React.createElement("span", { className: "eyebrow" }, "SAMPAI JUMPA DI PANGANDARAN"),
                React.createElement("h2", null,
                    "Liburanmu",
                    React.createElement("br", null),
                    "mulai dari ",
                    React.createElement("em", null, "sini.")),
                React.createElement("p", null, "Punya tanggal incaran atau ingin tanya dulu? Ceritakan rencanamu, kami bantu pilihkan perjalanan yang pas."),
                React.createElement("a", { className: "contact-whatsapp", href: "https://wa.me/" + WHATSAPP_NUMBER, target: "_blank", rel: "noreferrer" },
                    React.createElement(WhatsAppIcon, { className: "wa-icon" }),
                    " Chat WhatsApp ",
                    React.createElement(lucide_react_1.ArrowRight, { size: 17 })),
                React.createElement("small", { className: "fictional-number" }, "Nomor contoh: +62 812-3456-7890")),
            React.createElement("div", { className: "contact-side" },
                React.createElement("div", null,
                    React.createElement("span", { className: "eyebrow" }, "KUNJUNGI KAMI"),
                    React.createElement("p", null,
                        "Jl. Pantai Barat No. 45,",
                        React.createElement("br", null),
                        "Pananjung, Pangandaran,",
                        React.createElement("br", null),
                        "Jawa Barat")),
                React.createElement("div", null,
                    React.createElement("span", { className: "eyebrow" }, "JAM OPERASIONAL"),
                    React.createElement("p", null,
                        "Setiap hari",
                        React.createElement("br", null),
                        "08.00 \u2013 20.00 WIB")),
                React.createElement("span", { className: "address-disclaimer" }, "Alamat contoh untuk kebutuhan konsep."))),
        React.createElement("footer", { className: "site-footer" },
            React.createElement("a", { className: "brand footer-brand", href: "#beranda" },
                React.createElement("span", { className: "brand-mark" },
                    React.createElement(lucide_react_1.Waves, { size: 19 })),
                React.createElement("span", null,
                    "jelajah",
                    React.createElement("span", { className: "brand-accent" }, "."),
                    React.createElement("small", null, "PANGANDARAN"))),
            React.createElement("div", { className: "footer-note" }, "Website ini adalah proyek portofolio konsep agen wisata Jelajah Pangandaran."),
            React.createElement("div", { className: "footer-credits" },
                React.createElement("span", null,
                    "Foto lokal dari ",
                    React.createElement("a", { href: "https://commons.wikimedia.org/", target: "_blank", rel: "noreferrer" }, "Wikimedia Commons")),
                React.createElement("span", null,
                    "Foto snorkeling sementara: ",
                    React.createElement("a", { href: packages[0].image, target: "_blank", rel: "noreferrer" }, "Unsplash"),
                    " (Unsplash License)")),
            React.createElement("span", { className: "footer-copy" }, "\u00A9 2025 Jelajah Pangandaran \u00B7 Proyek contoh"))));
}
exports["default"] = Home;
