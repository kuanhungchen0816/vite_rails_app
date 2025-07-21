import { createRoot } from "react-dom/client";
import HomePage from "../components/HomePage";

console.log("🏠 Home Page Entry Point");

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById("root");
  if (root) {
    // JSONデータを取得
    const pageDataElement = document.getElementById('page-data');
    let pageData: any = {};
    
    if (pageDataElement) {
      try {
        pageData = JSON.parse(pageDataElement.textContent || '{}');
      } catch (e) {
        console.warn('Failed to parse page data:', e);
      }
    }

    // data属性からも取得（バックアップ）
    const title = pageData.title || root.dataset.title;
    const subtitle = pageData.subtitle || root.dataset.subtitle;

    createRoot(root).render(<HomePage title={title} subtitle={subtitle} />);
    console.log('✅ Home Page React Component Mounted!');
  }
});