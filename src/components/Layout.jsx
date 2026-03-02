import React, { useState } from 'react';
import {
  Box,
  Drawer,
  AppBar,
  Toolbar,
  List,
  Typography,
  Divider,
  ListItem,
  ListItemButton,
  ListItemIcon,
  ListItemText,
  IconButton,
  Badge
} from '@mui/material';
import {
  Menu as MenuIcon,
  Dashboard as DashboardIcon,
  Description as DescriptionIcon,
  Add as AddIcon,
  Assignment as AssignmentIcon,
  Approval as ApprovalIcon,
  ChevronLeft as ChevronLeftIcon,
  Rule as RuleIcon
} from '@mui/icons-material';
import { useNavigate, useLocation } from 'react-router-dom';

const drawerWidth = 240;

const menuItems = [
  { text: 'Dashboard', icon: <DashboardIcon />, path: '/dashboard' },
  { text: 'Loan Applications', icon: <DescriptionIcon />, path: '/loans' },
  { text: 'Contractor Management', icon: <AddIcon />, path: '/contractors' },
  { text: 'Deviation Management', icon: <AssignmentIcon />, path: '/deviations' },
  { text: 'Approvals', icon: <ApprovalIcon />, path: '/approval-queue' },
  { text: 'Profile', icon: <RuleIcon />, path: '/profile' },
  { text: 'Rule03', icon: <RuleIcon />, path: '/rule/Rule03' },
  { text: 'Rule11', icon: <RuleIcon />, path: '/rule/Rule11' },
  { text: 'Rule17', icon: <RuleIcon />, path: '/rule/Rule17' },
  { text: 'Rule25', icon: <RuleIcon />, path: '/rule/Rule25' },
  { text: 'Rule26', icon: <RuleIcon />, path: '/rule/Rule26' },
  { text: 'Rule27', icon: <RuleIcon />, path: '/rule/Rule27' },
  { text: 'Rule30', icon: <RuleIcon />, path: '/rule/Rule30' },
  { text: 'Rule31', icon: <RuleIcon />, path: '/rule/Rule31' },
];

const Layout = ({ children }) => {
  const [open, setOpen] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingCount, setPendingCount] = useState(3); // Mock pending count

  const handleDrawerToggle = () => {
    setOpen(!open);
  };

  const handleNavigation = (path) => {
    navigate(path);
    setOpen(false);
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('username');
    navigate('/');
  };

  const drawer = (
    <div>
      <Toolbar>
        <Typography variant="h6" noWrap component="div">
          HLF
        </Typography>
      </Toolbar>
      <Divider />
      <List>
        {menuItems.map((item) => (
          <ListItem key={item.text} disablePadding>
            <ListItemButton
              selected={location.pathname === item.path}
              onClick={() => handleNavigation(item.path)}
            >
              <ListItemIcon>
                {item.text === 'Approval Queue' ? (
                  <Badge badgeContent={pendingCount} color="error">
                    {item.icon}
                  </Badge>
                ) : (
                  item.icon
                )}
              </ListItemIcon>
              <ListItemText primary={item.text} />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </div>
  );

  return (
    <Box sx={{ display: 'flex' }}>
      <AppBar
        position="fixed"
        sx={{
          width: { sm: `calc(100% - ${drawerWidth}px)` },
          ml: { sm: `${drawerWidth}px` },
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            aria-label="open drawer"
            edge="start"
            onClick={handleDrawerToggle}
            sx={{ mr: 2, display: { sm: 'none' } }}
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div" sx={{ flexGrow: 1 }}>
            HLF Validation System
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            Role: {localStorage.getItem('userRole') || 'Guest'}
          </Typography>
          <Typography variant="body2" sx={{ mr: 2 }}>
            User: {localStorage.getItem('username') || 'Guest'}
          </Typography>
        </Toolbar>
      </AppBar>
      <Box
        component="nav"
        sx={{ width: { sm: drawerWidth }, flexShrink: { sm: 0 } }}
        aria-label="mailbox folders"
      >
        {/* The implementation can be swapped with js to avoid SEO duplication of links. */}
        <Drawer
          variant="temporary"
          open={open}
          onClose={handleDrawerToggle}
          ModalProps={{
            keepMounted: true, // Better open performance on mobile.
          }}
          sx={{
            display: { xs: 'block', sm: 'none' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
        >
          {drawer}
        </Drawer>
        <Drawer
          variant="permanent"
          sx={{
            display: { xs: 'none', sm: 'block' },
            '& .MuiDrawer-paper': { boxSizing: 'border-box', width: drawerWidth },
          }}
          open
        >
          {drawer}
        </Drawer>
      </Box>
      <Box
        component="main"
        sx={{
          flexGrow: 1,
          p: 3,
          width: { sm: `calc(100% - ${drawerWidth}px)` },
        }}
      >
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
