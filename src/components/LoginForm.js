import React, { useState, useContext } from 'react';
import { AuthContext } from '../contexts/AuthContext';
import { getUsers } from '../utils/storage';

const LoginForm = () => {
  const { login } = useContext(AuthContext);

  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('user'); 

  const handleSubmit = (e) => {
    e.preventDefault();
    const users = getUsers();

    const found = users.find(
      u =>
        u.username === username &&
        u.password === password &&
        u.role === role
    );

    if (found) login(found);
    else alert('Invalid credentials or role');
  };

  return (
    <form onSubmit={handleSubmit} className="card login-card">
      <h2>Login</h2>

      <div className="role-buttons">
        <button
          type="button"
          className={role === 'user' ? 'active' : ''}
          onClick={() => setRole('user')}
        >
          User
        </button>

        <button
          type="button"
          className={role === 'admin' ? 'active' : ''}
          onClick={() => setRole('admin')}
        >
          Admin
        </button>
      </div>

      <input placeholder="Username" onChange={e => setUsername(e.target.value)} />
      <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />

      <button type="submit">Login</button>
    </form>
  );
};

export default LoginForm;
