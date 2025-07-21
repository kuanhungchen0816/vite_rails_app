import { createRoot } from "react-dom/client";
import SimpleSidebar from '../components/SimpleSidebar';
import '../styles/home.css'

console.log('Vite ⚡️ Rails')

import { createViteTestBadge } from '../utils/viteTestBadge';

// Initialize page-specific functionality
document.addEventListener('DOMContentLoaded', () => {
  console.log('✅ DOM loaded with Vite')
  
  // Viteテストバッジを表示
  createViteTestBadge();
  
  // サイドバーをマウント
  const sidebarRoot = document.createElement('div');
  sidebarRoot.id = 'sidebar-root';
  document.body.appendChild(sidebarRoot);
  
  createRoot(sidebarRoot).render(<SimpleSidebar />);
  console.log('✅ Sidebar mounted!');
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
