import React from "react";
import Todos from "./components/Todos/Todos";
import useFavicon from "./hooks/useFavicon";

function App() {
  useFavicon();

  return <Todos />;
}

export default App;
