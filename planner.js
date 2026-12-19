"use strict";
function plan(tasks) {
  if (!Array.isArray(tasks) || tasks.length > 1000) throw new Error("Expected at most 1000 tasks");
  const graph = new Map();
  for (const task of tasks) {
    if (!task || typeof task.id !== "string" || !/^[a-zA-Z0-9_-]{1,64}$/.test(task.id) ||
        !Array.isArray(task.after) || !Number.isSafeInteger(task.minutes) || task.minutes < 1 || task.minutes > 100000)
      throw new Error("Invalid task");
    if (graph.has(task.id)) throw new Error("Duplicate task: " + task.id);
    if (new Set(task.after).size !== task.after.length) throw new Error("Duplicate dependency");
    graph.set(task.id, task);
  }
  for (const task of graph.values())
    for (const dep of task.after)
      if (!graph.has(dep)) throw new Error("Unknown dependency: " + dep);
  const pending = new Set(graph.keys()), finish = new Map(), waves = [], schedule = [];
  while (pending.size) {
    const ready = [...pending].filter(id => graph.get(id).after.every(dep => finish.has(dep))).sort();
    if (!ready.length) throw new Error("Dependency cycle: " + [...pending].sort().join(", "));
    waves.push(ready);
    for (const id of ready) {
      const task = graph.get(id);
      const start = Math.max(0, ...task.after.map(dep => finish.get(dep)));
      const end = start + task.minutes;
      finish.set(id, end);
      schedule.push({id, start, end});
      pending.delete(id);
    }
  }
  return {waves, schedule, totalMinutes: Math.max(0, ...finish.values())};
}
module.exports = {plan};
