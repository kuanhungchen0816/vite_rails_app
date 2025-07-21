import { createRoot } from "react-dom/client";
import TodoForm from "../components/TodoForm";

console.log("📝 Todo Edit Entry Point");

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById("todo-form-root");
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
    
    createRoot(root).render(<TodoForm todo={todoData} isEdit={true} />);
    console.log('✅ Todo Edit React Component Mounted!');
  }
});

// HMR対応
if (import.meta.hot) {
  import.meta.hot.accept();
}