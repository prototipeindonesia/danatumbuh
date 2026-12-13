

// Authentication prototype: separate lender and borrower sessions (local demo only).
let selectedAuthRole = "lender";
let selectedRegisterRole = "lender";
let currentRole = "lender";
let currentUserName = "Mitra Dana";
function setAuthMode(mode){
  const login = mode === "login";
  $("#loginForm").classList.toggle("hidden",!login);
  $("#registerForm").classList.toggle("hidden",login);
  $("#loginTab").classList.toggle("active",login);
  $("#registerTab").classList.toggle("active",!login);
  $("#authTitle").textContent = login ? "Masuk ke akunmu" : "Buat akun DanaTumbuh";
  $("#authSubtitle").textContent = login ? "Lanjutkan perjalanan tumbuh bersama DanaTumbuh." : "Mulai langkah baru untuk tumbuh bersama.";
  $("#authSwitch").innerHTML = login ? 'Belum punya akun? <button id="switchToRegister">Daftar sekarang</button>' : 'Sudah punya akun? <button id="switchToLogin">Masuk di sini</button>';
  const sw=$("#switchToRegister"); if(sw) sw.addEventListener("click",()=>setAuthMode("register"));
  const sl=$("#switchToLogin"); if(sl) sl.addEventListener("click",()=>setAuthMode("login"));
}
function chooseRole(role,kind){
  if(kind==="login") selectedAuthRole=role; else selectedRegisterRole=role;
  $$(`[data-${kind}-role]`).forEach(b=>b.classList.toggle("active",b.dataset[`${kind}Role`]===role));
}
function enterApplication(role,name){
  currentRole=role; currentUserName=name|| (role==="borrower"?"Pemilik Usaha":"Mitra Dana");
  $("#loadingTitle").textContent=role==="borrower"?"Menyiapkan dashboard usahamu":"Menyiapkan dashboard pendanaan";
  $("#loadingSubtitle").textContent="Mengamankan sesi dan menyiapkan pengalaman DanaTumbuh...";
  $("#loadingScreen").classList.add("show");
  setTimeout(()=>{
    $("#loadingScreen").classList.remove("show");
    $("#authScreen").style.display="none";
    $(".app-shell").classList.remove("app-hidden");
    $("#roleToggle").textContent=role==="borrower"?"Mode: Peminjam ⌄":"Mode: Pemberi Dana ⌄";
    const sideUser=$(".side-user"); if(sideUser){sideUser.querySelector("strong").textContent=currentUserName;sideUser.querySelector("small").textContent=role==="borrower"?"Akun peminjam demo":"Akun pemberi dana demo";}
    $(".top-avatar").textContent=(currentUserName.split(/\s+/).slice(0,2).map(x=>x[0]).join("")||"DT").toUpperCase();
    $(".avatar").textContent=$(".top-avatar").textContent;
    $(".profile-main h2").textContent=currentUserName;
    $("#lenderDashboard").classList.toggle("hidden",role==="borrower");
    $("#borrowerDashboard").classList.toggle("hidden",role!=="borrower");
    navigate("home");
    toast(role==="borrower"?"Berhasil masuk sebagai Peminjam":"Berhasil masuk sebagai Pemberi Dana");
  },1450);
}
$("#loginTab").addEventListener("click",()=>setAuthMode("login"));
$("#registerTab").addEventListener("click",()=>setAuthMode("register"));
$("#switchToRegister").addEventListener("click",()=>setAuthMode("register"));
$$("[data-auth-role]").forEach(b=>b.addEventListener("click",()=>chooseRole(b.dataset.authRole,"auth")));
$$("[data-register-role]").forEach(b=>b.addEventListener("click",()=>chooseRole(b.dataset.registerRole,"register")));
$$("[data-toggle-password]").forEach(b=>b.addEventListener("click",()=>{const input=$("#"+b.dataset.togglePassword);input.type=input.type==="password"?"text":"password";b.textContent=input.type==="password"?"Lihat":"Sembunyi"}));
$("#loginForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;enterApplication(selectedAuthRole,$("#loginIdentity").value.includes("@")?$("#loginIdentity").value.split("@")[0]:selectedAuthRole==="borrower"?"Pemilik Usaha":"Mitra Dana")});
$("#registerForm").addEventListener("submit",e=>{e.preventDefault();if(!e.currentTarget.reportValidity())return;enterApplication(selectedRegisterRole,$("#registerName").value.trim())});
$("#forgotBtn").addEventListener("click",()=>showModal("Pemulihan kata sandi","Fitur reset kata sandi memerlukan backend dan verifikasi email/nomor HP. Pada prototipe, silakan gunakan form masuk demo."));
$("#termsBtn").addEventListener("click",e=>{e.preventDefault();showModal("Syarat & Ketentuan","Ini adalah prototipe frontend untuk demonstrasi. Tidak menyediakan layanan pendanaan, investasi, atau transaksi uang sungguhan.")});
$("#privacyBtn").addEventListener("click",e=>{e.preventDefault();showModal("Kebijakan Privasi","Jangan masukkan data pribadi atau data keuangan asli. Prototipe ini tidak mengirimkan data ke server.")});
$("#logoutBtn").addEventListener("click",()=>{if(confirm("Keluar dari sesi demo DanaTumbuh?")){ $(".app-shell").classList.add("app-hidden");$("#authScreen").style.display="";setAuthMode("login");toast("Kamu telah keluar dari akun demo");window.scrollTo(0,0)}});
$("#borrowerLearn").addEventListener("click",()=>showModal("Tips mengembangkan usaha","Catat pemasukan dan pengeluaran, pisahkan rekening usaha dan pribadi, dokumentasikan transaksi, serta ajukan modal sesuai kebutuhan dan kemampuan arus kas."));

const businesses = [
 {name:"Kedai Kopi Senja",type:"Kuliner",icon:"☕",risk:"Rendah",target:12000000,raised:8400000,return:"12%*",duration:"6 bulan",desc:"Pengembangan kedai kopi lokal dan pembelian mesin seduh."},
 {name:"Roti Rumah Ibu",type:"Kuliner",icon:"🥐",risk:"Menengah",target:8000000,raised:5200000,return:"11%*",duration:"5 bulan",desc:"Penambahan kapasitas produksi roti rumahan."},
 {name:"Batik Nusa",type:"Fashion",icon:"🧵",risk:"Rendah",target:15000000,raised:9750000,return:"13%*",duration:"8 bulan",desc:"Pengadaan bahan dan pengembangan produk batik."},
 {name:"Toko Sembako Jaya",type:"Perdagangan",icon:"🛒",risk:"Menengah",target:10000000,raised:4300000,return:"10%*",duration:"6 bulan",desc:"Penambahan stok kebutuhan pokok harian."},
 {name:"Sayur Segar Kita",type:"Pertanian",icon:"🥬",risk:"Rendah",target:9000000,raised:7200000,return:"12%*",duration:"4 bulan",desc:"Distribusi sayur segar dari petani sekitar."},
 {name:"Kriya Kayu",type:"Kerajinan",icon:"🪵",risk:"Menengah",target:18000000,raised:6300000,return:"14%*",duration:"9 bulan",desc:"Pembelian peralatan produksi kerajinan kayu."}
];
const activities=[
 {name:"Pendanaan Kedai Kopi Senja",date:"12 Des 2026",amount:"- Rp 2.000.000",status:"Berhasil"},
 {name:"Imbal hasil diterima",date:"10 Des 2026",amount:"+ Rp 125.000",status:"Berhasil"},
 {name:"Pendanaan Batik Nusa",date:"08 Des 2026",amount:"- Rp 1.500.000",status:"Berhasil"},
 {name:"Verifikasi data akun",date:"07 Des 2026",amount:"—",status:"Proses"},
 {name:"Top up saldo",date:"05 Des 2026",amount:"+ Rp 3.000.000",status:"Berhasil"},
 {name:"Pendanaan Toko Sembako Jaya",date:"03 Des 2026",amount:"- Rp 1.000.000",status:"Proses"}
];
const money=n=>"Rp "+new Intl.NumberFormat("id-ID").format(n);
const $=s=>document.querySelector(s);
const $$=s=>document.querySelectorAll(s);
function toast(msg){const t=$("#toast");t.textContent=msg;t.classList.add("show");setTimeout(()=>t.classList.remove("show"),2600)}
function showModal(title,text){$("#modalTitle").textContent=title;$("#modalText").textContent=text;$("#modal").classList.add("show")}
function navigate(page){$$(".page").forEach(p=>p.classList.remove("active"));$("#page-"+page).classList.add("active");$$(".nav-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));$("#pageCrumb").textContent=({home:"Beranda",market:"Marketplace",apply:"Ajukan Modal",activity:"Aktivitas",profile:"Profil Saya"})[page];$("#sidebar").classList.remove("open");window.scrollTo({top:0,behavior:"smooth"})}
function card(b){const pct=Math.round(b.raised/b.target*100);return `<article class="market-card"><div class="market-cover"><span>${b.icon}</span><small class="risk-tag">Risiko ${b.risk.toLowerCase()}</small></div><div class="market-card-body"><h3>${b.name}</h3><p>${b.type} · ${b.duration}</p><div class="progress-head"><span>Terkumpul</span><b>${pct}%</b></div><div class="progress"><span style="width:${pct}%"></span></div><div class="market-meta"><span>Target<b>${money(b.target)}</b></span><span>Imbal hasil indikatif<b>${b.return}</b></span></div><button class="primary-btn" data-business="${b.name}">Lihat peluang →</button></div></article>`}
function renderMarket(){const q=$("#searchInput").value.toLowerCase(),risk=$("#riskFilter").value;const list=businesses.filter(b=>(b.name.toLowerCase().includes(q)||b.type.toLowerCase().includes(q))&&(risk==="all"||b.risk===risk));$("#marketGrid").innerHTML=list.length?list.map(card).join(""):'<div class="panel">Tidak ada usaha yang cocok dengan pencarian.</div>';$$("[data-business]").forEach(btn=>btn.addEventListener("click",()=>{const b=businesses.find(x=>x.name===btn.dataset.business);showModal(b.name,`${b.desc} Target pendanaan ${money(b.target)}. Dana terkumpul ${money(b.raised)}. Profil risiko ${b.risk}. Informasi ini merupakan data ilustrasi. Imbal hasil tidak dijamin dan pendanaan memiliki risiko.`)}))}
function renderHome(){const selected=businesses.slice(0,2);$("#homeOpportunities").innerHTML=selected.map(b=>`<div class="mini-opportunity"><div class="business-icon">${b.icon}</div><div><strong>${b.name}</strong><small>${b.type} · Target ${money(b.target)}</small></div><button data-go="market">Lihat</button></div>`).join("")}
function renderActivity(){const filter=$("#activityFilter").value;$("#activityRows").innerHTML=activities.filter(a=>filter==="all"||a.status===filter).map(a=>`<tr><td>${a.name}</td><td>${a.date}</td><td>${a.amount}</td><td><span class="status ${a.status==="Proses"?"process":""}">${a.status}</span></td></tr>`).join("")}
document.addEventListener("click",e=>{const go=e.target.closest("[data-go]");if(go)navigate(go.dataset.go)});
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
$("#mobileMenu").addEventListener("click",()=>$("#sidebar").classList.toggle("open"));
$("#searchInput").addEventListener("input",renderMarket);$("#riskFilter").addEventListener("change",renderMarket);$("#activityFilter").addEventListener("change",renderActivity);
$("#roleToggle").addEventListener("click",()=>{const next=currentRole==="lender"?"borrower":"lender";currentRole=next;$("#roleToggle").textContent=next==="borrower"?"Mode: Peminjam ⌄":"Mode: Pemberi Dana ⌄";$("#lenderDashboard").classList.toggle("hidden",next==="borrower");$("#borrowerDashboard").classList.toggle("hidden",next!=="borrower");toast(next==="borrower"?"Dashboard Peminjam":"Dashboard Pemberi Dana")});
$("#notifBtn").addEventListener("click",()=>showModal("Notifikasi","Belum ada notifikasi baru. Pengingat transaksi dan pembaruan pendanaan akan tampil di sini."));
$("#helpBtn").addEventListener("click",()=>showModal("Pusat bantuan","Hubungi tim dukungan DanaTumbuh melalui kanal resmi yang nantinya disediakan oleh pengelola aplikasi."));
$("#modalClose").addEventListener("click",()=>$("#modal").classList.remove("show"));$("#modalOk").addEventListener("click",()=>$("#modal").classList.remove("show"));$("#modal").addEventListener("click",e=>{if(e.target.id==="modal")$("#modal").classList.remove("show")});
function updateInstallment(){const amount=Number($("#loanAmount").value)||0,tenor=Number($("#loanTenor").value)||1;$("#installment").textContent=money(Math.ceil(amount/tenor))+" / bulan"}
$("#loanAmount").addEventListener("input",updateInstallment);$("#loanTenor").addEventListener("change",updateInstallment);
$("#loanForm").addEventListener("submit",e=>{e.preventDefault();showModal("Simulasi berhasil dibuat","Terima kasih. Data simulasi pengajuan telah diproses di tampilan demo. Belum ada pengajuan atau transaksi nyata yang dikirim.")});
$("#exportBtn").addEventListener("click",()=>{const rows=[["Aktivitas","Tanggal","Nominal","Status"],...activities.map(a=>[a.name,a.date,a.amount,a.status])];const csv=rows.map(r=>r.map(v=>'"'+String(v).replaceAll('"','""')+'"').join(",")).join("\n");const blob=new Blob(["\ufeff"+csv],{type:"text/csv;charset=utf-8"});const a=document.createElement("a");a.href=URL.createObjectURL(blob);a.download="riwayat-danatumbuh-demo.csv";a.click();URL.revokeObjectURL(a.href);toast("Laporan demo berhasil diunduh")});
$("#editProfile").addEventListener("click",()=>showModal("Edit profil","Pengelolaan profil akan terhubung ke sistem akun pada tahap pengembangan backend."));
renderHome();renderMarket();renderActivity();updateInstallment();

// Extra interactions for refreshed prototype
$$(".bottom-link").forEach(b=>b.addEventListener("click",()=>navigate(b.dataset.page)));
const originalNavigate = navigate;
navigate = function(page){
  originalNavigate(page);
  $$(".bottom-link").forEach(b=>b.classList.toggle("active",b.dataset.page===page));
};
$("#periodBtn").addEventListener("click",()=>showModal("Periode portofolio","Grafik pada prototipe ini menampilkan ilustrasi perkembangan 6 bulan terakhir. Filter periode dinamis akan tersedia setelah data backend terhubung."));
$("#chartOptions").addEventListener("click",()=>showModal("Opsi grafik","Grafik ini adalah data ilustrasi. Pada versi lanjutan, kamu dapat memilih tampilan nilai portofolio, dana tersalurkan, dan imbal hasil."));
$("#goalBtn").addEventListener("click",()=>showModal("Target tumbuh","Buat target pendanaan bulanan, tentukan nominal yang nyaman, dan pantau progresnya. Fitur target saat ini berupa konsep antarmuka."));
$("#learnBtn").addEventListener("click",()=>showModal("Belajar finansial","Tips DanaTumbuh: pahami profil risiko, jangan menempatkan seluruh dana pada satu usaha, baca ringkasan biaya, dan ingat bahwa imbal hasil tidak dijamin."));
// Update active mobile navigation when the desktop sidebar is used.
$$(".nav-link").forEach(b=>b.addEventListener("click",()=>{$$(".bottom-link").forEach(x=>x.classList.toggle("active",x.dataset.page===b.dataset.page))}));
