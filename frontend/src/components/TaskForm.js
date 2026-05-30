import React, { useState } from 'react';
import { Input, Button, Form, message, Select, DatePicker } from 'antd';
import axios from '../services/api';
import dayjs from 'dayjs';

function TaskForm({ onTaskCreated }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('LOW');
  const [dueDate, setDueDate] = useState(null);
  const [assignee, setAssignee] = useState('');

  const handleSubmit = async () => {
    try {
      const res = await axios.post('/tasks', {
        title,
        description,
        priority,
        assignee_id: assignee,
        due_date: dueDate ? dayjs(dueDate).format('YYYY-MM-DD') : null,
      });
      onTaskCreated(res.data);

      // Reset form
      setTitle('');
      setDescription('');
      setPriority('LOW');
      setDueDate(null);
      setAssignee('');

      message.success('Task created successfully!');
    } catch (err) {
      message.error('Failed to create task. Please try again.');
    }
  };

  return (
    <Form onFinish={handleSubmit} layout="vertical" className="mb-3">
      <Form.Item label="Title" required>
        <Input value={title} onChange={(e) => setTitle(e.target.value)} />
      </Form.Item>

      <Form.Item label="Description">
        <Input.TextArea value={description} onChange={(e) => setDescription(e.target.value)} />
      </Form.Item>

      <Form.Item label="Priority">
        <Select value={priority} onChange={(val) => setPriority(val)}>
          <Select.Option value="LOW">LOW</Select.Option>
          <Select.Option value="MEDIUM">MEDIUM</Select.Option>
          <Select.Option value="HIGH">HIGH</Select.Option>
        </Select>
      </Form.Item>

      <Form.Item label="Due Date">
        <DatePicker value={dueDate} onChange={(date) => setDueDate(date)} />
      </Form.Item>

      <Form.Item label="Assignee (User ID)">
        <Input value={assignee} onChange={(e) => setAssignee(e.target.value)} />
      </Form.Item>

      <Form.Item>
        <Button type="primary" htmlType="submit">Add Task</Button>
      </Form.Item>
    </Form>
  );
}

export default TaskForm;
