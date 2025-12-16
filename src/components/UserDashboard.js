import React, { useEffect, useState } from 'react';
import { getTasks, saveTasks } from '../utils/storage';

const UserDashboard = ({ user }) => {
  const [tasks, setTasks] = useState([]);

  const loadTasks = () => {
    const allTasks = getTasks() || [];
    const myTasks = allTasks.filter(
      t => t.assigneeId === user.id
    );
    setTasks(myTasks);
  };

  useEffect(() => {
    loadTasks();

    const interval = setInterval(loadTasks, 1000);
    return () => clearInterval(interval);
  }, [user.id]);

  const completeTask = (id) => {
    const updated = getTasks().map(t =>
      t.id === id ? { ...t, status: 'Completed' } : t
    );
    saveTasks(updated);
    loadTasks();
  };

  return (
    <div className="card">
      <h2>My Tasks</h2>

      {tasks.length === 0 && <p>No tasks assigned</p>}

      {tasks.map(task => (
        <div key={task.id} className="task">
          <p><b>{task.title}</b></p>
          <p>Status: {task.status}</p>

          {task.status !== 'Completed' && (
            <button onClick={() => completeTask(task.id)}>
              Mark Completed
            </button>
          )}
        </div>
      ))}
    </div>
  );
};

export default UserDashboard;
