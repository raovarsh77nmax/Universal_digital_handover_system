
function analyzeTasks(tasks) {
    const pendingTasks = tasks.filter(
        task => task.status.toLowerCase() !== "completed"
    );

    const completedTasks = tasks.filter(
        task => task.status.toLowerCase() === "completed"
    );

    const suggestions = [];

    if (pendingTasks.length > 0) {
        suggestions.push(
            "Assign all pending tasks to the successor."
        );
    }

    if (pendingTasks.length === 0) {
        suggestions.push(
            "All tasks are completed. Handover is ready!"
        );
    }

    return {
        totalTasks: tasks.length,
        pendingCount: pendingTasks.length,
        completedCount: completedTasks.length,
        pendingTasks: pendingTasks,
        suggestions: suggestions
    };
}
module.exports = { analyzeTasks };