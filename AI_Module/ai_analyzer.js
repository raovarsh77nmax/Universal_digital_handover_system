
function analyzeHandover(data) {
    const missing = [];

    if (!data.employeeName) {
        missing.push("Employee Name");
    }

    if (!data.projectName) {
        missing.push("Project Name");
    }

    if (!data.responsibilities) {
        missing.push("Responsibilities");
    }

    if (!data.deadline) {
        missing.push("Deadline");
    }

    if (!data.successor) {
        missing.push("Successor Name");
    }

    return {
        missingInformation: missing,
        isComplete: missing.length === 0,
        completenessScore:
            Math.round(((5 - missing.length) / 5) * 100)
    };
}
module.exports = { analyzeHandover };