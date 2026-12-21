export class Task {
  title = "";
  id = "";
  isDone = false;
  difficulty = "easy";

  constructor(title, isDone, difficulty = "easy", id) {
    if (!id) {
      this.id = "task_" + new Date().getTime();
    } else {
      this.id = id;
    }
    this.title = title;
    this.isDone = isDone;
    this.difficulty = difficulty;
  }
}
