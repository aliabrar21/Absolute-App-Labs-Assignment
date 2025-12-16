import React, { useContext, useEffect, useState } from 'react';
import { AuthProvider, AuthContext } from './contexts/AuthContext';
import { initData, getTasks, getUsers } from './utils/storage';

import LoginForm from './components/LoginForm';
import TaskForm from './components/TaskForm';
import TaskItem from './components/TaskList';
import UserCard from './components/UserList';
import UserDashboard from './components/UserDashboard';

import { DndProvider } from 'react-dnd';
import { HTML5Backend } from 'react-dnd-html5-backend';

import './App.css';

const AppContent = () => {
  const { user, logout } = useContext(AuthContext);
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    initData();
    setTasks(getTasks());
  }, []);

  const refresh = () => {
    setTasks(getTasks());
  };

  if (!user) return <LoginForm />;

  return (
    <DndProvider backend={HTML5Backend}>
      <button onClick={logout} style={{ margin: '10px' }}>
        Logout
      </button>

      {user.role === 'admin' && (
        <>
          <TaskForm refresh={refresh} />

          <div className="flex">
            {tasks.map(task => (
              <TaskItem key={task.id} task={task} />
            ))}

            {getUsers()
              .filter(u => u.role === 'user')
              .map(u => (
                <UserCard key={u.id} user={u} refresh={refresh} />
              ))}
          </div>
        </>
      )}

      {/* USER DASHBOARD */}
      {user.role === 'user' && <UserDashboard user={user} />}
    </DndProvider>
  );
};

export default function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
