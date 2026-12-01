import { useState, useEffect, useContext } from "react";
import { AuthContext } from "../context/AuthContext";
import Navbar from "../components/Navbar";
import { getTasks, createTask, deleteTask, updateTask, updateTaskStatus} from "../services/api";
import TaskEditForm from "../components/TaskEditForm";
import TaskList from "../components/TaskList";
import TaskForm from "../components/TaskForm";
import UnscheduledTasks from "../components/UnscheduledTasks";
import TaskFilters from "../components/TaskFilters.jsx";
import TaskCharts from "../components/TaskCharts";


import "./Dashboard.css";

const Dashboard = () => {
	const { token } = useContext(AuthContext);
	const [tasks, setTasks] = useState([]);
	const [editingTask, setEditingTask] = useState(null);
	const [statusFilter, setStatusFilter] = useState("all");
	const [moduleFilter, setModuleFilter] = useState("all");
	const [sortOrder, setSortOrder] = useState("ascending");
	const [deadlineFrom, setDeadlineFrom] = useState("");
	const [deadlineTo, setDeadlineTo] = useState("");
	const [searchTerm, setSearchTerm] = useState("");
	const [viewMode, setViewMode] = useState("list");
	const [currentMonth, setCurrentMonth] = useState(new Date());

	// Load task
	useEffect(() => {
		const loadTasks = async () => {
			try {
				const data = await getTasks(token);
				setTasks(data);
			} catch (error) {
			console.error("Error loading tasks:", error);
			}
		};

		if (token) {
			loadTasks();
		}
	}, [token]);

	// Handle task creation
	const handleTaskCreated = async (taskData) => {
		try {
			await createTask(token, taskData);

			// Refresh task list after creation
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
		console.error("Error creating task:", error);
		throw error;
		}
	};

	// Handle task deletion
	const handleTaskDeleted = async (taskId) => {
		const confirmed = window.confirm("Are you sure you want to delete this task?");
		if (!confirmed) return;

		try {
			await deleteTask(token, taskId);

			// Refresh task list after deletion
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
			console.error("Error deleting task:", error);
			alert("Failed to delete task. Please try again.");
		}
	};

	const handleEditTask = (task) => {
		setEditingTask(task);
	}

	const handleUpdateTask = async (updatedData) => {
		try {
			await updateTask(token, editingTask._id, updatedData);

			// Refresh task list after update
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
			setEditingTask(null); // Exit edit mode
		} catch (error) {
			console.error("Error updating task:", error);
			alert("Failed to update task. Please try again.");
		}
	};

	const handleStatusChange = async (taskId, newStatus) => {
		try {
			await updateTaskStatus(token, taskId, newStatus);

			// Refresh task list after status change
			const updatedTasks = await getTasks(token);
			setTasks(updatedTasks);
		} catch (error) {
			console.error("Error updating task status:", error);
			alert("Failed to update task status. Please try again.");
		}
	}

	const modules = [...new Set(
		tasks.map((task) => task.module).filter((module)=> module && module.trim() && module.toLowerCase() !== "")
	)]

	const filteredTasks = tasks.filter((task) => {
		const search = searchTerm.toLowerCase().trim();

		const matchesSearch =
			String(task.title || "").toLowerCase().includes(search) ||
			String(task.module || "").toLowerCase().includes(search) ||
			String(task.description || "").toLowerCase().includes(search);

		const taskDate = task.deadline ? new Date(task.deadline) : null;
		const deadlineDate = taskDate && !Number.isNaN(taskDate.getTime()) ? taskDate.toISOString().slice(0,10) : "";
		const hasDeadlineFilter = deadlineFrom || deadlineTo;

		const matchesDeadline = !hasDeadlineFilter || (
			deadlineDate !== "" && (!deadlineFrom || deadlineDate >= deadlineFrom) && (!deadlineTo || deadlineDate <= deadlineTo)
		);

		const matchesStatus = statusFilter === "all" ||task.status === statusFilter;

		const matchesModule = moduleFilter === "all" ||task.module === moduleFilter;

		return matchesSearch && matchesStatus && matchesModule && matchesDeadline;
	});

	const sortedTasks = [...filteredTasks].sort((a, b) => {
		if (!a.deadline) return 1;
		if(!b.deadline) return -1;

		if(sortOrder === "ascending") {
			return a.deadline.localeCompare(b.deadline)
		}
		if(sortOrder === "descending") {
			return b.deadline.localeCompare(a.deadline);
		}
		}
	)

	const year = currentMonth.getFullYear();
	const month = currentMonth.getMonth();

	const firstDayOfMonth = new Date(year, month, 1);
	const daysInMonth = new Date(year, month + 1, 0).getDate();

	// Make Monday the first day of the week
	const startingDay = (firstDayOfMonth.getDay() + 6) % 7;

	// Create the calendar dates, including empty spaces
	const calendarCells = [
		...Array(startingDay).fill(null),
		...Array.from(
			{ length: daysInMonth },
			(_, index) => new Date(year, month, index + 1)
		)
	];

	// Group tasks by their deadline
	const tasksByDate = filteredTasks.reduce((groups, task) => {
		if (!task.deadline) return groups;

		const dateKey = String(task.deadline).slice(0, 10);

		if (!groups[dateKey]) {
			groups[dateKey] = [];
		}

		groups[dateKey].push(task);

		return groups;
	}, {});

	// Statistics
	const totalTasks = tasks.length;

	const completedTasks = tasks.filter((task)=> task.status === "completed").length;
	const underwayTasks = tasks.filter((task)=> task.status === "underway").length;
	const notStartedTasks = tasks.filter((task)=> task.status === "not-started").length;

	const completionPercentage = totalTasks === 0 ? 0 : (completedTasks / totalTasks) * 100;


	return (
		<>
			<Navbar />
			<div className={"dashboard"}>
				<h1>Dashboard</h1>
				<div className={"dashboard-stats"}>
					<p>Total Tasks: {totalTasks}</p>
					<p>Completed Tasks: {completedTasks}</p>
					<p>Underway Tasks: {underwayTasks}</p>
					<p>Not Started Tasks: {notStartedTasks}</p>
					<p>Completion Percentage: {completionPercentage.toFixed(2)}%</p>
					<TaskCharts tasks={tasks} />
				</div>

				<TaskForm onTaskCreated={handleTaskCreated} />
				{editingTask && (
				<TaskEditForm
					task={editingTask}
					onSave={handleUpdateTask}
					onCancel={() => setEditingTask(null)}
				/>
				)}
				<div className={"filters"}>
					<TaskFilters
						searchTerm={searchTerm}
						setSearchTerm={setSearchTerm}
						statusFilter={statusFilter}
						setStatusFilter={setStatusFilter}
						moduleFilter={moduleFilter}
						setModuleFilter={setModuleFilter}
						deadlineFrom={deadlineFrom}
						setDeadlineFrom={setDeadlineFrom}
						deadlineTo={deadlineTo}
						setDeadlineTo={setDeadlineTo}
						modules={modules}
						sortOrder={sortOrder}
						setSortOrder={setSortOrder}
					/>
				</div>
				<div className={"view-controls"}>
					<button
						type="button"
						className={viewMode === "list" ? "active" : ""}
						onClick={() => setViewMode("list")}
					>List View</button>
					<button
						type="button"
						className={viewMode === "calendar" ? "active" : ""}
						onClick={() => setViewMode("calendar")}
					>Calendar View</button>
				</div>
				{viewMode === "list" ? (
					<TaskList
						tasks={sortedTasks}
						onDeleteTask={handleTaskDeleted}
						onEditTask={handleEditTask}
						onStatusChange={handleStatusChange}
					/>
				) : (
					<div className="calendar-view">
						<div className="calendar-header">
							<button
								type="button"
								onClick={() => setCurrentMonth(new Date(year, month - 1, 1))}
							>Previous</button>

							<h2>
								{currentMonth.toLocaleDateString("en-GB", {
									month: "long",
									year: "numeric"
								})}
							</h2>

							<button
								type="button"
								onClick={() => setCurrentMonth(new Date(year, month + 1, 1))}
							>Next</button>
						</div>

						<div className="calendar-grid">
							{["Monday", "Tuesday", "Wednesday", "Thursday",
								"Friday", "Saturday", "Sunday"].map((day) => (
								<div className="calendar-weekday" key={day}>
									{day}
								</div>
							))}

							{calendarCells.map((date, index) => {
								if (!date) {
									return (
										<div className="calendar-cell empty" key={`empty-${index}`}/>
									);
								}

								const dateKey = [
									date.getFullYear(),
									String(date.getMonth() + 1).padStart(2, "0"),
									String(date.getDate()).padStart(2, "0")
								].join("-");

								const isToday =
									date.toDateString() === new Date().toDateString();

								return (
									<div className={`calendar-cell ${isToday ? "today" : ""}`} key={dateKey}>
										<span className="calendar-date">
											{date.getDate()}
										</span>
										{(tasksByDate[dateKey] || []).map((task) => (
											<button
												type="button"
												className="calendar-task"
												key={task._id}
												onClick={() => handleEditTask(task)}
												title={task.title}
											>{task.title}</button>
										))}
									</div>
								);
							})}
						</div>
						<UnscheduledTasks
							tasks={filteredTasks}
							onDeleteTask={handleTaskDeleted}
							onEditTask={handleEditTask}
							onStatusChange={handleStatusChange}
						/>
					</div>
				)}
			</div>
		</>
	);
};

export default Dashboard;
