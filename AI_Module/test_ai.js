
const { analyzeHandover } = require("./ai_analyzer");
const { analyzeTasks } = require("./task_analyzer");
const { generateSummary } = require("./summary_generator");

const employee = {
    employeeName: "Arjun",
    projectName: "Website Development",
    responsibilities: "",
    deadline: "",
    successor: "Rahul",
    pendingTasks: 2
};

const tasks = [
    { name: "Website Design", status: "Completed" },
    { name: "Database Connection", status: "Pending" },
    { name: "Testing", status: "Pending" }
];

console.log("===== HANDOVER ANALYSIS =====");

console.log(analyzeHandover(employee));

console.log("===== TASK ANALYSIS =====");

console.log(analyzeTasks(tasks));

console.log("===== HANDOVER SUMMARY =====");

console.log(generateSummary(employee));
