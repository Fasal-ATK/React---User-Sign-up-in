import React, { useEffect } from 'react';
import { Container } from 'react-bootstrap';
import { useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';  // Import useNavigate
import Header from '../components/Header';


function Home() {
  const { user, token } = useSelector((state) => state.auth);
  const navigate = useNavigate(); // Declare navigate

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (adminToken) {
      navigate('/admin/home');
    }
  }, [navigate]);

  return (
    <div className="container mt-5">
      <Header />

      <Container>
        <h1>
          Welcome {token ? user?.username || 'User' : 'Guest'}!
        </h1>
      </Container>

    </div>
  );
}

export default Home;
