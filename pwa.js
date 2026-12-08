if ("serviceWorker" in navigator) addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
let promptInstall = null;
addEventListener("beforeinstallprompt", (e) => { e.preventDefault(); promptInstall = e; const b = document.getElementById("btnInstall"); if (b) b.hidden = false; });
addEventListener("DOMContentLoaded", () => {
  const b = document.getElementById("btnInstall"); if (!b) return;
  const standalone = matchMedia("(display-mode: standalone)").matches || navigator.standalone;
  if (/iphone|ipad|ipod/i.test(navigator.userAgent) && !standalone) b.hidden = false;
  b.onclick = async () => {
    if (promptInstall) { promptInstall.prompt(); await promptInstall.userChoice; promptInstall = null; b.hidden = true; }
    else alert('Di iPhone/iPad: ketuk tombol Bagikan di Safari, lalu pilih "Tambah ke Layar Utama".');
  };
});
