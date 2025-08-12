import React, { useEffect, useState } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { setUser, setError } from '../redux/authSlice';
import axios from 'axios';

function Login() {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setErrorState] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  // Check for tokens and navigate accordingly
  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');  // Admin's token
    const userToken = localStorage.getItem('token');        // Regular user's token
  
    if (adminToken) {
      navigate('/admin/home');
    } else if (userToken) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setErrorState('Please fill in both fields');
      return;
    }
  
    try {
      const response = await axios.post('/api/login/', { username, password });
      const { access, refresh, user } = response.data; // Ensure API includes user details
      
      // Store tokens in localStorage
      localStorage.setItem('token', access);
      localStorage.setItem('refresh', refresh);
  
      // Dispatch user data to Redux store
      dispatch(setUser({ token: access, user }));
  
      // Optionally, clear any previous errors
      dispatch(setError(''));
  
      // Redirect to the homepage or any other page after successful login
      navigate('/');
    } catch (error) {
      const errorMessage = error.response?.data?.error || 'Invalid credentials';
      setErrorState(errorMessage);
      dispatch(setError(errorMessage));
    }
  };

  const handleInputChange = () => {
    if (error) {
      setErrorState(''); // Clear error when the user starts typing
      dispatch(setError(''));
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '400px' }}>
      <Card className="shadow">
        <Card.Body>
          <h2 className="text-center mb-4">Login</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => {
                  setUsername(e.target.value);
                  handleInputChange(); // Clear error on input change
                }}
                required
              />
            </div>

            <div className="mb-3">
              <label>Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Enter password"
                value={password}
                onChange={(e) => {
                  setPassword(e.target.value);
                  handleInputChange(); // Clear error on input change
                }}
                required
              />
            </div>

            <Button variant="primary" type="submit" className="w-100">
              Login
            </Button>
          </Form>

          <div className="mt-3 text-center">
            <p>Don't have an account? <Link to="/signup">Sign up here</Link></p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Login;
