// Viteが正しく動作していることを視覚的に確認するためのテストバッジ
export function createViteTestBadge() {
  // テスト用の要素を追加
  const testDiv = document.createElement('div')
  testDiv.id = 'vite-test'
  testDiv.style.cssText = `
    position: fixed;
    bottom: 10px;
    right: 10px;
    background: #42b883;
    color: white;
    padding: 8px 12px;
    border-radius: 4px;
    font-size: 12px;
    z-index: 9999;
    font-family: monospace;
    animation: vitePulse 2s ease-in-out infinite;
  `
  testDiv.textContent = '⚡ Vite Active！'
  
  // CSSアニメーションを追加
  const style = document.createElement('style')
  style.textContent = `
    @keyframes vitePulse {
      0%, 100% {
        opacity: 1;
        transform: scale(1);
      }
      50% {
        opacity: 0.7;
        transform: scale(1.05);
      }
    }
  `
  document.head.appendChild(style)
  document.body.appendChild(testDiv)
  
  console.log('✅ Vite Test Badge Created')
}