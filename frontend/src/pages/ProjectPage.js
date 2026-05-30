import React, { useState, useEffect } from 'react';
import axios from '../services/api';
import { Table, Button, message } from 'antd';

function ProjectPage() {
  const [projects, setProjects] = useState([]);
  const role = localStorage.getItem('role');

  useEffect(() => {
    if (role !== 'ADMIN' && role !== 'MANAGER') {
      message.error('Access denied');
      return;
    }
    axios.get('/projects', {
      headers: {
        userRole: role,
        userId: localStorage.getItem('userId')
      }
    })
      .then(res => setProjects(res.data))
      .catch(() => message.error('Failed to load projects'));
  }, [role]);

  // ✅ Logout handler
  const handleLogOut = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    message.success('Logged out successfully!');
    navigate('/'); // redirect to login page
    location.href = "/"
  };

  const columns = [
    { title: 'Name', dataIndex: 'name' },
    { title: 'Description', dataIndex: 'description' },
  ];

  return <div className="task-board-page">
    <div className="banner">
      <img
        src="https://copilot.microsoft.com/th/id/BCO.0ef76cda-ea77-4eb7-a1cb-52553fd1ec02.png"
        alt="NextWave Banner"
        className="banner-img"
      />
      {/* ✅ Logout button */}
      <Button danger onClick={handleLogOut} style={{ position: 'absolute', top: 20, right: 20 }}>
        Logout
      </Button>
      <div className="banner-text">
        <h1>NextWave Project Board ({role})</h1>
       
      </div>

      <div className="table-overlay g-3"> <Table dataSource={projects} columns={columns} rowKey="id" />

      </div>
    </div>
  </div>
}

export default ProjectPage;
