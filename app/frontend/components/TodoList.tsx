import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  List,
  ListItem,
  ListItemText,
  IconButton,
  Button,
  Checkbox
} from '@mui/material';
import {
  Add as AddIcon,
  Delete as DeleteIcon
} from '@mui/icons-material';

interface Todo {
  id: number;
  title: string;
  description?: string;
  completed: boolean;
  priority?: number;
  due_date?: string;
  created_at?: string;
  updated_at?: string;
}

interface TodoListProps {
  initialTodos?: Todo[];
}

const TodoList: React.FC<TodoListProps> = ({ initialTodos = [] }) => {
  const [todos, setTodos] = useState<Todo[]>(initialTodos);
  const [newTodo, setNewTodo] = useState('');

  const addTodo = async () => {
    if (!newTodo.trim()) return;
    
    try {
      const response = await fetch('/todos', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          todo: {
            title: newTodo.trim(),
            completed: false
          }
        })
      });
      
      if (response.ok) {
        const newTodoData = await response.json();
        setTodos([...todos, newTodoData]);
        setNewTodo('');
      }
    } catch (error) {
      console.error('Error adding todo:', error);
      // フォールバック：ローカルで追加
      const newId = Math.max(...todos.map(t => t.id), 0) + 1;
      setTodos([...todos, { id: newId, title: newTodo.trim(), completed: false }]);
      setNewTodo('');
    }
  };

  const toggleComplete = async (id: number) => {
    const todo = todos.find(t => t.id === id);
    if (!todo) return;
    
    try {
      const response = await fetch(`/todos/${id}`, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          todo: {
            completed: !todo.completed
          }
        })
      });
      
      if (response.ok) {
        setTodos(todos.map(t => 
          t.id === id ? { ...t, completed: !t.completed } : t
        ));
      }
    } catch (error) {
      console.error('Error updating todo:', error);
      // フォールバック：ローカルで更新
      setTodos(todos.map(t => 
        t.id === id ? { ...t, completed: !t.completed } : t
      ));
    }
  };

  const deleteTodo = async (id: number) => {
    try {
      const response = await fetch(`/todos/${id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        }
      });
      
      if (response.ok) {
        setTodos(todos.filter(todo => todo.id !== id));
      }
    } catch (error) {
      console.error('Error deleting todo:', error);
      // フォールバック：ローカルで削除
      setTodos(todos.filter(todo => todo.id !== id));
    }
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
        <Typography variant="h4" component="h1">
          📝 Todo リスト
        </Typography>
        <Button
          variant="contained"
          startIcon={<AddIcon />}
          onClick={() => window.location.href = '/todos/new'}
          color="primary"
        >
          新規作成
        </Button>
      </Box>

      {/* 新規追加フォーム */}
      <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
        <Box sx={{ flexGrow: 1 }}>
          <input
            type="text"
            placeholder="新しいタスクを入力..."
            value={newTodo}
            onChange={(e) => setNewTodo(e.target.value)}
            onKeyPress={(e) => e.key === 'Enter' && addTodo()}
            style={{
              width: '100%',
              padding: '12px',
              border: '1px solid #ddd',
              borderRadius: '4px',
              fontSize: '16px'
            }}
          />
        </Box>
        <Button
          variant="contained"
          onClick={addTodo}
          disabled={!newTodo.trim()}
          startIcon={<AddIcon />}
        >
          追加
        </Button>
      </Box>

      {/* Todoリスト */}
      <Card>
        <CardContent sx={{ p: 0 }}>
          <List>
            {todos.map((todo) => (
              <ListItem key={todo.id} sx={{ borderBottom: '1px solid #f0f0f0' }}>
                <Checkbox
                  checked={todo.completed}
                  onChange={() => toggleComplete(todo.id)}
                  color="primary"
                />
                <ListItemText
                  primary={
                    <Typography
                      component="a"
                      href={`/todos/${todo.id}`}
                      sx={{
                        textDecoration: todo.completed ? 'line-through' : 'none',
                        color: todo.completed ? 'text.secondary' : 'primary.main',
                        cursor: 'pointer',
                        '&:hover': {
                          textDecoration: 'underline'
                        }
                      }}
                    >
                      {todo.title}
                    </Typography>
                  }
                />
                <IconButton
                  edge="end"
                  onClick={() => deleteTodo(todo.id)}
                  color="error"
                  size="small"
                >
                  <DeleteIcon />
                </IconButton>
              </ListItem>
            ))}
          </List>

          {todos.length === 0 && (
            <Box sx={{ textAlign: 'center', py: 4 }}>
              <Typography color="text.secondary">
                タスクがありません
              </Typography>
            </Box>
          )}
        </CardContent>
      </Card>
    </Box>
  );
};

export default TodoList;