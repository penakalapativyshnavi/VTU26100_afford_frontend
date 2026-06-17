import { BrowserRouter, Routes, Route } from "react-router-dom";
import Navbar from "./Navbar";
import AllNotifications from "./AllNotifications";
import PriorityNotifications from "./PriorityNotifications";

function App() {
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<AllNotifications />} />
        <Route path="/priority" element={<PriorityNotifications />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;