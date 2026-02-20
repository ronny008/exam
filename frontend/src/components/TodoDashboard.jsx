import { useState, useEffect } from 'react';
import {
  Container,
  TextField,
  Select,
  MenuItem,
  Button,
  List,
  ListItem,
  IconButton,
  Typography,
  FormControl,
  InputLabel,
  Box,
  Card,
  CardContent,
  Chip,
  Fade,
  Paper
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import RadioButtonUncheckedIcon from '@mui/icons-material/RadioButtonUnchecked';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000') + '/api';

function TodoDashboard() {
  const [todos, setTodos] = useState([]);
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState('ongoing');

  const fetchTodos = async () => {
    try {
      const res = await fetch(`${API_BASE}/todos`);
      const data = await res.json();
      setTodos(data);
    } catch (err) {
      console.error('failed to fetch todos', err);
    }
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  const addTodo = async () => {
    if (!description.trim()) return;
    try {
      const res = await fetch(`${API_BASE}/todos`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ description, status }),
      });
      const newTodo = await res.json();
      setTodos(prev => [newTodo, ...prev]);
      setDescription('');
      setStatus('ongoing');
    } catch (err) {
      console.error('failed to add', err);
    }
  };

  const deleteTodo = async id => {
    try {
      await fetch(`${API_BASE}/todos/${id}`, { method: 'DELETE' });
      setTodos(prev => prev.filter(t => t._id !== id));
    } catch (err) {
      console.error('delete failed', err);
    }
  };

  const toggleStatus = async (id, current) => {
    const newStatus = current === 'completed' ? 'ongoing' : 'completed';
    try {
      const res = await fetch(`${API_BASE}/todos/${id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      const updated = await res.json();
      setTodos(prev => prev.map(t => (t._id === id ? updated : t)));
    } catch (err) {
      console.error('toggle failed', err);
    }
  };

  return (
    <Container maxWidth="md" sx={{ mt: 6, mb: 6 }}>
      <Fade in={true} timeout={800}>
        <Box>
          <Typography variant="h3" component="h1" gutterBottom align="center" sx={{ fontWeight: 800, mb: 4, background: '-webkit-linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
            Manage Your Tasks
          </Typography>

          <Card elevation={4} sx={{ mb: 6, p: 2 }}>
            <CardContent>
              <Box display="flex" gap={2} flexDirection={{ xs: 'column', sm: 'row' }}>
                <TextField
                  fullWidth
                  label="What needs to be done?"
                  variant="outlined"
                  value={description}
                  onChange={e => setDescription(e.target.value)}
                />
                <FormControl sx={{ minWidth: 150 }}>
                  <InputLabel id="status-label">Status</InputLabel>
                  <Select
                    labelId="status-label"
                    value={status}
                    label="Status"
                    onChange={e => setStatus(e.target.value)}
                  >
                    <MenuItem value="ongoing">Ongoing</MenuItem>
                    <MenuItem value="completed">Completed</MenuItem>
                  </Select>
                </FormControl>
                <Button
                  variant="contained"
                  size="large"
                  onClick={addTodo}
                  sx={{
                    px: 4,
                    background: 'linear-gradient(45deg, #FE6B8B 30%, #FF8E53 90%)',
                    color: 'white'
                  }}
                >
                  Add
                </Button>
              </Box>
            </CardContent>
          </Card>

          <List sx={{ width: '100%' }}>
            {todos.map((todo) => (
              <Fade in={true} key={todo._id}>
                <Paper elevation={1} sx={{ mb: 2, borderRadius: 2, overflow: 'hidden' }}>
                  <ListItem
                    sx={{
                      p: 2,
                      bgcolor: 'background.paper',
                      transition: 'all 0.3s',
                      '&:hover': {
                        bgcolor: 'action.hover',
                        transform: 'translateY(-2px)',
                        boxShadow: 3
                      }
                    }}
                    secondaryAction={
                      <IconButton edge="end" aria-label="delete" onClick={() => deleteTodo(todo._id)} color="error">
                        <DeleteIcon />
                      </IconButton>
                    }
                  >
                    <IconButton onClick={() => toggleStatus(todo._id, todo.status)} color="primary" sx={{ mr: 2 }}>
                      {todo.status === 'completed' ? <CheckCircleIcon color="success" /> : <RadioButtonUncheckedIcon />}
                    </IconButton>

                    <Box sx={{ flexGrow: 1 }}>
                      <Typography
                        variant="h6"
                        sx={{
                          textDecoration: todo.status === 'completed' ? 'line-through' : 'none',
                          color: todo.status === 'completed' ? 'text.disabled' : 'text.primary'
                        }}
                      >
                        {todo.description}
                      </Typography>
                    </Box>

                    <Chip
                      label={todo.status}
                      color={todo.status === 'completed' ? "success" : "warning"}
                      variant="outlined"
                      size="small"
                      sx={{ mr: 2, display: { xs: 'none', sm: 'flex' } }}
                    />
                  </ListItem>
                </Paper>
              </Fade>
            ))}
          </List>
        </Box>
      </Fade>
    </Container>
  );
}

export default TodoDashboard;
