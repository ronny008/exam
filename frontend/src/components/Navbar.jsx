import { AppBar, Toolbar, Typography, IconButton, Box, useTheme, Button } from '@mui/material';
import Brightness4Icon from '@mui/icons-material/Brightness4';
import Brightness7Icon from '@mui/icons-material/Brightness7';

function Navbar({ mode, toggleMode }) {
  const theme = useTheme();
  
  return (
    <AppBar position="static" sx={{ 
      background: mode === 'dark' 
        ? 'linear-gradient(45deg, #121212 30%, #2c3e50 90%)' 
        : 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
      boxShadow: '0 3px 5px 2px rgba(255, 105, 135, .3)'
    }}>
      <Toolbar>
        <Typography variant="h6" component="div" sx={{ flexGrow: 1, fontWeight: 'bold' }}>
          ✨ Todo App
        </Typography>
        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
            <Button href="/register" color="inherit" sx={{ textTransform: 'none' }}>Register</Button>
            <Button href="/login" color="inherit" sx={{ textTransform: 'none' }}>Login</Button>
            <Typography variant="button" sx={{ ml: 1, display: { xs: 'none', sm: 'block' } }}>
                {mode === 'dark' ? 'Dark Mode' : 'Light Mode'}
            </Typography>
        </Box>
        <IconButton sx={{ ml: 1 }} onClick={toggleMode} color="inherit">
          {theme.palette.mode === 'dark' ? <Brightness7Icon /> : <Brightness4Icon />}
        </IconButton>
      </Toolbar>
    </AppBar>
  );
}

export default Navbar;
