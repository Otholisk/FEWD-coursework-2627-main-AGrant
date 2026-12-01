const TaskList = ({tasks, onDeleteTask, onEditTask, onStatusChange}) => {
    return (
        <ul>
            {tasks.map((task) => (
                <li key={task._id}>
                    <h3>{task.title}</h3>

                    <p>Priority: {task.priority}</p>

                    <p>Status: {task.status}</p>
                    <p>Deadline: {task.deadline}</p>
                    <p>Description: {task.description}</p>
                    <label htmlFor={`status-${task._id}`}>Change Status:</label>
                    <select
                        id={`status-${task._id}`}
                        value={task.status || "not-started"}
                        onChange={(e) => onStatusChange(task._id, e.target.value)}
                    >
                        <option value="not-started">Not Started</option>
                        <option value="underway">underway</option>
                        <option value="completed">Completed</option>
                    </select>
                    <button onClick={() => onEditTask(task)}>Edit</button>
                    <button onClick={() => onDeleteTask(task._id)}>Delete</button>
                </li>
            ))}
        </ul>
    );
};

export default TaskList;
