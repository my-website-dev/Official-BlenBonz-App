const $ = id => document.getElementById(id);
const pad = n => String(n).padStart(2, '0');
let data, offset = 0;

function show(app, label) {
  $('dl').setAttribute('href', app.file);
  $('dl').hidden = false;
  $('label').textContent = label;
  $('meta').textContent = 'Versi ' + app.version;
}

function render() {
  const up = data.update && data.update.releaseAt ? data.update : null;
  const left = up ? Math.ceil((Date.parse(up.releaseAt) - Date.now() - offset) / 1000) : 0;
  $('count').hidden = !(up && left > 0);
  $('burst').hidden = !up;
  $('burst').textContent = left > 0 ? 'Segera!' : 'Baru!';
  if (!up) return show(data.current, 'Download aplikasi');
  if (left <= 0) return show(up, 'Download update');
  show(data.current, 'Download aplikasi');
  const jam = new Date(up.releaseAt).toLocaleString('id-ID', { day: 'numeric', month: 'long', hour: '2-digit', minute: '2-digit' });
  $('next').textContent = 'Update ' + up.version + ' hadir ' + jam;
  $('h').textContent = pad(Math.floor(left / 3600));
  $('m').textContent = pad(Math.floor(left / 60) % 60);
  $('s').textContent = pad(left % 60);
}

async function load() {
  try {
    const res = await fetch('release.json?t=' + Date.now(), { cache: 'no-store' });
    const server = Date.parse(res.headers.get('date'));
    if (server) offset = server - Date.now(); // tetap akurat kalau jam HP salah
    data = await res.json();
    render();
  } catch {
    if (!data) $('meta').textContent = 'Gagal memuat versi. Muat ulang halaman.';
  }
}
load();
setInterval(() => data && render(), 1000);
setInterval(load, 60000);

// Tilt card dan magnetic button
if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
  const fx = (el, make) => {
    const move = e => {
      const r = el.getBoundingClientRect();
      el.style.transform = make((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5);
    };
    ['pointermove', 'pointerdown'].forEach(t => el.addEventListener(t, move));
    ['pointerleave', 'pointerup', 'pointercancel'].forEach(t => el.addEventListener(t, () => el.style.transform = ''));
  };
  document.querySelectorAll('.tilt').forEach(el =>
    fx(el, (x, y) => `perspective(900px) rotateX(${-y * 5}deg) rotateY(${x * 5}deg)`));
  document.querySelectorAll('.magnetic').forEach(el =>
    fx(el, (x, y) => `translate(${x * 18}px,${y * 14}px) perspective(400px) rotateX(${-y * 18}deg) rotateY(${x * 18}deg)`));
}
