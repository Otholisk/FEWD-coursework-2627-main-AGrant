import {useState} from "react";

const TaskForm = ({ onTaskCreated }) => {
	// Stores values from form inputs
	const [formData, setFormData] = useState({
		title: "",
		module: "",
		deadline: "",
		priority: "medium",
		description: "",
	});

	// Update relevant fields when typing
	const handleChange = (e) => {
		const {name, value} = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	// Handle form submission
	const handleSubmit = async (e) => {
		e.preventDefault();

		try {
			await onTaskCreated(formData);

			// Clear form after successful submission
			setFormData({
				title: "",
				module: "",
				deadline: "",
				priority: "medium",
				description: "",
			});
		} catch (err) {
			console.error("Error creating task:", err);
		}
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2> Add a Study Task</h2>

			<label htmlFor={"title"}>Title</label>
			<input
				id="title"
				type="text"
				name="title"
				value={formData.title}
				onChange={handleChange}
				required
			/>
			<br/>
			<label htmlFor={"module"}>Module</label>
			<input
				id="module"
				type="text"
				name="module"
				value={formData.module}
				onChange={handleChange}
				required
			/>
			<br/>
			<label htmlFor={"deadline"}>Deadline</label>
			<input
				id="deadline"
				type="date"
				name="deadline"
				value={formData.deadline}
				onChange={handleChange}
				min={"2000-01-01"}
				max={"2030-12-31"}
			/>
			<br/>
			<label htmlFor={"priority"}>Priority</label>
			<select
				id="priority"
				name="priority"
				value={formData.priority}
				onChange={handleChange}
			>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="high">High</option>
			</select>
			<br/>
			<label htmlFor={"description"}>Description</label>
			<textarea
				id="description"
				name="description"
				value={formData.description}
				onChange={handleChange}
			/>
			<br/>
			<button type="submit">Add Task</button>
			<br/>
		</form>
	);
};

export default TaskForm;