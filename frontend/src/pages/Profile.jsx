import React, { useEffect, useState } from 'react';
import { useSelector } from 'react-redux';
import Header from '../components/Header';

function Profile() {
  // Get the current user from Redux store
  const user = useSelector((state) => state.auth.user);
  console.log(user)

  const [profileImage, setProfileImage] = useState(null);

  // Handle the image upload
  const handleImageChange = (event) => {
    setProfileImage(event.target.files[0]);
  };

  // Handle profile update submission
  const handleProfileUpdate = async (event) => {
    event.preventDefault();

    if (!profileImage) {
      alert('Please select an image to upload.');
      return;
    }

    const formData = new FormData();
    formData.append('profile_image', profileImage);

    try {
      const response = await fetch('/api/update-profile/', {
        method: 'PUT',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('token')}`,
        },
        body: formData,
      });

      const data = await response.json();
      console.log(response)

      if (response.ok) {
        alert('Profile updated successfully!');
      } else {
        alert(data.error || 'Error updating profile');
      }
    } catch (error) {
      console.error('Error updating profile:', error);
      alert('Error updating profile');
    }
  };

  return (
    <div className="container mt-5">
      <Header />
      <div className="d-flex justify-content-center align-items-center" style={{ minHeight: '80vh' }}>
        <div className="card" style={{ width: '20rem' }}>
          <div className="card-body">
            <h5 className="card-title text-center">User Profile</h5>
            <div className="text-center">
              {/* Display the user's profile image if available */}
              {user?.profile_image ? (
                <img
                src={`http://localhost:8000${user.profile_image}`} 
                  alt="Profile"
                  className="img-fluid rounded-circle"
                  style={{ width: '150px', height: '150px', objectFit: 'cover' }}
                />
              ) : (
                <div
                  className="border rounded-circle"
                  style={{
                    width: '150px',
                    height: '150px',
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                  }}
                >
                  <span className="text-muted">No Image</span>
                </div>
              )}
            </div>
            <p className="card-text mt-3">Username: {user?.username || 'N/A'}</p>
            <p className="card-text">Email: {user?.email || 'N/A'}</p>

            {/* Image upload */}
            <div className="mt-3">
              <input
                type="file"
                className="form-control"
                accept="image/*"
                onChange={handleImageChange}
              />
              <button
                className="btn btn-primary w-100 mt-2"
                onClick={handleProfileUpdate}
                disabled={!profileImage}
              >
                Update Profile Image
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;
