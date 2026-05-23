(function () {
  // DOM hazır olduğunda çalıştır
  function addJackbomTvMenu() {
    // Mevcut "Canlı Destek" butonunu bul
    const supportBtn = document.querySelector('a.sb-top-btn.supportbtn');
    if (!supportBtn) {
      console.warn('Canlı Destek butonu bulunamadı, Jackbom Tv menüsü eklenemedi.');
      return;
    }

    // Zaten eklenmişse tekrar ekleme
    if (document.querySelector('a.sb-top-btn.jackbomtv-btn')) return;

    // Yeni menüyü oluştur
    const jackbomBtn = document.createElement('a');
    jackbomBtn.className = 'sb-top-btn jackbomtv-btn';
    jackbomBtn.setAttribute('data-sb-tooltip', 'Jackbom Tv');
    jackbomBtn.setAttribute('aria-label', 'Jackbom Tv');
    jackbomBtn.href = '#'; // Buraya istediğiniz linki koyabilirsiniz, örn: '/jackbom-tv'

    jackbomBtn.innerHTML = `
      <span class="icon" aria-hidden="true">
        <span role="presentation" style="display: inline-flex; width: 20px; height: 20px; line-height: 0;">
          <svg xmlns="http://www.w3.org/2000/svg" data-ds-icon="Tv" viewBox="0 0 24 24" fill="none" class="inline-block shrink-0">
            <path fill="currentColor" d="M21 3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h6v2H7v2h10v-2h-2v-2h6c1.1 0 2-.9 2-2V5c0-1.1-.9-2-2-2zm0 14H3V5h18v12z"/>
          </svg>
        </span>
      </span>
      <span class="sb-top-title">Jackbom Tv</span>
      <span class="sb-top-arrow" aria-hidden="true">›</span>
    `;

    // Tıklama olayı (isteğe bağlı)
    jackbomBtn.addEventListener('click', function (e) {
      e.preventDefault();
      // Buraya yönlendirme veya açılır menü mantığı eklenebilir
      window.location.href = '/jackbom-tv';
    });

    // "Canlı Destek" butonunun hemen altına yerleştir
    supportBtn.insertAdjacentElement('afterend', jackbomBtn);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', addJackbomTvMenu);
  } else {
    addJackbomTvMenu();
  }
})();