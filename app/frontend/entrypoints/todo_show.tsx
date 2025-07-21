import { createRoot } from "react-dom/client";
import TodoShow from "../components/TodoShow";

console.log("📄 Todo Show Entry Point");

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById("todo-show-root");
  if (root) {
    // Railsからのデータを取得
    const todoDataElement = document.getElementById('todo-data');
    let todoData = null;
    
    if (todoDataElement) {
      try {
        todoData = JSON.parse(todoDataElement.textContent || '{}');
      } catch (e) {
        console.warn('Failed to parse todo data:', e);
      }
    }
    
    createRoot(root).render(<TodoShow todo={todoData} />);
    console.log('✅ Todo Show React Component Mounted!');
  }
});
