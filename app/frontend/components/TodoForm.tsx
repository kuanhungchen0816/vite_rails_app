import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  TextField,
  Button,
  FormControlLabel,
  Checkbox,
  Alert
} from '@mui/material';
import { Save as SaveIcon, ArrowBack as ArrowBackIcon } from '@mui/icons-material';

interface Todo {
  id?: number;
  title: string;
  description: string;
  completed: boolean;
  priority: number;
  due_date: string;
}

interface TodoFormProps {
  todo?: Todo | null;
  isEdit?: boolean;
}

const TodoForm: React.FC<TodoFormProps> = ({ todo, isEdit = false }) => {
  const [formData, setFormData] = useState<Todo>({
    title: '',
    description: '',
    completed: false,
    priority: 2,
    due_date: ''
  });
  const [errors, setErrors] = useState<string[]>([]);

  useEffect(() => {
    if (todo && isEdit) {
      setFormData(todo);
    }
  }, [todo, isEdit]);

  const handleChange = (field: keyof Todo) => (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.type === 'checkbox' 
      ? event.target.checked 
      : event.target.value;
    
    setFormData(prev => ({
      ...prev,
      [field]: value
    }));
  };

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    
    // バリデーション
    const newErrors = [];
    if (!formData.title.trim()) {
      newErrors.push('タイトルは必須です');
    }
    
    if (newErrors.length > 0) {
      setErrors(newErrors);
      return;
    }

    setErrors([]);
    
    try {
      const url = isEdit && todo?.id ? `/todos/${todo.id}` : '/todos';
      const method = isEdit ? 'PATCH' : 'POST';
      
      const response = await fetch(url, {
        method: method,
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        },
        body: JSON.stringify({
          todo: {
            title: formData.title,
            description: formData.description,
            completed: formData.completed,
            priority: formData.priority,
            due_date: formData.due_date
          }
        })
      });
      
      if (response.ok) {
        alert(isEdit ? 'Todo が更新されました！' : 'Todo が作成されました！');
        window.location.href = '/todos';
      } else {
        const errorData = await response.json();
        setErrors(errorData.errors || ['送信エラーが発生しました']);
      }
    } catch (error) {
      console.error('Form submission error:', error);
      setErrors(['ネットワークエラーが発生しました']);
    }
  };

  const handleBack = () => {
    window.location.href = '/todos';
  };

  return (
    <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
      <Box sx={{ mb: 3 }}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mb: 2 }}
        >
          一覧に戻る
        </Button>
        
        <Typography variant="h4" component="h1" gutterBottom>
          {isEdit ? '📝 Todo を編集' : '➕ 新しい Todo'}
        </Typography>
      </Box>

      {errors.length > 0 && (
        <Alert severity="error" sx={{ mb: 3 }}>
          {errors.map((error, index) => (
            <div key={index}>{error}</div>
          ))}
        </Alert>
      )}

      <Card>
        <CardContent>
          <Box component="form" onSubmit={handleSubmit}>
            <TextField
              fullWidth
              label="タイトル"
              value={formData.title}
              onChange={handleChange('title')}
              margin="normal"
              required
              error={errors.some(e => e.includes('タイトル'))}
            />

            <TextField
              fullWidth
              label="説明"
              value={formData.description}
              onChange={handleChange('description')}
              margin="normal"
              multiline
              rows={4}
            />

            <TextField
              fullWidth
              label="優先度 (1-3)"
              type="number"
              value={formData.priority}
              onChange={handleChange('priority')}
              margin="normal"
              inputProps={{ min: 1, max: 3 }}
            />

            <TextField
              fullWidth
              label="期限"
              type="date"
              value={formData.due_date}
              onChange={handleChange('due_date')}
              margin="normal"
              InputLabelProps={{
                shrink: true,
              }}
            />

            <FormControlLabel
              control={
                <Checkbox
                  checked={formData.completed}
                  onChange={handleChange('completed')}
                />
              }
              label="完了済み"
              sx={{ mt: 2, mb: 2 }}
            />

            <Box sx={{ mt: 3, display: 'flex', gap: 2 }}>
              <Button
                type="submit"
                variant="contained"
                startIcon={<SaveIcon />}
                fullWidth
              >
                {isEdit ? '更新' : '作成'}
              </Button>
              <Button
                variant="outlined"
                onClick={handleBack}
                fullWidth
              >
                キャンセル
              </Button>
            </Box>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TodoForm;