import TaskList from "./TaskList.jsx"

const UnscheduledTasks = ({
	tasks, onDeleteTask, onEditTask, onStatusChange
}) => {
	const unscheduledTasks = tasks.filter((task) => !task.deadline)
	return (
		<div className={"unscheduled-tasks"}>
			<h3>Unscheduled Tasks</h3>
			{unscheduledTasks.length ===0 ? (
				<p>All tasks have deadlines!</p>
			) : (
				<TaskList
					tasks={unscheduledTasks}
					onDeleteTask={onDeleteTask}
					onEditTask={onEditTask}
					onStatusChange={onStatusChange}
				/>
			)}
		</div>
	);
};

export default UnscheduledTasks;