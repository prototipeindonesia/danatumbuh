// 1. HELPER UTAMA (Dideklarasikan paling atas agar tidak ReferenceError)
const $ = s => document.querySelector(s);
const $$ = s => document.querySelectorAll(s);
const money = n => "Rp " + new Intl.NumberFormat("id-ID").format(n);

// 2. DATA ILUSTRASI
const businesses = [
  { name: "Kedai Kopi Senja", type: "Kuliner", icon: "☕", risk: "Rendah", target: 12000000, raised: 8400000, returnRate: 0.12, returnText: "12%*", duration: "6 bulan", desc: "Pengembangan kedai kopi lokal dan pembelian mesin seduh espresso." },
  { name: "Roti Rumah Ibu", type: "Kuliner", icon: "🥐", risk: "Menengah", target: 8000000, raised: 5200000, returnRate: 0.11, returnText: "11%*", duration: "5 bulan", desc: "Penambahan kapasitas oven dan produksi roti rumahan harian." },
  { name: "Batik Nusa", type: "Fashion", icon: "🧵", risk: "Rendah", target: 15000000, raised: 9750000, returnRate: 0.13, returnText: "13%*", duration: "8 bulan", desc: "Pengadaan bahan kain premium dan pengembangan motif batik modern." },
  { name: "Toko Sembako Jaya", type: "Perdagangan", icon: "🛒", risk: "Menengah", target: 10000000, raised: 4300000, returnRate: 0.10, returnText: "10%*", duration: "6 bulan", desc: "Penambahan stok kebutuhan pokok harian menjelang musim ramai." },
  { name: "Sayur Segar Kita", type: "Pertanian", icon: "🥬", risk: "Rendah", target: 9000000, raised: 7200000, returnRate: 0.12, returnText: "12%*", duration: "4 bulan", desc: "Distribusi sayur hidroponik dan organik segar dari petani sekitar." },
  { name: "Kriya Kayu", type: "Kerajinan", icon: "🪵", risk: "Menengah", target: 18000000, raised: 6300000, returnRate: 0.14, returnText: "14%*", duration: "9 bulan", desc: "Pembelian peralatan produksi furnitur dan kerajinan kayu ekspor." }
];

const activities = [
  { name: "Pendanaan Kedai Kopi Senja", date: "12 Des 2026", amount: "- Rp 2.000.000", status: "Berhasil" },
  { name: "Imbal hasil diterima", date: "10 Des 2026", amount: "+ Rp 125.000", status: "Berhasil" },
  { name: "Pendanaan Batik Nusa", date: "08 Des 2026", amount: "- Rp 1.500.000", status: "Berhasil" },
  { name: "Verifikasi data akun", date: "07 Des 2026", amount: "—", status: "Proses" },
  { name: "Top up saldo", date: "05 Des 2026", amount: "+ Rp 3.000.000", status: "Berhasil" },
  { name: "Pendanaan Toko Sembako Jaya", date: "03 Des 2026", amount: "- Rp 1.000.000", status: "Proses" }
];

let selectedAuthRole = "lender";
let selectedRegisterRole = "lender";
let currentRole = "lender";
let currentUserName = "Mitra Dana";
let portfolioTotal = 8500000;
let disbursedTotal = 6000000;

// 3. NOTIFIKASI TOAST & MODAL
function toast(msg) {
  const t = $("#toast");
  if (!t) return;
  t.textContent = msg;
  t.classList.add("show");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => t.classList.remove("show"), 2700);
}

function showModal(title, text, extraHtml = "", icon = "✦") {
  $("#modalIcon").textContent = icon;
  $("#modalTitle").textContent = title;
  $("#modalBody").innerHTML = `<p>${text}</p>${extraHtml}`;
  $("#modal").classList.add("show");
}

function closeModal() {
  $("#modal").classList.remove("show");
}

// 4. NAVIGASI HALAMAN & SIDEBAR
function navigate(page) {
  $$(".page").forEach(p => p.classList.remove("active"));
  const targetPage = $("#page-" + page);
  if (targetPage) targetPage.classList.add("active");

  $$(".nav-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));
  $$(".bottom-link").forEach(b => b.classList.toggle("active", b.dataset.page === page));

  const labels = {
    home: "Beranda",
    market: "Marketplace",
    apply: "Ajukan Modal",
    activity: "Aktivitas",
    profile: "Profil Saya"
  };
  $("#pageCrumb").textContent = labels[page] || "Beranda";
  toggleSidebar(false);
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleSidebar(force) {
  const sidebar = $("#sidebar");
  const backdrop = $("#sidebarBackdrop");
  const isOpen = typeof force === "boolean" ? force : !sidebar.classList.contains("open");
  sidebar.classList.toggle("open", isOpen);
  backdrop.classList.toggle("show", isOpen);
}

// 5. AUTENTIKASI & PERAN (PEMBERI DANA / PEMINJAM)
function setAuthMode(mode) {
  const login = mode === "login";
  $("#loginForm").classList.toggle("hidden", !login);
  $("#registerForm").classList.toggle("hidden", login);
  $("#loginTab").classList.toggle("active", login);
  $("#registerTab").classList.toggle("active", !login);
  $("#authTitle").textContent = login ? "Masuk ke akunmu" : "Buat akun DanaTumbuh";
  $("#authSubtitle").textContent = login
    ? "Lanjutkan perjalanan tumbuh bersama DanaTumbuh."
    : "Mulai langkah baru untuk tumbuh bersama.";
  $("#authSwitch").innerHTML = login
    ? 'Belum punya akun? <button type="button" id="switchToRegister">Daftar sekarang</button>'
    : 'Sudah punya akun? <button type="button" id="switchToLogin">Masuk di sini</button>';

  const sw = $("#switchToRegister");
  if (sw) sw.addEventListener("click", () => setAuthMode("register"));
  const sl = $("#switchToLogin");
  if (sl) sl.addEventListener("click", () => setAuthMode("login"));
}

function chooseRole(role, kind) {
  if (kind === "auth") selectedAuthRole = role;
  else selectedRegisterRole = role;
  $$(`[data-${kind}-role]`).forEach(b =>
    b.classList.toggle("active", b.dataset[`${kind}Role`] === role)
  );
}

function syncRoleUI(role) {
  currentRole = role;
  const isBorrower = role === "borrower";
  $("#roleToggle").innerHTML = isBorrower
    ? "Mode: Peminjam <span>⇄</span>"
    : "Mode: Pemberi Dana <span>⇄</span>";
  $("#lenderDashboard").classList.toggle("hidden", isBorrower);
  $("#borrowerDashboard").classList.toggle("hidden", !isBorrower);
  $("#profileRoleLabel").textContent = isBorrower ? "Peminjam (UMKM)" : "Pemberi Dana";
  const sideUserSmall = $(".side-user small");
  if (sideUserSmall) {
    sideUserSmall.textContent = isBorrower ? "Akun peminjam demo" : "Akun pemberi dana demo";
  }
}

function enterApplication(role, name, email = "mitra.dana@email.com", phone = "0812-3456-7890") {
  currentUserName = name || (role === "borrower" ? "Pemilik Usaha" : "Mitra Dana");
  const initials = (currentUserName.split(/\s+/).slice(0, 2).map(x => x[0]).join("") || "DT").toUpperCase();

  $("#loadingTitle").textContent = role === "borrower"
    ? "Menyiapkan dashboard usahamu"
    : "Menyiapkan dashboard pendanaan";
  $("#loadingSubtitle").textContent = "Mengamankan sesi dan menyiapkan pengalaman DanaTumbuh...";
  $("#loadingScreen").classList.add("show");

  setTimeout(() => {
    $("#loadingScreen").classList.remove("show");
    $("#authScreen").style.display = "none";
    $(".app-shell").classList.remove("app-hidden");

    const firstName = currentUserName.split(/\s+/)[0];
    $("#welcomeGreeting").innerHTML = `Selamat datang, ${firstName}! <span>👋</span>`;
    $(".side-user strong").textContent = currentUserName;
    $(".top-avatar").textContent = initials;
    $(".avatar").textContent = initials;
    $(".profile-avatar").textContent = initials;
    $(".profile-main h2").textContent = currentUserName;
    $("#profileEmail").textContent = email;
    $("#profilePhone").textContent = phone;

    syncRoleUI(role);
    navigate("home");
    toast(role === "borrower" ? "Berhasil masuk sebagai Peminjam" : "Berhasil masuk sebagai Pemberi Dana");
  }, 1100);
}

// 6. RENDER MARKETPLACE, BERANDA & AKTIVITAS
function card(b) {
  const pct = Math.min(100, Math.round((b.raised / b.target) * 100));
  const riskClass = b.risk === "Menengah" ? "medium" : "";
  return `
    <article class="market-card">
      <div class="market-cover">
        <span>${b.icon}</span>
        <small class="risk-tag ${riskClass}">Risiko ${b.risk.toLowerCase()}</small>
      </div>
      <div class="market-card-body">
        <h3>${b.name}</h3>
        <p>${b.type} · Tenor ${b.duration}</p>
        <div class="progress-head"><span>Terkumpul</span><b>${pct}%</b></div>
        <div class="progress"><span style="width:${pct}%"></span></div>
        <div class="market-meta">
          <span>Target<b>${money(b.target)}</b></span>
          <span>Imbal hasil indikatif<b>${b.returnText}</b></span>
        </div>
        <button class="primary-btn" data-business="${b.name}">Lihat peluang →</button>
      </div>
    </article>`;
}

function openBusinessModal(b) {
  const simHtml = `
    <div class="modal-sim-box">
      <label for="simFundInput">Simulasi nominal pendanaan (Rp)</label>
      <input id="simFundInput" type="number" min="100000" step="100000" value="1000000">
      <div class="modal-sim-result">
        <span>Estimasi imbal hasil (${b.returnText}):</span>
        <b id="simReturnOutput">${money(Math.round(1000000 * b.returnRate))}</b>
      </div>
    </div>
    <button class="primary-btn full-btn" id="confirmSimFund" style="margin-bottom:8px">Simulasikan Pendanaan →</button>
  `;

  showModal(
    b.name,
    `${b.desc} Target pendanaan ${money(b.target)} (terkumpul ${money(b.raised)}). Profil risiko ${b.risk}.`,
    simHtml,
    b.icon
  );
  $("#modalOk").textContent = "Tutup";

  const input = $("#simFundInput");
  const output = $("#simReturnOutput");
  input.addEventListener("input", () => {
    const val = Math.max(0, Number(input.value) || 0);
    output.textContent = money(Math.round(val * b.returnRate));
  });

  $("#confirmSimFund").addEventListener("click", () => {
    const val = Math.max(100000, Number(input.value) || 1000000);
    b.raised = Math.min(b.target, b.raised + val);
    portfolioTotal += val;
    disbursedTotal += val;
    $("#statTotalPortfolio").textContent = money(portfolioTotal);
    $("#chartMainVal").textContent = money(portfolioTotal);
    $("#statDisbursed").textContent = money(disbursedTotal);

    activities.unshift({
      name: `Simulasi Pendanaan ${b.name}`,
      date: "13 Des 2026",
      amount: `- ${money(val)}`,
      status: "Berhasil"
    });

    renderMarket();
    renderHome();
    renderActivity();
    closeModal();
    $("#modalOk").textContent = "Mengerti";
    toast(`Simulasi pendanaan ${money(val)} ke ${b.name} dicatat!`);
  });
}

function renderMarket() {
  const q = $("#searchInput").value.toLowerCase();
  const risk = $("#riskFilter").value;
  const list = businesses.filter(
    b =>
      (b.name.toLowerCase().includes(q) || b.type.toLowerCase().includes(q)) &&
      (risk === "all" || b.risk === risk)
  );
  $("#marketGrid").innerHTML = list.length
    ? list.map(card).join("")
    : '<div class="panel">Tidak ada usaha yang cocok dengan pencarianmu.</div>';

  $$("[data-business]").forEach(btn =>
    btn.addEventListener("click", () => {
      const b = businesses.find(x => x.name === btn.dataset.business);
      if (b) openBusinessModal(b);
    })
  );
}

function renderHome() {
  const selected = businesses.slice(0, 2);
  $("#homeOpportunities").innerHTML = selected
    .map(
      b => `
      <div class="mini-opportunity">
        <div class="business-icon">${b.icon}</div>
        <div>
          <strong>${b.name}</strong>
          <small>${b.type} · Target ${money(b.target)}</small>
        </div>
        <button data-go="market">Lihat</button>
      </div>`
    )
    .join("");
}

function renderActivity() {
  const filter = $("#activityFilter").value;
  const filtered = activities.filter(a => filter === "all" || a.status === filter);
  $("#activityRows").innerHTML = filtered
    .map(
      a => `
      <tr>
        <td>${a.name}</td>
        <td>${a.date}</td>
        <td>${a.amount}</td>
        <td><span class="status ${a.status === "Proses" ? "process" : ""}">${a.status}</span></td>
      </tr>`
    )
    .join("");

  $("#actTotal").textContent = activities.length;
  $("#actSuccess").textContent = activities.filter(a => a.status === "Berhasil").length;
  $("#actProcess").textContent = activities.filter(a => a.status === "Proses").length;
}

// 7. EVENT LISTENERS
$("#loginTab").addEventListener("click", () => setAuthMode("login"));
$("#registerTab").addEventListener("click", () => setAuthMode("register"));
$("#switchToRegister").addEventListener("click", () => setAuthMode("register"));

$$("[data-auth-role]").forEach(b =>
  b.addEventListener("click", () => chooseRole(b.dataset.authRole, "auth"))
);
$$("[data-register-role]").forEach(b =>
  b.addEventListener("click", () => chooseRole(b.dataset.registerRole, "register"))
);

$$("[data-toggle-password]").forEach(b =>
  b.addEventListener("click", () => {
    const input = $("#" + b.dataset.togglePassword);
    input.type = input.type === "password" ? "text" : "password";
    b.textContent = input.type === "password" ? "Lihat" : "Sembunyi";
  })
);

$("#loginForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  const rawId = $("#loginIdentity").value.trim();
  const isEmail = rawId.includes("@");
  const displayName = isEmail
    ? rawId.split("@")[0].replace(/[._]/g, " ").replace(/\b\w/g, c => c.toUpperCase())
    : selectedAuthRole === "borrower" ? "Pemilik Usaha" : "Mitra Dana";
  enterApplication(
    selectedAuthRole,
    displayName,
    isEmail ? rawId : "mitra.dana@email.com",
    !isEmail ? rawId : "0812-3456-7890"
  );
});

$("#registerForm").addEventListener("submit", e => {
  e.preventDefault();
  if (!e.currentTarget.reportValidity()) return;
  enterApplication(
    selectedRegisterRole,
    $("#registerName").value.trim(),
    $("#registerEmail").value.trim(),
    $("#registerPhone").value.trim()
  );
});

$("#forgotBtn").addEventListener("click", () =>
  showModal("Pemulihan kata sandi", "Fitur reset kata sandi memerlukan backend dan verifikasi email/nomor HP. Pada prototipe ini, silakan gunakan form masuk demo dengan kata sandi bebas.")
);
$("#termsBtn").addEventListener("click", e => {
  e.preventDefault();
  showModal("Syarat & Ketentuan", "Ini adalah prototipe frontend untuk demonstrasi. Tidak menyediakan layanan pendanaan, investasi, atau transaksi uang sungguhan.");
});
$("#privacyBtn").addEventListener("click", e => {
  e.preventDefault();
  showModal("Kebijakan Privasi", "Jangan masukkan data pribadi atau data keuangan asli. Prototipe ini tidak mengirimkan data ke server.");
});

$("#logoutBtn").addEventListener("click", () => {
  if (confirm("Keluar dari sesi demo DanaTumbuh?")) {
    $(".app-shell").classList.add("app-hidden");
    $("#authScreen").style.display = "";
    setAuthMode("login");
    toast("Kamu telah keluar dari akun demo");
    window.scrollTo(0, 0);
  }
});

document.addEventListener("click", e => {
  const go = e.target.closest("[data-go]");
  if (go) navigate(go.dataset.go);
});

$$(".nav-link").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
$$(".bottom-link").forEach(b => b.addEventListener("click", () => navigate(b.dataset.page)));
$("#mobileMenu").addEventListener("click", () => toggleSidebar());
$("#sidebarBackdrop").addEventListener("click", () => toggleSidebar(false));

$("#searchInput").addEventListener("input", renderMarket);
$("#riskFilter").addEventListener("change", renderMarket);
$("#activityFilter").addEventListener("change", renderActivity);

$("#roleToggle").addEventListener("click", () => {
  const next = currentRole === "lender" ? "borrower" : "lender";
  syncRoleUI(next);
  toast(next === "borrower" ? "Beralih ke Dashboard Peminjam" : "Beralih ke Dashboard Pemberi Dana");
});

$("#notifBtn").addEventListener("click", () =>
  showModal("Notifikasi", "Belum ada notifikasi baru. Pengingat transaksi dan pembaruan pendanaan akan tampil di sini.", "", "🔔")
);
$("#helpBtn").addEventListener("click", () =>
  showModal("Pusat bantuan", "Hubungi tim dukungan DanaTumbuh melalui kanal resmi yang nantinya disediakan oleh pengelola aplikasi.", "", "💬")
);
$("#periodBtn").addEventListener("click", () =>
  showModal("Periode portofolio", "Grafik pada prototipe ini menampilkan ilustrasi perkembangan 6 bulan terakhir. Filter periode dinamis akan tersedia setelah data backend terhubung.", "", "📅")
);
$("#chartOptions").addEventListener("click", () =>
  showModal("Opsi grafik", "Grafik ini adalah data ilustrasi. Pada versi lanjutan, kamu dapat memilih tampilan nilai portofolio, dana tersalurkan, dan imbal hasil.", "", "📊")
);
$("#goalBtn").addEventListener("click", () =>
  showModal("Target tumbuh", "Buat target pendanaan bulanan, tentukan nominal yang nyaman, dan pantau progresnya. Fitur target saat ini berupa konsep antarmuka.", "", "🎯")
);
$("#learnBtn").addEventListener("click", () =>
  showModal("Belajar finansial", "Tips DanaTumbuh: pahami profil risiko, lakukan diversifikasi pada beberapa usaha, baca ringkasan biaya, dan ingat bahwa imbal hasil tidak dijamin.", "", "💡")
);
$("#borrowerLearn").addEventListener("click", () =>
  showModal("Tips mengembangkan usaha", "Catat pemasukan dan pengeluaran secara rutin, pisahkan rekening usaha dan pribadi, dokumentasikan transaksi, serta ajukan modal sesuai kebutuhan arus kas.", "", "💡")
);

$("#modalClose").addEventListener("click", () => { closeModal(); $("#modalOk").textContent = "Mengerti"; });
$("#modalOk").addEventListener("click", () => { closeModal(); $("#modalOk").textContent = "Mengerti"; });
$("#modal").addEventListener("click", e => {
  if (e.target.id === "modal") { closeModal(); $("#modalOk").textContent = "Mengerti"; }
});

function updateInstallment() {
  const amount = Number($("#loanAmount").value) || 0;
  const tenor = Number($("#loanTenor").value) || 1;
  $("#installment").textContent = money(Math.ceil(amount / tenor)) + " / bulan";
}
$("#loanAmount").addEventListener("input", updateInstallment);
$("#loanTenor").addEventListener("change", updateInstallment);

$("#loanForm").addEventListener("submit", e => {
  e.preventDefault();
  const bizName = $("#applyBusiness").value.trim() || "Usaha Baru";
  const amount = Number($("#loanAmount").value) || 5000000;

  $("#borrowerStatusText").textContent = "Sedang ditinjau";
  $("#borrowerStatusSub").textContent = `Pengajuan ${bizName} (${money(amount)})`;
  $("#borrowerStepCount").textContent = "2/5";

  activities.unshift({
    name: `Pengajuan Modal: ${bizName}`,
    date: "13 Des 2026",
    amount: money(amount),
    status: "Proses"
  });
  renderActivity();

  showModal(
    "Simulasi berhasil dibuat",
    `Pengajuan modal untuk "${bizName}" sebesar ${money(amount)} telah diproses di tampilan demo dan status pada Dashboard Peminjam telah diperbarui.`,
    "",
    "✅"
  );
});

$("#exportBtn").addEventListener("click", () => {
  const rows = [
    ["Aktivitas", "Tanggal", "Nominal", "Status"],
    ...activities.map(a => [a.name, a.date, a.amount, a.status])
  ];
  const csv = rows.map(r => r.map(v => '"' + String(v).replaceAll('"', '""') + '"').join(",")).join("\n");
  const blob = new Blob(["\ufeff" + csv], { type: "text/csv;charset=utf-8" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = "riwayat-danatumbuh-demo.csv";
  a.click();
  URL.revokeObjectURL(a.href);
  toast("Laporan CSV demo berhasil diunduh");
});

$("#editProfile").addEventListener("click", () =>
  showModal("Edit profil", "Pengelolaan profil akan terhubung ke sistem akun pada tahap pengembangan backend.", "", "👤")
);

// INISIALISASI AWAL
renderHome();
renderMarket();
renderActivity();
updateInstallment();
