import React, { useState, useEffect } from 'react';
import {
  Avatar,
  Box,
  Button,
  Card,
  CardContent,
  Chip,
  Container,
  Grid,
  Paper,
  Typography
} from '@mui/material';


interface HomePageProps {
  title?: string;
  subtitle?: string;
}

const HomePage: React.FC<HomePageProps> = ({ 
  title,
  subtitle
}) => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const features = [
    {
      icon: "⚡",
      title: "Vite.js",
      description: "高速なビルドとHot Module Replacementによる開発体験"
    },
    {
      icon: "🛤️",
      title: "Rails 8.0",
      description: "最新のRuby on Railsフレームワークによる堅牢なバックエンド"
    },
    {
      icon: "⚛️",
      title: "React 19 + TypeScript",
      description: "最新のReactとTypeScriptによる型安全なフロントエンド開発"
    },
    {
      icon: "🎨",
      title: "Material-UI v5",
      description: "GoogleのMaterial Designに基づいた美しいUIコンポーネント"
    }
  ];

  const commands = [
    { 
      code: "bin/dev", 
      description: "開発サーバーを起動（Rails + Vite HMR）",
      icon: "🚀",
      color: "#4caf50"
    },
    { 
      code: "bin/rails test", 
      description: "Rails テストスイートを実行",
      icon: "🧪",
      color: "#2196f3"
    },
    { 
      code: "npm run build", 
      description: "Viteでプロダクション用アセットをビルド",
      icon: "📦",
      color: "#ff9800"
    }
  ];

  return (
    <Container maxWidth="lg">
      <Box sx={{ py: 4 }}>
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h3" component="h1" gutterBottom color="primary">
            {title}
          </Typography>
          <Typography variant="h6" color="text.secondary">
            {subtitle}
          </Typography>
        </Box>

      <main>
        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center' }}>
            主な機能
          </Typography>
          <Grid container spacing={3}>
            {features.map((feature, index) => (
              <Grid size={{ xs: 12, sm: 6, md: 3 }} key={index}>
                <Card 
                  sx={{ 
                    height: '100%', 
                    display: 'flex', 
                    flexDirection: 'column',
                    transition: 'transform 0.2s',
                    '&:hover': {
                      transform: 'translateY(-4px)',
                      boxShadow: 3
                    }
                  }}
                >
                  <CardContent sx={{ flexGrow: 1, textAlign: 'center' }}>
                    <Avatar 
                      sx={{ 
                        bgcolor: 'primary.main', 
                        mx: 'auto', 
                        mb: 2, 
                        width: 56, 
                        height: 56,
                        fontSize: '1.5rem'
                      }}
                    >
                      {feature.icon}
                    </Avatar>
                    <Typography variant="h6" component="h3" gutterBottom>
                      {feature.title}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {feature.description}
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom>
            ページバリエーション
          </Typography>
          <Button
            variant="contained"
            size="large"
            onClick={() => window.location.href = '/todos'}
            sx={{ mt: 2 }}
          >
            🚀 React + TypeScript + MUI版のTodoリストを見る
          </Button>
        </Box>

        <Box sx={{ mb: 6 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 4, textAlign: 'center' }}>
            開発を始める
          </Typography>
          <Grid container spacing={3}>
            {commands.map((command, index) => (
              <Grid size={{ xs: 12, md: 4 }} key={index}>
                <Paper 
                  sx={{ 
                    p: 3, 
                    height: '100%',
                    display: 'flex', 
                    alignItems: 'center',
                    transition: 'all 0.2s',
                    cursor: 'pointer',
                    '&:hover': {
                      bgcolor: 'action.hover',
                      transform: 'translateY(-2px)',
                      boxShadow: 4
                    }
                  }}
                >
                  <Avatar 
                    sx={{ 
                      bgcolor: command.color, 
                      mr: 2,
                      width: 48,
                      height: 48
                    }}
                  >
                    {command.icon}
                  </Avatar>
                  <Box sx={{ flexGrow: 1 }}>
                    <Chip 
                      label={command.code}
                      variant="outlined"
                      sx={{ 
                        fontFamily: 'monospace', 
                        fontWeight: 'bold',
                        mb: 1
                      }}
                    />
                    <Typography variant="body2" color="text.secondary">
                      {command.description}
                    </Typography>
                  </Box>
                </Paper>
              </Grid>
            ))}
          </Grid>
        </Box>

        <Paper sx={{ p: 4 }}>
          <Typography variant="h4" component="h2" gutterBottom sx={{ mb: 3, textAlign: 'center' }}>
            システム状態
          </Typography>
          <Grid container spacing={3}>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Avatar sx={{ bgcolor: 'success.main', mx: 'auto', mb: 1, width: 64, height: 64 }}>
                  📱
                </Avatar>
                <Typography variant="h6" gutterBottom>フロントエンド</Typography>
                <Chip 
                  label="React 19 + TypeScript + MUI v5" 
                  color="success" 
                  variant="outlined"
                  sx={{ fontWeight: 'bold' }}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Avatar sx={{ bgcolor: 'error.main', mx: 'auto', mb: 1, width: 64, height: 64 }}>
                  🛤️
                </Avatar>
                <Typography variant="h6" gutterBottom>Rails バージョン</Typography>
                <Chip 
                  label="8.0" 
                  color="error" 
                  variant="outlined"
                  sx={{ fontWeight: 'bold' }}
                />
              </Box>
            </Grid>
            <Grid size={{ xs: 12, sm: 4 }}>
              <Box sx={{ textAlign: 'center' }}>
                <Avatar sx={{ bgcolor: 'info.main', mx: 'auto', mb: 1, width: 64, height: 64 }}>
                  ⏰
                </Avatar>
                <Typography variant="h6" gutterBottom>現在時刻</Typography>
                <Chip 
                  label={currentTime.toLocaleString('ja-JP')} 
                  color="info" 
                  variant="outlined"
                  sx={{ 
                    fontFamily: 'monospace',
                    fontWeight: 'bold',
                    minWidth: '200px'
                  }}
                />
              </Box>
            </Grid>
          </Grid>
        </Paper>
      </main>
      </Box>
    </Container>
  );
};

export default HomePage;

