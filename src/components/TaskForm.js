import React, { useState } from 'react';
import { v4 as uuid } from 'uuid';
import { getUsers, getTasks, saveTasks } from '../utils/storage';


const TaskForm = ({ refresh }) => {
const [title, setTitle] = useState('');
const [assignee, setAssignee] = useState('');
const users = getUsers().filter(u => u.role === 'user');


const addTask = () => {
    const tasks = getTasks();
    tasks.push({ 
        id: uuid(), title, assigneeId: Number(assignee), status: 'Pending' 
    });
    saveTasks(tasks);
    refresh();
};


return (
    <div className="card">
        <h3>Create Task</h3>
        <input placeholder="Task title" onChange={e => setTitle(e.target.value)} />
        <select onChange={e => setAssignee(e.target.value)}>
        <option>Select User</option>
        {
         users.map(u => 
            <option key={u.id} value={u.id}>{u.username}</option>
        )}
        </select>
        <button onClick={addTask}>Add Task</button>
    </div>
);
};


export default TaskForm;