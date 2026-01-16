import { ThemeProvider } from "@/components/theme-provider"
import TadayApp from "./components/TadayApp"


function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="vite-ui-theme">
      <TadayApp />
    </ThemeProvider>
  )
}

export default App