import {useState} from 'react'
import{ResponsiveContainer, PieChart, Pie, Sector, Tooltip, Legend} from "recharts";

const TaskCharts = ({ tasks }) => {
	const [showCharts, setShowCharts] = useState(false);

	const statusData = [
		{
			name: "Completed",
			value: tasks.filter((task) => task.status === "completed").length
		},
		{
			name: "Underway",
			value: tasks.filter((task) => task.status === "underway").length
		},
		{
			name: "Not Started",
			value: tasks.filter((task) => task.status === "not-started").length
		}
	];

	const priorityData = [
		{
			name: "High",
			value: tasks.filter((task) => task.priority === "high").length
		},
		{
			name: "Medium",
			value: tasks.filter((task) => task.priority === "medium").length
		},
		{
			name: "Low",
			value: tasks.filter((task) => task.priority === "low").length
		}
	]
	const statusColours = ["#22c55e", "#3b82f6", "#eeff00"];
	const priorityColours = ["#ef4444", "#f59e0b", "#22c55e"];
	const renderCustomShape = (colours) => (props) => {
		return (
			<Sector
				{...props}
				fill={colours[props.index]}
			/>
		);
	};

	const renderCustomLegend = (colours) => (props) => {
		const { payload } = props;

		return (
			<ul className="custom-legend">
				{payload.map((entry, index) => (
					<li key={`legend-${index}`}>
                    <span
						className="legend-colour"
						style={{ backgroundColor: colours[index] }}
					/>
						{entry.value}
					</li>
				))}
			</ul>
		);
	};

	return (
		<div className={"task-charts"}>
			<button type={"button"} onClick={()=> setShowCharts(!showCharts)}>
				{showCharts ? "Hide Task Charts" : "Show Task Charts"}
			</button>

			{showCharts && (
				<div className={"charts-container"}>
					<div className={"chart"}>
						<h3>Task Completion</h3>
						<ResponsiveContainer width="100%" height={300}>
							<PieChart>
								<Pie
									data={statusData}
									dataKey={"value"}
									nameKey={"name"}
									cx={"50%"}
									cy={"50%"}
									outerRadius={100}
									label
									shape={renderCustomShape(statusColours)}
								/>
								<Tooltip />
								<Legend content={renderCustomLegend(statusColours)}/>
							</PieChart>
						</ResponsiveContainer>
					</div>
					<div className={"chart"}>
						<h3>Task Priority</h3>

						<ResponsiveContainer width="100%" height={300}>
							<PieChart>
								<Pie
									data={priorityData}
									dataKey={"value"}
									nameKey={"name"}
									cx={"50%"}
									cy={"50%"}
									outerRadius={100}
									label
									shape={renderCustomShape(priorityColours)}
								/>
								<Tooltip />
								<Legend content={renderCustomLegend(priorityColours)}/>
							</PieChart>
						</ResponsiveContainer>
					</div>
				</div>
			)}
		</div>
	);
};

export default TaskCharts;