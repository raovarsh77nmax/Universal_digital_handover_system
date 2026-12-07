
function generateSummary(data) {

    const summary = `
    HANDOVER SUMMARY

    Employee: ${data.employeeName || "Not provided"}

    Project: ${data.projectName || "Not provided"}

    Responsibilities: ${data.responsibilities || "Not provided"}

    Successor: ${data.successor || "Not assigned"}

    Deadline: ${data.deadline || "Not provided"}

    Pending Tasks: ${data.pendingTasks || 0}

    Please review all pending tasks and
    ensure that important documents and
    responsibilities are transferred.
    `;

    return summary;
}
module.exports = { generateSummary };