const addTask = (tasks, task) => {
  tasks.push(task)
}

const listTasks = (tasks) => {
  for (let i=0; i<tasks.length; i++) {
    console.log(tasks[i])
  }
}

module.exports = {addTask, listTasks}