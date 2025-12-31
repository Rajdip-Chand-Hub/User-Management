import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import UserManagement from "./pages/UserManagement.jsx";
import UserProfile from "./pages/UserProfile.jsx";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserManagement />} />
        <Route path="/user-profile" element={<UserProfile/>} />
      </Routes>
    </Router>
  );
}

export default App;
