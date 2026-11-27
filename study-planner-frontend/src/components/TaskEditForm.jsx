import { useState } from "react";

const TaskEditForm = ({task, onSave, onCancel}) => {
	const [formData, setFormData] = useState({
		title: task.title || "",
		module: task.module || "",
		deadline: task.deadline || "",
		priority: task.priority || "medium",
		description: task.description || "",
	});

	const handleChange = (e) => {
		const {name, value} = e.target;
		setFormData({
			...formData,
			[name]: value,
		});
	};

	const handleSubmit = async (e) => {
		e.preventDefault();
		await onSave(formData);
	};

	return (
		<form onSubmit={handleSubmit}>
			<h2>Edit Task</h2>

			<label htmlFor="edit-title">Title</label>
			<input
				id="edit-title"
				type="text"
				name="title"
				value={formData.title}
				onChange={handleChange}
				required
			/>
			<br/>

			<label htmlFor="edit-module">Module</label>
			<input
				id="edit-module"
				type="text"
				name="module"
				value={formData.module}
				onChange={handleChange}
				required
			/>
			<br/>

			<label htmlFor="edit-deadline">Deadline</label>
			<input
				id="edit-deadline"
				type="date"
				name="deadline"
				value={formData.deadline}
				onChange={handleChange}
			/>
			<br/>

			<label htmlFor="edit-priority">Priority</label>
			<select
				id="edit-priority"
				name="priority"
				value={formData.priority}
				onChange={handleChange}
			>
				<option value="low">Low</option>
				<option value="medium">Medium</option>
				<option value="high">High</option>
			</select>
			<br/>

			<label htmlFor="edit-description">Description</label>
			<textarea
				id="edit-description"
				name="description"
				value={formData.description}
				onChange={handleChange}
			/>
			<br/>

			<button type="submit">Save</button>
			<button type="button" onClick={onCancel}>Cancel</button>
		</form>
	);
};

export default TaskEditForm;