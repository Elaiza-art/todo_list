import { ListItem } from "./components/ListItem";
import { Container } from "./styles";

export const List = ({ tasks }) => {
  if (!tasks || tasks.length === 0) {
    return (
      <Container>
        <p style={{ color: "#D2CF9A", textAlign: "center" }}>Нет задач</p>
      </Container>
    );
  }

  return (
    <Container>
      {tasks.map((task) => (
        <ListItem key={task.id} task={task} />
      ))}
    </Container>
  );
};
