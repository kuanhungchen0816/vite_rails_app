import { createRoot } from "react-dom/client";
import TodoForm from "../components/TodoForm";

console.log("➕ Todo New Entry Point");

document.addEventListener('DOMContentLoaded', () => {
  const root = document.getElementById("todo-form-root");
  if (root) {
    createRoot(root).render(<TodoForm isEdit={false} />);
    console.log('✅ Todo New React Component Mounted!');
  }
});