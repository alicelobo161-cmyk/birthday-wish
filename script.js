// Personalize via URL params:
// index.html?name=Rahul&msg=Have%20an%20amazing%20year!&from=Chat

const $ = (id) => document.getElementById(id);

const toNameEl = $("toName");
const msgEl = $("message");
const fromEl = $("fromName");
const shareBtn = $("shareBtn");
const confettiBtn = $("confettiBtn");
const qrLink = $("qrLink");

// Read URL params
const params = new URLSearchParams(location.search);
const name = params.get("name");
const msg = params.get("msg");
const from = params.get("from");

if (name) toNameEl.textContent = name;
if (msg) msgEl.textContent = msg;
if (from) fromEl.textContent = from;

// Build a clean share URL (keeps current params)
function currentUrl() {
  return location.origin + location.pathname + (location.search || "");
}

// Point QR link to qr.html with same params
qrLink.href = "qr.html" + (location.search || "");

// Share button
shareBtn.addEventListener("click", async () => {
  const url = currentUrl();
  try {
    if (navigator.share) {
      await navigator.share({
        title: "Happy Birthday 🎉",
        text: "Open this birthday wish!",
        url,
      });
      return;
    }
    await navigator.clipboard.writeText(url);
    alert("Link copied!");
  } catch (e) {
    // fallback prompt if clipboard blocked
    prompt("Copy this link:", url);
  }
});

// Confetti (lightweight canvas)
const canvas = $("confetti");
const ctx = canvas.getContext("2d");
let W = 0, H = 0;
let pieces = [];

function resize() {
  W = canvas.width = window.innerWidth;
  H = canvas.height = window.innerHeight;
}
window.addEventListener("resize", resize);
resize();

function popConfetti() {
  const count = 180;
  for (let i = 0; i < count; i++) {
    pieces.push({
      x: Math.random() * W,
      y: -20 - Math.random() * 80,
      r: 2 + Math.random() * 4,
      vx: -2 + Math.random() * 4,
      vy: 2 + Math.random() * 5,
      a: Math.random() * Math.PI * 2,
      va: -0.2 + Math.random() * 0.4,
      life: 120 + Math.random() * 80,
    });
  }
}

function tick() {
  ctx.clearRect(0, 0, W, H);

  pieces = pieces.filter((p) => p.life-- > 0 && p.y < H + 30);

  for (const p of pieces) {
    p.x += p.vx;
    p.y += p.vy;
    p.a += p.va;

    ctx.save();
    ctx.translate(p.x, p.y);
    ctx.rotate(p.a);
    ctx.fillRect(-p.r, -p.r, p.r * 2, p.r * 2);
    ctx.restore();
  }

  requestAnimationFrame(tick);
}
tick();

confettiBtn.addEventListener("click", () => {
  popConfetti();
});
