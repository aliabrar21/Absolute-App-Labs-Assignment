import { useDrag } from 'react-dnd';


const TaskItem = ({ task }) => {
    const [{ isDragging }, drag] = useDrag(() => ({
        type: 'TASK',
        item: task,
        collect: monitor => ({ isDragging: !!monitor.isDragging() 
    })
}));


return (
    <div ref={drag} className="task" style={{ opacity: isDragging ? 0.5 : 1 }}>
        {task.title}
    </div>
);
};


export default TaskItem;