import React, { useState, useEffect } from 'react';
import { Container, Card, Form, Button, Alert } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';

function Signup() {
  const [username, setUsername] = useState(''); 
  const [email, setEmail] = useState(''); 
  const [password, setPassword] = useState(''); 
  const [confirmPassword, setConfirmPassword] = useState(''); 
  const [passwordMismatch, setPasswordMismatch] = useState(false); 
  const [error, setErrorState] = useState(''); 
  const [loading, setLoading] = useState(false); // To handle loading state 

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

    if (password !== confirmPassword) {
      setPasswordMismatch(true);
      return;
    }

    setPasswordMismatch(false);
    setErrorState(''); // Clear previous error

    if (password.length < 6) {
      setErrorState('Password must be at least 6 characters long');
      return;
    }

    setLoading(true);

    try {
      const response = await axios.post('/api/signup/', {
        username,
        email,
        password,
      });
      alert(response.data.message);
      navigate('/login');
    } catch (error) {
      setLoading(false);

      if (error.response) {
        const errorData = error.response.data;
        setErrorState(Object.values(errorData).join('\n')); // Display error message from API
      } else if (error.request) {
        console.error('Error: No response from the server', error.request);
        setErrorState('No response from the server. Please try again later.');
      } else {
        console.error('Error:', error.message);
        setErrorState('Something went wrong. Please try again later.');
      }
    }
  };

  return (
    <Container className="mt-5" style={{ maxWidth: '400px' }}>
      <Card className="shadow">
        <Card.Body>
          <h2 className="text-center mb-4">Signup</h2>

          {/* Display error message */}
          {error && <Alert variant="danger">{error}</Alert>}

          {passwordMismatch && (
            <Alert variant="danger">Passwords do not match!</Alert>
          )}

          <Form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label>Username</label>
              <input
                type="text"
                className="form-control"
                placeholder="Enter your username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                required
              />
            </div>

            <div className="mb-3">
              <label>Email address</label>
              <input
                type="email"
                className="form-control"
                placeholder="Enter email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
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

            <div className="mb-3">
              <label>Confirm Password</label>
              <input
                type="password"
                className="form-control"
                placeholder="Re-enter password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
              />
            </div>

            <Button variant="primary" type="submit" className="w-100" disabled={loading}>
              {loading ? 'Signing up...' : 'Signup'}
            </Button>
          </Form>

          <div className="mt-3 text-center">
            <p>Already have an account? <Link to="/login">Login here</Link></p>
          </div>
        </Card.Body>
      </Card>
    </Container>
  );
}

export default Signup;
