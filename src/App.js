import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./Home";
import TestAPI from "./TestAPI";
import TestCreate from "./TestCreate";
import TestCRUD from "./TestCRUD";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/test" element={<TestAPI />} />
        <Route path="/testCreate" element={<TestCreate />} />
        <Route path="/crud" element={<TestCRUD />} />
      </Routes>
    </Router>
  );
}

export default App;
