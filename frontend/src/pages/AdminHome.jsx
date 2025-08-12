import React, { useEffect, useState } from 'react';
import { Container, Button, Table, Modal, Form } from 'react-bootstrap';
import { useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import axios from 'axios';
import { setUsers, logoutAdmin } from '../redux/adminSlice';

function AdminHome() {

  const navigate = useNavigate();
  const dispatch = useDispatch();
  const users = useSelector(state => state.admin.users);

  const [showEditModal, setShowEditModal] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const [newUsername, setNewUsername] = useState('');
  const [newEmail, setNewEmail] = useState('');
  const [searchQuery, setSearchQuery] = useState('');

  useEffect(() => {
    const adminToken = localStorage.getItem('adminToken');
    if (!adminToken) {
      navigate('/admin/login');
    } else {
      axios.get('/api/admin/users/', {
        headers: {
          'Authorization': `Bearer ${adminToken}`,
        }
      })
      .then(response => {
        // Dispatch the users to the Redux store
        dispatch(setUsers({ users: response.data }));
      })
      .catch(error => {
        console.error('Error fetching users:', error);
      });
    }
  }, [navigate, dispatch,showEditModal]);

  const logout = () => {
    dispatch(logoutAdmin());
    navigate('/admin/login');
  };

  const handleEditUser = (user) => {
    setSelectedUser(user);
    setNewUsername(user.username);
    setNewEmail(user.email);
    setShowEditModal(true);
  };

  const handleUpdateUser = () => {
    const adminToken = localStorage.getItem('adminToken');
    axios.put(`/api/admin/users/edit/${selectedUser.id}/`, 
      { username: newUsername, email: newEmail }, 
      { headers: { 'Authorization': `Bearer ${adminToken}` } }
    )
    .then(response => {
      const updatedUser = response.data; 
      dispatch(setUsers({
        users: users.map(user => user.id === updatedUser.id ? updatedUser : user),
      }));
      setShowEditModal(false);
      setSelectedUser(null);
    })
    .catch(error => {
      console.error('Error updating user:', error);
    });
  };
  

  const handleDeleteUser = (userId) => {
    const adminToken = localStorage.getItem('adminToken');
    axios.delete(`/api/admin/users/delete/${userId}/`, {
      headers: { 'Authorization': `Bearer ${adminToken}` }
    })
    .then(response => {
      dispatch(setUsers({
        users: users.filter(user => user.id !== userId),
      }));
    })
    .catch(error => {
      console.error('Error deleting user:', error);
    });
  };
  

  // Filter users based on the search query
  const filteredUsers = users.filter(user => 
    user.username.toLowerCase().includes(searchQuery.toLowerCase()) ||
    user.email.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div>
      <Container>
        <h1>Admin's Home</h1>

        <Button variant="warning" className="float-end mb-3" onClick={logout}>
          Logout
        </Button>

        <form className="d-flex" onSubmit={(e) => e.preventDefault()}>
          <input 
            className="form-control me-sm-2" 
            type="search" 
            placeholder="Search by Username or Email" 
            value={searchQuery} 
            onChange={(e) => setSearchQuery(e.target.value)} 
          />
          <button className="btn btn-secondary my-2 my-sm-0" type="submit">
            Search
          </button>
        </form>

        <Table striped bordered hover>
          <thead>
            <tr className="table-light">
              <th scope="col">User Id</th>
              <th scope="col">Username</th>
              <th scope="col">Email</th>
              <th scope="col">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers && filteredUsers.map(user => (
              <tr key={user.id}>
                <th scope="row">{user.id}</th>
                <td>{user.username}</td>
                <td>{user.email}</td>
                <td>
                  <Button variant="info" onClick={() => handleEditUser(user)}>Edit</Button>
                  <Button variant="danger" onClick={() => handleDeleteUser(user.id)}>Delete</Button>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>
      </Container>

      {/* Edit User Modal */}
      <Modal show={showEditModal} onHide={() => setShowEditModal(false)}>
        <Modal.Header closeButton>
          <Modal.Title>Edit User</Modal.Title>
        </Modal.Header>
        <Modal.Body>
          <Form>
            <Form.Group className="mb-3" controlId="formUsername">
              <Form.Label>Username</Form.Label>
              <Form.Control 
                type="text" 
                placeholder="Enter username" 
                value={newUsername} 
                onChange={(e) => setNewUsername(e.target.value)} 
              />
            </Form.Group>
            <Form.Group className="mb-3" controlId="formEmail">
              <Form.Label>Email</Form.Label>
              <Form.Control 
                type="email" 
                placeholder="Enter email" 
                value={newEmail} 
                onChange={(e) => setNewEmail(e.target.value)} 
              />
            </Form.Group>
          </Form>
        </Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={() => setShowEditModal(false)}>
            Close
          </Button>
          <Button variant="primary" onClick={handleUpdateUser}>
            Update User
          </Button>
        </Modal.Footer>
      </Modal>
    </div>
  );
}

export default AdminHome;
