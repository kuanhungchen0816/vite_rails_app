// To see this message, add the following to the `<head>` section in your
// views/layouts/application.html.erb
//
//    <%= vite_client_tag %>
//    <%= vite_javascript_tag 'application' %>
console.log('Vite ⚡️ Rails')

// If using a TypeScript entrypoint file:
//     <%= vite_typescript_tag 'application' %>
//
// If you want to use .jsx or .tsx, add the extension:
//     <%= vite_javascript_tag 'application.jsx' %>

console.log('Visit the guide for more information: ', 'https://vite-ruby.netlify.app/guide/rails')

// Import styles
import '../styles/home.css'

// Import page modules
import { initHomePage } from '../home.js'

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ DOM loaded with Vite')
  
  // ページにテスト用の要素を追加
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
  testDiv.textContent = '⚡ Vite Active'
  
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

  // Check if we're on the home page
  if (document.querySelector('.home-container')) {
    initHomePage();
  }
});

// Example: Load Rails libraries in Vite.
//
// import * as Turbo from '@hotwired/turbo'
// Turbo.start()
//
// import ActiveStorage from '@rails/activestorage'
// ActiveStorage.start()
//
// // Import all channels.
// const channels = import.meta.globEager('./**/*_channel.js')

// Example: Import a stylesheet in app/frontend/index.css
// import '~/index.css'
