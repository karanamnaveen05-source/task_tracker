import React, { useState, useEffect } from 'react';
import axios from '../services/api';
import { Table, Button, message } from 'antd';
import { useNavigate } from 'react-router-dom';

function UserPage() {
    const navigate = useNavigate()
    const [users, setUsers] = useState([]);
    const role = localStorage.getItem('role');

    useEffect(() => {
        if (role !== 'ADMIN') {
            message.error('Access denied');
            return;
        }
        axios.get('/users', {
            headers: {
                userRole: role,
                userId: localStorage.getItem('userId')
            }
        })
            .then(res => setUsers(res.data))
            .catch(() => message.error('Failed to load users'));
    }, [role]);

    const columns = [
        { title: 'Member Name', dataIndex: 'name' },
        { title: 'Member Email', dataIndex: 'email' },
        { title: 'Member Role', dataIndex: 'role' },
    ];

    // ✅ Logout handler
    const handleLogOut = () => {
        localStorage.removeItem('role');
        localStorage.removeItem('userId');
        message.success('Logged out successfully!');
        navigate('/'); // redirect to login page
        location.href = "/"

    };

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
                <h1>NextWave members management ({role})</h1>

            </div>

            <div className="table-overlay g-3"> <Table dataSource={users} columns={columns} rowKey="id" />
            </div>
        </div>
    </div>
}

export default UserPage;
