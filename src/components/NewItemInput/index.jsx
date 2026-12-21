import { useState } from "react";
import { Container, Input } from "./styles";
import { useAddTask } from "../../data/hooks/useTasks";

export const NewItemInput = () => {
  const [value, setValue] = useState("");
  const { mutate: addTask } = useAddTask();

  const onKeyPress = (e) => {
    if (e.code !== "Enter") return;
    if (value.trim() === "") {
      alert("Значение не может быть пустым!");
      return;
    }
    addTask({ title: value.trim(), difficulty: "easy" });
    setValue("");
  };

  return (
    <Container>
      <Input
        placeholder="Новая задача..."
        value={value}
        onChange={(e) => setValue(e.target.value)}
        onKeyDown={onKeyPress}
      />
    </Container>
  );
};
