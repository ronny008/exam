import { useState } from 'react';
import {
	Container,
	Box,
	Card,
	CardContent,
	TextField,
	Button,
	Typography,
	Alert
} from '@mui/material';

const API_BASE = (import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000') + '/api';

function Login() {
	const [email, setEmail] = useState('');
	const [password, setPassword] = useState('');
	const [errors, setErrors] = useState({});
	const [loading, setLoading] = useState(false);
	const [success, setSuccess] = useState('');

	const validate = () => {
		const e = {};
		if (!email.trim()) e.email = 'Email is required';
		else {
			const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
			if (!re.test(email)) e.email = 'Invalid email address';
		}
		if (!password) e.password = 'Password is required';
		setErrors(e);
		return Object.keys(e).length === 0;
	};

	const handleSubmit = async (ev) => {
		ev.preventDefault();
		setSuccess('');
		if (!validate()) return;
		setLoading(true);
		try {
			const res = await fetch(`${API_BASE}/auth/login`, {
				method: 'POST',
				headers: { 'Content-Type': 'application/json' },
				body: JSON.stringify({ email, password })
			});
			const data = await res.json().catch(() => ({}));
			if (!res.ok) {
				setErrors({ form: data.error || 'Login failed' });
			} else {
				setSuccess('Login successful');
				setEmail('');
				setPassword('');
				setErrors({});
			}
		} catch (err) {
			setErrors({ form: 'Network error' });
		} finally {
			setLoading(false);
		}
	};

	return (
		<Container maxWidth="sm" sx={{ mt: 4 }}>
			<Card elevation={3}>
				<CardContent>
					<Typography variant="h5" component="h2" gutterBottom align="center">Login</Typography>

					{errors.form && <Alert severity="error" sx={{ mb: 2 }}>{errors.form}</Alert>}
					{success && <Alert severity="success" sx={{ mb: 2 }}>{success}</Alert>}

					<Box component="form" noValidate onSubmit={handleSubmit} sx={{ display: 'grid', gap: 2 }}>
						<TextField
							label="Email"
							type="email"
							value={email}
							onChange={e => setEmail(e.target.value)}
							error={!!errors.email}
							helperText={errors.email || ''}
							fullWidth
						/>

						<TextField
							label="Password"
							type="password"
							value={password}
							onChange={e => setPassword(e.target.value)}
							error={!!errors.password}
							helperText={errors.password || ''}
							fullWidth
						/>

						<Button type="submit" variant="contained" size="large" disabled={loading}>
							{loading ? 'Signing in...' : 'Login'}
						</Button>
					</Box>
				</CardContent>
			</Card>
		</Container>
	);
}

export default Login;

