const fs = require("fs")

const saveTasks = (filePath, tasks) => {
  fs.writeFileSync(filePath, JSON.stringify(tasks))
}

const loadTasks = (filePath) => {
  const tasks = fs.readFileSync(filePath)
  return tasks || []
}

module.exports = {saveTasks, loadTasks}