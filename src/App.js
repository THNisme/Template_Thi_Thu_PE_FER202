import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TestCRUD from "./TestCRUD";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/crud" element={<TestCRUD />} />
      </Routes>
    </Router>
  );
}

export default App;
