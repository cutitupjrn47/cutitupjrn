/* ============================================================
   CUT IT UP J R N — site config + player
   ------------------------------------------------------------
   ★ FILL THESE IN ★
   ============================================================ */
const CONFIG = {
  paypalMe: "",   // leave empty for Cash App only — the PayPal button hides itself
  cashApp: "https://cash.app/$JrnJProducedIt",     // Jay's Cash App tag
  contactEmail: "cutitupjrn@gmail.com",
  instagram: "https://instagram.com/cutitupjrn47",
};

/* License tiers — change names/prices freely. Prices also show
   on the license cards via data-price="mp3|wav|unlimited". */
const LICENSES = {
  mp3:       { name: "MP3 Lease", price: 29.99 },
  wav:       { name: "WAV Lease", price: 79.99 },
  unlimited: { name: "Unlimited", price: 199.99 },
};

/* Beats — drop an .mp3 into beats/ and add one line here. */
const TRACKS = [
  { title: "rollout130", file: "beats/rollout130.mp3", bpm: "150", tags: "rage · hyperpop" },
  // { title: "your-next-beat", file: "beats/your-next-beat.mp3", bpm: "140", tags: "underground" },
];

const DEFAULT_ART = "assets/hero.png";
const money = n => "$" + n.toFixed(2);

/* ============ player ============ */
const audio = new Audio();
let currentIndex = -1;
let isPlaying = false;

const $ = id => document.getElementById(id);
const trackList = $("track-list"), playerBar = $("player-bar");

function fmt(sec) {
  if (!isFinite(sec)) return "0:00";
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60);
  return m + ":" + String(s).padStart(2, "0");
}

function renderTracks() {
  trackList.innerHTML = "";
  TRACKS.forEach((t, i) => {
    const row = document.createElement("div");
    row.className = "track" + (i === currentIndex ? " playing" : "");
    row.innerHTML =
      '<img src="' + DEFAULT_ART + '" alt="cover">' +
      '<div class="track-meta"><h3>' + t.title + '</h3><p>' +
      (t.bpm ? t.bpm + " BPM" : "") + (t.tags ? " · " + t.tags : "") + "</p></div>" +
      '<button class="track-play" aria-label="Play ' + t.title + '">' +
      (i === currentIndex && isPlaying ? "⏸" : "▶") + "</button>" +
      '<button class="btn btn-gold btn-sm buy-btn">Buy</button>';
    row.querySelector(".track-play").onclick = () => toggleTrack(i);
    row.querySelector(".buy-btn").onclick = () => openModal(i);
    trackList.appendChild(row);
  });
}

function loadTrack(i) {
  currentIndex = i;
  audio.src = TRACKS[i].file;
  $("pb-title").textContent = TRACKS[i].title;
  playerBar.classList.remove("hidden");
  renderTracks();
}

function toggleTrack(i) {
  if (i === currentIndex && isPlaying) { audio.pause(); return; }
  if (i !== currentIndex) loadTrack(i);
  audio.play();
}
function step(d) {
  if (!TRACKS.length) return;
  loadTrack((currentIndex + d + TRACKS.length) % TRACKS.length);
  audio.play();
}

audio.onplay = () => { isPlaying = true; renderTracks(); $("pb-play").textContent = "⏸"; };
audio.onpause = () => { isPlaying = false; renderTracks(); $("pb-play").textContent = "▶"; };
audio.onended = () => step(1);
audio.ontimeupdate = () => {
  $("pb-time").textContent = fmt(audio.currentTime) + " / " + fmt(audio.duration);
  if (audio.duration) $("pb-seek").value = (audio.currentTime / audio.duration) * 100;
};

$("pb-play").onclick = () => { if (currentIndex < 0) { loadTrack(0); audio.play(); } else isPlaying ? audio.pause() : audio.play(); };
$("pb-prev").onclick = () => step(-1);
$("pb-next").onclick = () => step(1);
$("pb-seek").oninput = e => { if (audio.duration) audio.currentTime = (e.target.value / 100) * audio.duration; };
$("pb-buy").onclick = () => openModal(currentIndex);

/* ============ buy modal ============ */
const modal = $("buy-modal");
function payLinks(licenseId) {
  const price = LICENSES[licenseId].price.toFixed(2);
  // PayPal.Me supports an amount path: paypal.me/YourName/29.99
  const pp = CONFIG.paypalMe.replace(/\/$/, "") + "/" + price;
  return { paypal: pp, cashapp: CONFIG.cashApp };
}
function openModal(i) {
  if (i < 0 || !TRACKS[i]) return;
  if (i !== currentIndex) { /* buying without playing is fine */ }
  $("modal-track").textContent = TRACKS[i].title;
  $("modal-license").value = "wav";
  refreshModal(i);
  modal.dataset.track = i;
  modal.classList.remove("hidden");
}
function refreshModal(i) {
  const lic = $("modal-license").value;
  $("modal-price").textContent = money(LICENSES[lic].price);
  const links = payLinks(lic);
  // Cash App only when no PayPal is configured — hide the PayPal button.
  $("pay-paypal").style.display = CONFIG.paypalMe ? "" : "none";
  if (CONFIG.paypalMe) $("pay-paypal").href = links.paypal;
  $("pay-cashapp").href = links.cashapp;
}
$("modal-license").onchange = () => refreshModal(Number(modal.dataset.track));
$("modal-close").onclick = () => modal.classList.add("hidden");
modal.addEventListener("click", e => { if (e.target === modal) modal.classList.add("hidden"); });

/* ============ init ============ */
document.querySelectorAll("[data-price]").forEach(el => {
  el.textContent = money(LICENSES[el.dataset.price].price);
});
$("contact-email").href = "mailto:" + CONFIG.contactEmail;
$("contact-email").textContent = CONFIG.contactEmail;
$("contact-ig").href = CONFIG.instagram;
renderTracks();
