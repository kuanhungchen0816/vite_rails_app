import React, { useState, useEffect } from 'react';
import {
  Box,
  Card,
  CardContent,
  Typography,
  Button,
  Chip,
  Alert,
  Divider
} from '@mui/material';
import {
  Edit as EditIcon,
  Delete as DeleteIcon,
  ArrowBack as ArrowBackIcon,
  CheckCircle as CheckCircleIcon,
  RadioButtonUnchecked as RadioButtonUncheckedIcon
} from '@mui/icons-material';

interface Todo {
  id: number;
  title: string;
  description: string;
  completed: boolean;
  priority: number;
  due_date: string | null;
  created_at: string;
  updated_at: string;
}

interface TodoShowProps {
  todo: Todo | null;
}

const TodoShow: React.FC<TodoShowProps> = ({ todo: initialTodo }) => {
  const [todo, setTodo] = useState<Todo | null>(initialTodo);
  const [error, setError] = useState<string | null>(null);

  const getPriorityText = (priority: number) => {
    switch (priority) {
      case 1: return '高';
      case 2: return '中';
      case 3: return '低';
      default: return '未設定';
    }
  };

  const getPriorityColor = (priority: number) => {
    switch (priority) {
      case 1: return 'error';
      case 2: return 'warning';
      case 3: return 'info';
      default: return 'default';
    }
  };

  const handleEdit = () => {
    if (todo) {
      window.location.href = `/todos/${todo.id}/edit`;
    }
  };

  const handleDelete = async () => {
    if (!todo || !confirm('本当に削除しますか？')) return;
    
    try {
      const response = await fetch(`/todos/${todo.id}`, {
        method: 'DELETE',
        headers: {
          'Accept': 'application/json',
          'X-CSRF-Token': document.querySelector('meta[name="csrf-token"]')?.getAttribute('content') || ''
        }
      });
      
      if (response.ok) {
        alert('Todo が削除されました！');
        window.location.href = '/todos';
      } else {
        alert('削除に失敗しました');
      }
    } catch (error) {
      console.error('Delete error:', error);
      alert('削除中にエラーが発生しました');
    }
  };

  const handleBack = () => {
    window.location.href = '/todos';
  };

  if (error || !todo) {
    return (
      <Box sx={{ maxWidth: 600, mx: 'auto', p: 3 }}>
        <Alert severity="error">
          Todo が見つかりませんでした。
        </Alert>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mt: 2 }}
        >
          一覧に戻る
        </Button>
      </Box>
    );
  }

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
          📄 Todo 詳細
        </Typography>
      </Box>

      <Card>
        <CardContent>
          {/* ステータスと優先度 */}
          <Box sx={{ display: 'flex', gap: 1, mb: 3 }}>
            <Chip
              icon={todo.completed ? <CheckCircleIcon /> : <RadioButtonUncheckedIcon />}
              label={todo.completed ? '完了' : '未完了'}
              color={todo.completed ? 'success' : 'default'}
            />
            <Chip
              label={`優先度: ${getPriorityText(todo.priority)}`}
              color={getPriorityColor(todo.priority) as any}
            />
          </Box>

          {/* タイトル */}
          <Typography variant="h5" component="h2" gutterBottom>
            {todo.title}
          </Typography>

          <Divider sx={{ my: 2 }} />

          {/* 説明 */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="h6" gutterBottom>
              説明
            </Typography>
            <Typography variant="body1" color="text.secondary">
              {todo.description || '説明がありません'}
            </Typography>
          </Box>

          {/* 期限 */}
          {todo.due_date && (
            <Box sx={{ mb: 3 }}>
              <Typography variant="h6" gutterBottom>
                期限
              </Typography>
              <Typography variant="body1">
                {new Date(todo.due_date).toLocaleDateString('ja-JP')}
              </Typography>
            </Box>
          )}

          <Divider sx={{ my: 2 }} />

          {/* メタデータ */}
          <Box sx={{ mb: 3 }}>
            <Typography variant="body2" color="text.secondary">
              作成日時: {new Date(todo.created_at).toLocaleString('ja-JP')}
            </Typography>
            <Typography variant="body2" color="text.secondary">
              更新日時: {new Date(todo.updated_at).toLocaleString('ja-JP')}
            </Typography>
          </Box>

          {/* アクションボタン */}
          <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
            <Button
              variant="contained"
              startIcon={<EditIcon />}
              onClick={handleEdit}
              fullWidth
            >
              編集
            </Button>
            <Button
              variant="outlined"
              color="error"
              startIcon={<DeleteIcon />}
              onClick={handleDelete}
              fullWidth
            >
              削除
            </Button>
          </Box>
        </CardContent>
      </Card>
    </Box>
  );
};

export default TodoShow;