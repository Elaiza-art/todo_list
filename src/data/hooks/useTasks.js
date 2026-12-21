import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { LocalStorageService } from "../../services/LocalStorage";
import { Task } from "../entity/Task";

const runPromise = function (func) {
  return new Promise(function (resolve) {
    setTimeout(function () {
      resolve(func());
    }, 500);
  });
};

export const useTasks = function () {
  return useQuery({
    queryKey: ["tasks"],
    queryFn: function () {
      return runPromise(function () {
        return LocalStorageService.getTasks();
      });
    },
  });
};

export const useAddTask = function () {
  const { data: tasks } = useTasks();
  const client = useQueryClient();

  return useMutation({
    mutationFn: function (params) {
      return runPromise(function () {
        const newTask = new Task(params.title, false, params.difficulty);
        const updatedTasks = tasks.concat([newTask]);
        LocalStorageService.saveTasks(updatedTasks);
      });
    },
    onSuccess: function () {
      client.invalidateQueries(["tasks"]);
    },
  });
};

export const useToggleTask = function () {
  const { data: tasks } = useTasks();
  const client = useQueryClient();

  return useMutation({
    mutationFn: function (taskId) {
      return runPromise(function () {
        const updatedTasks = tasks.map(function (task) {
          if (task.id === taskId) {
            return new Task(task.title, !task.isDone, task.difficulty, task.id);
          }
          return task;
        });
        LocalStorageService.saveTasks(updatedTasks);
      });
    },
    onSuccess: function () {
      client.invalidateQueries(["tasks"]);
    },
  });
};

export const useDeleteTask = function () {
  const { data: tasks } = useTasks();
  const client = useQueryClient();

  return useMutation({
    mutationFn: function (taskId) {
      return runPromise(function () {
        const updatedTasks = tasks.filter(function (task) {
          return task.id !== taskId;
        });
        LocalStorageService.saveTasks(updatedTasks);
      });
    },
    onSuccess: function () {
      client.invalidateQueries(["tasks"]);
    },
  });
};

export const useSetDifficulty = function () {
  const { data: tasks } = useTasks();
  const client = useQueryClient();

  return useMutation({
    mutationFn: function (params) {
      return runPromise(function () {
        const updatedTasks = tasks.map(function (task) {
          if (task.id === params.taskId) {
            return new Task(
              task.title,
              task.isDone,
              params.difficulty,
              task.id,
            );
          }
          return task;
        });
        LocalStorageService.saveTasks(updatedTasks);
      });
    },
    onSuccess: function () {
      client.invalidateQueries(["tasks"]);
    },
  });
};
