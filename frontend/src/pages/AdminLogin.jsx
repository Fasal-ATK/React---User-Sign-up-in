import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { setAdminData, setError } from '../redux/adminSlice'; // Updated to use the correct Redux actions
import axios from 'axios';

function AdminLogin() {

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [error, setErrorState] = useState('');
  const dispatch = useDispatch();
  const navigate = useNavigate();

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');  
    const userToken = localStorage.getItem('token');        
  
    if (adminToken) {

      navigate('/admin/home');
    } else if (userToken) {
      navigate('/');
    }
  }, [navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!username || !password) {
      setError('Please fill in both fields');
      return;
    }
    try {
      const response = await axios.post('/api/admin/login/', { username, password });

      const { access, refresh, admin } = response.data; 

      // Store tokens in localStorage
      localStorage.setItem('adminToken', access);
      localStorage.setItem('adminRefreshToken', refresh);

      // Dispatch admin data to Redux store
      dispatch(setAdminData({ adminToken:access,admin }));

      // Clear any previous errors
      dispatch(setError(''));

      // Navigate to the admin dashboard
      alert('login successfull')
      navigate('/admin/home/');
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Invalid credentials';
      setErrorState(errorMessage);
      dispatch(setError(errorMessage));
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '400px' }}>
      <Card className="shadow">
        <Card.Body>
          <h2 className="text-center mb-4">Admin Login</h2>
          {error && <Alert variant="danger">{error}</Alert>}
          <Form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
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
                onChange={(e) => setPassword(e.target.value)}
                required
              />
            </div>

            <Button variant="warning" type="submit" className="w-100">
              Login
            </Button>
          </Form>

          <div className="mt-3 text-center">
            <p>User login? <Link to="/login">User Login</Link></p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default AdminLogin;
