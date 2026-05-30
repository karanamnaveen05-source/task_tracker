import React from 'react';
import { Card, Tag } from 'antd';

function TaskItem({ task }) {
  const statusColors = {
    TODO: 'blue',
    IN_PROGRESS: 'orange',
    IN_REVIEW: 'purple',
    DONE: 'green',
    BLOCKED: 'red'
  };

  return (
    <Card className="mb-2">
      <strong>{task.title}</strong>
      <div>
        <Tag color={statusColors[task.status]}>{task.status}</Tag>
        <Tag>{task.priority}</Tag>
      </div>
    </Card>
  );
}

export default TaskItem;
