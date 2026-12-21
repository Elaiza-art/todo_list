import { useState } from "react";
import { ProgressBar } from "../ProgressBar";
import { List } from "../List";
import { NewItemInput } from "../NewItemInput";
import { useTasks } from "../../data/hooks/useTasks";
import { Subtitle, Legend, LegendItem, LegendIcon, Middle } from "./styles";

const LEVELS = [
  { key: "all", label: "Все", color: "#D2CF9A" },
  { key: "easy", label: "Easy", color: "#6B8E4E" },
  { key: "medium", label: "Medium", color: "#D29A3B" },
  { key: "hard", label: "Hard", color: "#C25A3B" },
];

export const TaskBoard = function () {
  const { data: tasks } = useTasks();
  const [filter, setFilter] = useState("all");

  const doneCount = tasks
    ? tasks.filter(function (t) {
        return t.isDone;
      }).length
    : 0;
  const total = tasks ? tasks.length : 0;

  const filtered =
    filter === "all"
      ? tasks
      : tasks.filter(function (t) {
          return t.difficulty === filter;
        });

  const onFilterClick = function (level) {
    setFilter(level);
  };

  return (
    <>
      <h1>Мои задачи</h1>
      <Subtitle>
        {doneCount} из {total} закончено
      </Subtitle>
      <ProgressBar done={doneCount} total={total} />
      <Middle>
        <List tasks={filtered} />
        <NewItemInput />
      </Middle>
      <Legend>
        <LegendIcon title="Фильтр по сложности" />
        {LEVELS.map(function (level) {
          return (
            <LegendItem
              key={level.key}
              $active={filter === level.key}
              $dotColor={level.color}
              onClick={function () {
                onFilterClick(level.key);
              }}
            >
              {level.label}
            </LegendItem>
          );
        })}
      </Legend>
    </>
  );
};
