import { Task } from "../data/entity/Task";

const TASKS_LOCAL_STORAGE_KEY = "TASKS_LOCAL_STORAGE_KEY";

export const LocalStorageService = {
  getTasks: function () {
    let parsedTasks;
    const rawTasks = localStorage.getItem(TASKS_LOCAL_STORAGE_KEY);
    if (!rawTasks) {
      parsedTasks = [];
    } else {
      parsedTasks = JSON.parse(rawTasks);
    }

    for (let i = 0; i < parsedTasks.length; i++) {
      parsedTasks[i].__proto__ = Task.prototype;
    }

    return parsedTasks; 
  },

  saveTasks: function (tasks) {
    localStorage.setItem(TASKS_LOCAL_STORAGE_KEY, JSON.stringify(tasks));
  },
};
