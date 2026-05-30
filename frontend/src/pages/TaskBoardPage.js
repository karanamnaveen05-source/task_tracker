import React, { useState, useEffect } from 'react';
import axios from '../services/api';
import { Table, Button, message, Alert, Popconfirm, Tag, Modal, Form, Input, Select, DatePicker } from 'antd';
import dayjs from 'dayjs';
import './TaskBoardPage.css';
import { useNavigate } from 'react-router-dom';

function TaskBoardPage() {
  const navigate = useNavigate()
  const [tasks, setTasks] = useState([]);
  const [editingTask, setEditingTask] = useState(null);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const role = localStorage.getItem('role');

  useEffect(() => {
    axios.get('/tasks')
      .then(res => setTasks(res.data))
      .catch(() => message.error('Failed to load tasks.'));
  }, []);

  const handleDelete = async (id) => {
    try {
      await axios.delete(`/tasks/${id}`);
      setTasks(tasks.filter(task => task.id !== id));
      message.success('Task deleted successfully!');
    } catch (err) {
      message.error('Failed to delete task.');
    }
  };

  // ✅ Open modal with task data
  const handleStatusUpdate = (task) => {
    setEditingTask(task);
    setIsModalVisible(true);
  };

  // ✅ Submit updated task
  const handleUpdateSubmit = async (values) => {
    try {
      const res = await axios.put(`/tasks/${editingTask.id}`, {
        ...values,
        userRole: role,
        userId: localStorage.getItem('userId'),
      });

      setTasks(tasks.map(t => t.id === editingTask.id ? { ...t, ...values } : t));
      message.success('Task updated successfully!');
      setIsModalVisible(false);
      setEditingTask(null);
    } catch (err) {
      message.error('Failed to update task.');
    }
  };

  const columns = [
    { title: 'Title', dataIndex: 'title', key: 'title', render: text => <b>{text}</b> },
    { title: 'Description', dataIndex: 'description', key: 'description' },
    {
      title: 'Priority',
      dataIndex: 'priority',
      key: 'priority',
      render: priority => {
        let color = priority === 'HIGH' ? 'red' : priority === 'MEDIUM' ? 'orange' : 'green';
        return <Tag color={color}>{priority}</Tag>;
      }
    },
    {
      title: 'Status',
      dataIndex: 'status',
      key: 'status',
      render: status => {
        let color = {
          TODO: 'blue',
          IN_PROGRESS: 'orange',
          IN_REVIEW: 'purple',
          DONE: 'green',
          BLOCKED: 'red'
        }[status];
        return <Tag color={color}>{status}</Tag>;
      }
    },
    { title: 'Assignee', dataIndex: 'assignee_id', key: 'assignee_id' },
    { title: 'Due Date', dataIndex: 'due_date', key: 'due_date', render: date => new Date(date).toLocaleDateString() },
    {
      title: 'Actions',
      key: 'actions',
      render: (_, task) => (
        <>
          {(role === 'ADMIN' || role === 'MANAGER') ? (
            <>
              <Button type="link" onClick={() => handleStatusUpdate(task)}>Update</Button>
              <Popconfirm title="Are you sure to delete this task?" onConfirm={() => handleDelete(task.id)}>
                <Button type="link" danger>Delete</Button>
              </Popconfirm>
            </>
          ) : <p style={{ color: "red" }}>you can't perform actions</p>}
        </>
      )
    }
  ];


  // ✅ Logout handler
  const handleLogOut = () => {
    localStorage.removeItem('role');
    localStorage.removeItem('userId');
    message.success('Logged out successfully!');
    navigate('/'); // redirect to login page
    location.href = "/"
  };

  return (
    <div className="task-board-page">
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
          <h1>NextWave Task Board ({role})</h1>
          <p>Streamline Your Workflow</p>
        </div>

        <div className="table-overlay g-3 mt-4">
          <div style={{ display: 'flex', gap: '12px', marginBottom: '16px' }}>
            {role === 'ADMIN' && (
              <Button type="primary" onClick={() => navigate('/users')}>
                Manage Users
              </Button>
            )}

            {(role === 'ADMIN' || role === 'MANAGER') && (
              <Button type="primary" onClick={() => navigate('/projects')}>
                Manage Projects
              </Button>
            )}

            {role === 'MANAGER' && (
              <Button type="primary" onClick={() => navigate('/members')}>
                Manage Members
              </Button>
            )}
          </div>

          {(role === 'ADMIN' || role === 'MANAGER') ? null : (
            <Alert message="You can only view your assigned tasks." type="info" />
          )}


          <Table dataSource={tasks} columns={columns} rowKey="id" pagination={{ pageSize: 5 }} />
        </div>

      </div>

      {/* ✅ Modal for editing task */}
      <Modal
        title="Update Task"
        open={isModalVisible}   // ✅ Ant Design v5 uses "open"
        onCancel={() => setIsModalVisible(false)}
        footer={null}
        width={500}             // ✅ square-like width
        centered                // ✅ center modal
      >
        {editingTask && (
          <Form
            initialValues={{
              title: editingTask.title,
              description: editingTask.description,
              priority: editingTask.priority,
              status: editingTask.status,
              assignee_id: editingTask.assignee_id,
              due_date: editingTask.due_date ? dayjs(editingTask.due_date) : null,
            }}
            onFinish={handleUpdateSubmit}
            layout="vertical"
          >
            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item name="title" label="Title" rules={[{ required: true }]} style={{ flex: 1 }}>
                <Input size="small" />
              </Form.Item>
              <Form.Item name="description" label="Description" style={{ flex: 1 }}>
                <Input size="small" />
              </Form.Item>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item name="priority" label="Priority" style={{ flex: 1 }}>
                <Select size="small">
                  <Select.Option value="LOW">LOW</Select.Option>
                  <Select.Option value="MEDIUM">MEDIUM</Select.Option>
                  <Select.Option value="HIGH">HIGH</Select.Option>
                </Select>
              </Form.Item>
              <Form.Item name="status" label="Status" style={{ flex: 1 }}>
                <Select size="small">
                  <Select.Option value="TODO">TODO</Select.Option>
                  <Select.Option value="IN_PROGRESS">IN_PROGRESS</Select.Option>
                  <Select.Option value="IN_REVIEW">IN_REVIEW</Select.Option>
                  <Select.Option value="DONE">DONE</Select.Option>
                  <Select.Option value="BLOCKED">BLOCKED</Select.Option>
                </Select>
              </Form.Item>
            </div>

            <div style={{ display: 'flex', gap: '16px' }}>
              <Form.Item name="assignee_id" label="Assignee" style={{ flex: 1 }}>
                <Input size="small" />
              </Form.Item>
              <Form.Item name="due_date" label="Due Date" style={{ flex: 1 }}>
                <DatePicker size="small" style={{ width: '100%' }} />
              </Form.Item>
            </div>

            <Form.Item>
              <Button type="primary" htmlType="submit" block size="small">
                Save Changes
              </Button>
            </Form.Item>
          </Form>
        )}
      </Modal>



    </div>
  );
}

export default TaskBoardPage;
