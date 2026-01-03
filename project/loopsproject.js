

const tasks = [
  { id: 1, title: "Learn JavaScript", completed: true },
  { id: 2, title: "Practice Loops", completed: false },
  { id: 3, title: "Build Mini Project", completed: true }
];

console.log("=== Using FOR loop ===");
for (let i = 0; i < tasks.length; i++) {
  console.log(`Task ${i + 1}: ${tasks[i].title} - Completed: ${tasks[i].completed}`);
}

console.log("=== Using FOR...OF loop ===");
for (let task of tasks) {
  console.log(`${task.id}. ${task.title} (Completed: ${task.completed})`);
}

console.log("=== Using FOR...IN loop ===");
for (let index in tasks) {
  console.log(`Index ${index}: ${tasks[index].title}`);
}

console.log("=== Using forEach loop ===");
tasks.forEach((task) => {
  console.log(`Task: ${task.title} | Status: ${task.completed ? "Done" : "Pending"}`);
});

