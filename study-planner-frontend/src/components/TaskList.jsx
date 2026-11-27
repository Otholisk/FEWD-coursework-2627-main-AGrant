const TaskList = ({tasks, onDeleteTask, onEditTask}) => {
    return (
        <ul>
            {tasks.map((task) => (
                <li key={task._id}>
                    {task.title} - {task.priority}
                    <button onClick={() => onEditTask(task)}>Edit</button>
                    <button onClick={() => onDeleteTask(task._id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
