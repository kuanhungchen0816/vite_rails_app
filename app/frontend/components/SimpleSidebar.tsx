import React, { useState } from 'react';
import {
  Box,
  Drawer,
  List,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  Typography,
  IconButton,
  Divider
} from '@mui/material';
import {
  Home as HomeIcon,
  Assignment as TodoIcon,
  Menu as MenuIcon,
  Close as CloseIcon
} from '@mui/icons-material';

const SimpleSidebar: React.FC = () => {
  const [open, setOpen] = useState(false);

  const menuItems = [
    { text: 'ホーム', icon: <HomeIcon />, path: '/' },
    { text: 'Todo リスト', icon: <TodoIcon />, path: '/todos' }
  ];

  const toggleSidebar = () => {
    setOpen(!open);
  };

  const handleNavigation = (path: string) => {
    window.location.href = path;
    setOpen(false);
  };

  return (
    <>
      {/* メニューボタン - サイドバーが開いているときは非表示 */}
      {!open && (
        <IconButton
          onClick={toggleSidebar}
          sx={{
            position: 'fixed',
            top: 16,
            left: 16,
            zIndex: 1300,
            backgroundColor: 'primary.main',
            color: 'white',
            '&:hover': {
              backgroundColor: 'primary.dark'
            }
          }}
        >
          <MenuIcon />
        </IconButton>
      )}

      {/* サイドバー */}
      <Drawer
        anchor="left"
        open={open}
        onClose={() => setOpen(false)}
        sx={{
          '& .MuiDrawer-paper': {
            width: 280,
            boxSizing: 'border-box'
          }
        }}
      >
        <Box sx={{ width: 280 }}>
          {/* ヘッダー */}
          <Box
            sx={{
              p: 2,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              backgroundColor: 'primary.main',
              color: 'white'
            }}
          >
            <Typography variant="h6" noWrap>
              🚀 Vite + Rails
            </Typography>
            <IconButton
              onClick={toggleSidebar}
              sx={{ color: 'white' }}
            >
              <CloseIcon />
            </IconButton>
          </Box>

          <Divider />

          {/* メニューリスト */}
          <List sx={{ pt: 2 }}>
            {menuItems.map((item) => (
              <ListItem key={item.text} disablePadding>
                <ListItemButton
                  onClick={() => handleNavigation(item.path)}
                  sx={{
                    mx: 1,
                    borderRadius: 1,
                    '&:hover': {
                      backgroundColor: 'action.hover'
                    }
                  }}
                >
                  <ListItemIcon sx={{ color: 'primary.main' }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.text} />
                </ListItemButton>
              </ListItem>
            ))}
          </List>

          <Divider sx={{ mt: 2 }} />

          {/* フッター */}
          <Box sx={{ p: 2, mt: 'auto', textAlign: 'center' }}>
            <Typography variant="caption" color="text.secondary">
              Material-UI Sidebar
            </Typography>
          </Box>
        </Box>
      </Drawer>
    </>
  );
};

export default SimpleSidebar;