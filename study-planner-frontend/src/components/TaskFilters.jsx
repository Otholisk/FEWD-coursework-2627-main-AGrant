const TaskFilters = ({
	searchTerm,
	setSearchTerm,
	statusFilter,
	setStatusFilter,
	moduleFilter,
	setModuleFilter,
	deadlineFrom,
	setDeadlineFrom,
	deadlineTo,
	setDeadlineTo,
	modules,
	sortOrder,
	setSortOrder,
}) => {
	const handleClearFilters = () => {
		setSearchTerm("");
		setStatusFilter("all");
		setModuleFilter("all");
		setDeadlineFrom("");
		setDeadlineTo("");
		setSortOrder("none");
	};

	return (
		<div className={"task-filters"}>
			<h3>Filter Tasks</h3>
			<div className="task-search">
				<label htmlFor="task-search">Search Tasks:</label>
				<input
					id="task-search"
					type="search"
					placeholder="Search by title, module or description..."
					value={searchTerm}
					onChange={(e) => setSearchTerm(e.target.value)}
				/>
			</div>
			<div className={"deadline-filter"}>
				<div>
					<label htmlFor={"deadline-from"}> Deadline From:</label>
					<input
						id={"deadline-from"}
						type={"date"}
						value={deadlineFrom}
						max={deadlineTo || undefined}
						onChange={(e) => setDeadlineFrom(e.target.value)}
					/>
				</div>
				<div>
					<label htmlFor="deadline-to">Deadline To:</label>
					<input
						id="deadline-to"
						type="date"
						value={deadlineTo}
						min={deadlineFrom || undefined}
						onChange={(e) => setDeadlineTo(e.target.value)}
					/>
				</div>
			</div>
			<div className={"status-filter"}>
				<label htmlFor="status-filter">Filter by Status: </label>
				<select
					id={"status-filter"}
					value={statusFilter}
					onChange={(e) => setStatusFilter(e.target.value)}
				>
					<option value={"all"}>All Tasks</option>
					<option value={"not-started"}>Not Started</option>
					<option value={"underway"}>Underway</option>
					<option value={"completed"}>Completed</option>
				</select>
			</div>
			<div className={"module-filter"}>
				<label htmlFor={"module-filter"}> Filter by Module:</label>
				<select
					id={"module-filter"}
					value={moduleFilter}
					onChange={(e) => setModuleFilter(e.target.value)}
				>
					<option value={"all"}>All Modules</option>
					{modules.map((module) => (
						<option key={module} value={module}>
							{module}
						</option>
					))}
				</select>
			</div>
			<div className={"sort-filter"}>
				<label htmlFor={"sort-order"}>Sort by Deadline (Unscheduled Tasks Appear at the Bottom):</label>
				<select
					id={"sort-order"}
					value={sortOrder}
					onChange={(e) => setSortOrder(e.target.value)}
				>
					<option value={"ascending"}>Earliest First</option>
					<option value={"descending"}>Latest First</option>
				</select>
			</div>
			<button
				type="button"
				onClick={handleClearFilters}
			>
				Clear Filters
			</button>
		</div>
	);
};

export default TaskFilters;