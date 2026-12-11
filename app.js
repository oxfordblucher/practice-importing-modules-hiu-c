const fileHandler = require('./fileHandler.js')
const taskManager = require('./taskManager.js')
const tasks = require('./tasks.json')

let taskList = fileHandler.loadTasks('./tasks.json')
taskManager.addTask(taskList, "scoop kitty litter")
taskManager.listTasks(taskList)
fileHandler.saveTasks("./tasks.json", taskList)