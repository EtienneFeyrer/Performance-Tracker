import React, { useState } from 'react';

const AdminPage = () => {
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [successMessage, setSuccessMessage] = useState(''); // State for success message

  // Handle changes in the username input field
  const handleUsernameChange = (e) => {
    setUsername(e.target.value);
  };

  // Handle changes in the password input field
  const handlePasswordChange = (e) => {
    setPassword(e.target.value);
  };

  // Function to create a new user via API call
  const handleCreateUser = async () => {
    if (!username || !password) {
      setSuccessMessage('Please fill in both fields');
      return;
    }

    try {
      const response = await fetch('http://192.168.178.87:5000/students', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          username,
          password,
        }), // Adjusted payload to match backend requirements
      });

      const data = await response.json();

      if (response.ok) {
        setSuccessMessage('User created successfully');
        setUsername(''); // Clear the username field
        setPassword(''); // Clear the password field
      } else {
        setSuccessMessage(data.error || 'Failed to create user');
      }
    } catch (error) {
      console.error('Error creating user:', error);
      setSuccessMessage('An error occurred while creating the user');
    }
  };

  return (
    <div>
      <h1>Admin - Create New User</h1>
      <div>
        <label>
          Username:
          <input
            type="text"
            value={username}
            onChange={handleUsernameChange}
            placeholder="Enter username"
          />
        </label>
      </div>
      <div>
        <label>
          Password:
          <input
            type="password"
            value={password}
            onChange={handlePasswordChange}
            placeholder="Enter password"
          />
        </label>
      </div>
      <button onClick={handleCreateUser}>Create User</button>
      {successMessage && (
        <p
          style={{
            color: successMessage === 'User created successfully' ? 'green' : 'red',
          }}
        >
          {successMessage}
        </p>
      )}
    </div>
  );
};

export default AdminPage;
