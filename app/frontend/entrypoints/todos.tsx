import { createRoot } from "react-dom/client";
import TodoList from "../components/TodoList";

console.log("📝 Todo Entry Point");

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById("todos-root");
  if (root) {
    // Railsからのデータを取得
    const todosDataElement = document.getElementById('todos-data');
    let todosData = [];
    
    if (todosDataElement) {
      try {
        todosData = JSON.parse(todosDataElement.textContent || '[]');
      } catch (e) {
        console.warn('Failed to parse todos data:', e);
      }
    }

    createRoot(root).render(<TodoList initialTodos={todosData} />);
    console.log('✅ Todo React Component Mounted!');
  }
});
