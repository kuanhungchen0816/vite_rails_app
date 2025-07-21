// Homeページのインタラクティブ機能

export function initHomePage() {
  // リアルタイム時刻更新
  function updateCurrentTime() {
    const timeElement = document.getElementById('current-time');
    if (timeElement) {
      const now = new Date();
      const timeString = now.toLocaleDateString('ja-JP') + ' ' + now.toLocaleTimeString('ja-JP');
      timeElement.textContent = timeString;
    }
  }

  // 1秒ごとに時刻を更新
  const timeInterval = setInterval(updateCurrentTime, 1000);

  // ページ離脱時にインターバルをクリア
  window.addEventListener('beforeunload', () => {
    clearInterval(timeInterval);
  });

  // フィーチャーカードのアニメーション効果
  function initFeatureCards() {
    const cards = document.querySelectorAll('.feature-card');
    
    // スクロールで表示されたときにアニメーション
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
          setTimeout(() => {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
          }, index * 100);
        }
      });
    }, { threshold: 0.1 });

    cards.forEach((card) => {
      card.style.opacity = '0';
      card.style.transform = 'translateY(20px)';
      card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
      observer.observe(card);
    });
  }

  // 初期化
  updateCurrentTime();
  initFeatureCards();

  console.log('🏠 Home page initialized!');
}