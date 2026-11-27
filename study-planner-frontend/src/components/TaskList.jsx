const TaskList = ({tasks, onDeleteTask}) => {
    return (
        <ul>
            {tasks.map((task) => (
                <li key={task._id}>
                    {task.title} - {task.priority}
                    <button onClick={() => onDeleteTask(task._id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
