import styled from "styled-components";
import {
  useToggleTask,
  useDeleteTask,
  useSetDifficulty,
} from "../../../data/hooks/useTasks";

const LEVELS = ["easy", "medium", "hard"];
const LEVEL_COLORS = { easy: "#6B8E4E", medium: "#D29A3B", hard: "#C25A3B" };

const Task = styled.div`
  display: flex;
  align-items: center;
  padding: 25.5px 16px;
  background-color: #323d25;
  border-radius: 16px;
  cursor: pointer;
  opacity: ${(p) => (p.$isDone ? 0.55 : 1)};
  transition: opacity 0.2s;
`;

const Dot = styled.span`
  width: 10px;
  height: 10px;
  border-radius: 50%;
  background-color: ${(p) => LEVEL_COLORS[p.$level] || "#6B8E4E"};
  margin-right: 12px;
  flex-shrink: 0;
  cursor: pointer;
  position: relative;
  transition: transform 0.2s;

  &::before {
    content: "";
    position: absolute;
    inset: -6px;
  }

  &::after {
    content: "";
    position: absolute;
    inset: -4px;
    border-radius: 50%;
    border: 2px solid ${(p) => LEVEL_COLORS[p.$level] || "#6B8E4E"};
    opacity: 0;
    transform: scale(0.6);
    transition:
      opacity 0.2s,
      transform 0.2s;
  }

  &:hover::after {
    opacity: 0.5;
    transform: scale(1);
  }

  &:hover {
    transform: scale(1.1);
  }
`;

const Title = styled.span`
  flex: 1;
  min-width: 0;
  font-size: 14px;
  color: #d2cf9a;
  text-decoration: ${(p) => (p.$isDone ? "line-through" : "none")};
  word-break: break-word;
  overflow-wrap: break-word;
`;

const Icon = styled.button`
  background: none;
  border: none;
  flex-shrink: 0;
  cursor: pointer;
  margin-left: 10px;
  mask-repeat: no-repeat;
  mask-position: center;
  mask-size: contain;
  transition:
    background-color 0.2s,
    transform 0.2s;
  &:hover {
    transform: scale(1.15);
  }
`;

const DoneIcon = styled(Icon)`
  width: 15px;
  height: 15px;
  background-color: #d2cf9a;
  -webkit-mask-image: url(/images/svg/done.svg);
  mask-image: url(/images/svg/done.svg);
  display: ${(p) => (p.$isDone ? "block" : "none")};
`;

const DeleteIcon = styled(Icon)`
  width: 18px;
  height: 18px;
  background-color: #d2cf9a;
  -webkit-mask-image: url(/images/svg/delete.svg);
  mask-image: url(/images/svg/delete.svg);
  &:hover {
    background-color: #e57373;
  }
`;

export const ListItem = function ({ task }) {
  const { mutate: toggleTask } = useToggleTask();
  const { mutate: deleteTask } = useDeleteTask();
  const { mutate: setDifficulty } = useSetDifficulty();

  const onDotClick = function (e) {
    e.stopPropagation();
    const i = LEVELS.indexOf(task.difficulty);
    const nextLevel = LEVELS[(i + 1) % LEVELS.length];
    setDifficulty({
      taskId: task.id,
      difficulty: nextLevel,
    });
  };

  const onDeleteClick = function (e) {
    e.stopPropagation();
    deleteTask(task.id);
  };

  const onTaskClick = function () {
    toggleTask(task.id);
  };

  const onDoneClick = function (e) {
    e.stopPropagation();
    toggleTask(task.id);
  };

  const onDotKeyDown = function (e) {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      onDotClick(e);
    }
  };

  return (
    <Task $isDone={task.isDone} onClick={onTaskClick}>
      <Dot
        role="button"
        tabIndex={0}
        $level={task.difficulty}
        onClick={onDotClick}
        onKeyDown={onDotKeyDown}
        aria-label={`Сложность: ${task.difficulty}. Кликни, чтобы изменить`}
        title={`Сложность: ${task.difficulty}. Кликни, чтобы изменить`}
      />
      <Title $isDone={task.isDone}>{task.title}</Title>
      <DoneIcon $isDone={task.isDone} onClick={onDoneClick} title="Выполнено" />
      <DeleteIcon onClick={onDeleteClick} title="Удалить" />
    </Task>
  );
};
