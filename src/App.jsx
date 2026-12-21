import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Root } from "./components/Root";
import { TaskBoard } from "./components/TaskBoard";

const queryClient = new QueryClient();

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Root>
        <TaskBoard />
      </Root>
    </QueryClientProvider>
  );
}
