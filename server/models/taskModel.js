import {taskDB} from "../db/database.js";
import {v4 as uuidv4} from "uuid";

// ✅ Allowed values (important for validation)
const VALID_STATUS = ["not-started", "underway", "completed"];
const VALID_PRIORITY = ["low", "medium", "high"];

// validate task info
const validateTask = (task) => {
	// check if title exists
	if (typeof task.title !== "string" || task.title.trim() === "") {
		throw new Error("Task title is required")
	}

	// check title length
	if (task.title.trim().length > 100) {
		throw new Error("Task title must be less than 100 characters");
	}

	// check module
	if (typeof task.module !== "string" || task.module.trim() === "") {
		throw new Error("Module name is required");
	}

	// check if deadline is a valid date if provided
	if (task.deadline) {
		const date = new Date(task.deadline);
		if (Number.isNaN(date.getTime())) {
			throw new Error("please enter a valid deadline");
		}
	}

	// Check priority
	if (task.priority && !VALID_PRIORITY.includes(task.priority)) {
		throw new Error("please enter a valid priority");
	}
}

// ✅ CREATE TASK
export const createTask = async (task) => {
	validateTask(task);
	const newTask = {
		_id: uuidv4(),

		userId: task.userId,

		title: task.title || "Untitled Task",
		description: task.description || "",

		module: task.module || "General",

		deadline: task.deadline || null,

		priority: VALID_PRIORITY.includes(task.priority) ? task.priority : "medium",

		status: "not-started",

		createdAt: new Date(),
		updatedAt: new Date(),

		tags: Array.isArray(task.tags) ? task.tags : [],
		estimatedHours: task.estimatedHours || 0,
		actualHours: 0,
		notes: task.notes || "",
	};

	return taskDB.insert(newTask);
};

// ✅ GET TASKS
export const getTasksByUser = (userId, filters = {}) => {
	const query = {userId};

	// ✅ filtering
	if (filters.module) query.module = filters.module;
	if (filters.priority) query.priority = filters.priority;
	if (filters.status) query.status = filters.status;

	return taskDB.find(query);
};

// ✅ UPDATE TASK
export const updateTask = async (id, userId, update) => {
	// ✅ prevent overwriting critical fields
	delete update._id;
	delete update.userId;
	delete update.createdAt;

	// ✅ validate priority
	if (update.priority && !VALID_PRIORITY.includes(update.priority)) {
		throw new Error("Invalid priority value");
	}

	// ✅ validate status
	if (update.status && !VALID_STATUS.includes(update.status)) {
		throw new Error("Invalid status value");
	}

	return taskDB.update(
		{_id: id, userId},
		{
			$set: {
				...update,
				updatedAt: new Date(),
			},
		}
	);
};

// ✅ DELETE TASK
export const deleteTask = (id, userId) => taskDB.remove({_id: id, userId});

// ✅ UPDATE STATUS (more robust)
export const updateStatus = async (id, userId, status) => {
	if (!VALID_STATUS.includes(status)) {
		throw new Error("Invalid status value");
	}

	return taskDB.update(
		{_id: id, userId},
		{
			$set: {
				status,
				updatedAt: new Date(),
			},
		}
	);
};
