// Logika bersama layar penonton (index.html) dan mode IFP (ifp.html)
const Live = (() => {
  const SL = ["juri1", "juri2", "juri3"], S = { activeId: null, peserta: {}, hasil: {} }, seen = new Set();
  const A = ASPEK_PENILAIAN;
  function snapshot() {
    const rows = Object.keys(S.peserta).map((id) => {
      const h = S.hasil[id] || {}, t = SL.map((s) => (h[s] ? Number(h[s].total) : null)), got = t.filter((v) => v !== null);
      return { id, ...S.peserta[id], h, t, count: got.length, total: got.reduce((a, b) => a + b, 0) };
    }).sort((a, b) => b.total - a.total || b.count - a.count || Number(a.urutan) - Number(b.urutan));
    rows.forEach((r) => (r.rank = rows.findIndex((x) => x.total === r.total) + 1));
    return { rows, aktif: rows.find((r) => r.id === S.activeId) || null };
  }
  function start(cb, onConn) {
    ["activeId", "peserta", "hasil"].forEach((k) => db.ref("lomba/" + k).on("value", (s) => { S[k] = s.val() ?? (k === "activeId" ? null : {}); cb(); }, (e) => console.error(k, e.code)));
    db.ref(".info/connected").on("value", (s) => onConn && onConn(s.val() === true));
  }
  function tween(el, to, ms = 700) {
    const from = Number(el.dataset.v || 0); el.dataset.v = to;
    if (from === to || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = to; return; }
    const t0 = performance.now();
    (function f(t) { const k = Math.min(1, (t - t0) / ms); el.textContent = Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(f); })(t0);
  }
  function juriHtml(a) {
    return SL.map((s, i) => {
      const d = a && a.h[s];
      if (d) {
        const k = a.id + s, n = !seen.has(k); seen.add(k);
        return `<div class="jc${n ? " new" : ""}"><div><b>${escapeHtml(DATA_JURI[s])}</b><small>${escapeHtml(A.aspek1)} ${Number(d.a1)} · ${escapeHtml(A.aspek2)} ${Number(d.a2)} · ${escapeHtml(A.aspek3)} ${Number(d.a3)}</small></div><div class="sc">${Number(d.total)}</div></div>`;
      }
      if (a) seen.delete(a.id + s);
      return `<div class="jc wait"><div><b>${escapeHtml(DATA_JURI[s])}</b><small>Juri ${i + 1}</small></div><div class="sc">Menilai…</div></div>`;
    }).join("");
  }
  function podHtml(rows) {
    const top = rows.filter((r) => r.total > 0).slice(0, 3), M = ["🥇", "🥈", "🥉"];
    if (!top.length) return "";
    return '<div class="pod">' + [1, 0, 2].filter((i) => top[i]).map((i) => { const r = top[i];
      return `<div class="pd p${i + 1}"><div class="md">${M[Math.min(r.rank, 3) - 1]}</div><b>${escapeHtml(r.namaKelompok)}</b><small>Kelas ${escapeHtml(r.kelas)}</small><div class="ps">${r.total}</div></div>`; }).join("") + "</div>";
  }
  function rowHtml(r, aid) {
    return `<div class="rw${r.id === aid ? " on" : ""}"><span class="rk">${r.total > 0 ? r.rank : "–"}</span><div class="nm"><b>${escapeHtml(r.namaKelompok)}</b> <span class="chip">${escapeHtml(r.kelas)}</span><small>#${escapeHtml(r.urutan)}</small></div><span class="mini">${r.t.map((v) => (v === null ? "–" : v)).join(" · ")}</span><span class="rt">${r.total}</span></div>`;
  }
  return { start, snapshot, tween, juriHtml, podHtml, rowHtml, state: S };
})();
