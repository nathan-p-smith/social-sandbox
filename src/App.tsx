import "@mantine/core/styles.css";
import { MantineProvider } from "@mantine/core";
import { theme } from "./theme";
import { DashboardHeader } from "./components/Header";

export default function App() {
  return (
    <MantineProvider theme={theme}>
      <DashboardHeader />
    </MantineProvider>
  );
}
