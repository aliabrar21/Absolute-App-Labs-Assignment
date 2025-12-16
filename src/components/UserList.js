import { useDrop } from 'react-dnd';
import { getTasks, saveTasks } from '../utils/storage';


const UserCard = ({ user, refresh }) => {   
    const [, drop] = useDrop(() => ({
        accept: 'TASK',
        drop: (task) => {
        const tasks = getTasks().map(t =>
            t.id === task.id ? { ...t, assigneeId: user.id } : t
        );
    saveTasks(tasks);
    refresh();
}
}));


return <div ref={drop} className="card">{user.username}</div>;
};


export default UserCard;