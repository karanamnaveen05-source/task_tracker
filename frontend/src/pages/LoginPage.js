import React, { useState } from 'react';
import { Input, Button, Form, message } from 'antd';
import axios from '../services/api';
import './LoginPage.css';

import { useNavigate } from 'react-router-dom';

function LoginPage({ onLogin }) {
  const navigate = useNavigate()
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');

  const handleLogin = async () => {
    // try {
    //   const res = await axios.post('/auth/login', { username, password });
    //   localStorage.setItem('token', res.data.accessToken);
    //   localStorage.setItem('role', res.data.role);
    //   message.success('Login successful!');   // ✅ success popup
    //   onLogin();
    // } catch (err) {
    //   message.error('Invalid credentials, please try again.');  // ✅ error popup
    // }


    axios.post('/auth/login', { username, password })
      .then(res => {
        const { userId, role } = res.data;
        localStorage.setItem('role', role);
        localStorage.setItem('userId', userId);
        message.success('Login successful!');
        onLogin();
        navigate('/tasks'); // redirect to TaskBoard
      })
      .catch(() => message.error('Login failed'));
  };

  return (
    <div className="login-container">
      {/* Banner Image */}
      <div className="login-banner">
        <img
          src="https://copilot.microsoft.com/th/id/BCO.0ef76cda-ea77-4eb7-a1cb-52553fd1ec02.png"
          alt="Nextwave Banner"
          className="banner-img"
        />
        {/* Form Overlay */}
        <div className="form-overlay">
          <h2 className="login-title">NextWave Task Tracker</h2>
          <Form onFinish={handleLogin} className="login-form">
            <Form.Item
              name="username"
              rules={[{ required: true, message: 'Please enter username' }]}
            >
              {/* <input type="text" style={{ display: 'none' }} autoComplete="username" /> */}
              <Input
                placeholder="Username"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                autoComplete="new-username"
              />

            </Form.Item>
            <Form.Item
              name="password"
              rules={[{ required: true, message: 'Please enter password' }]}
            >
              {/* <input type="text" style={{ display: 'none' }} autoComplete="Password" /> */}
              <Input.Password placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} autoComplete="new-Password" />
            </Form.Item>
            <Form.Item>
              <Button type="primary" htmlType="submit" block>
                Login
              </Button>
            </Form.Item>
          </Form>
        </div>
      </div>
    </div>

  );
}

export default LoginPage;
