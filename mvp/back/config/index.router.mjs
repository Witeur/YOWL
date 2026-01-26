import { BrowserRouter as Router, Routes, Route, Navigate } from "react-router-dom";
import { useState } from "react";

import Home from "./home.jsx";
import Login from "./login.jsx";
import Register from "./register.jsx";
import Settings from "./settings.jsx";
import Achievements from "./achievements.jsx";

function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem("token");
    if (token) setIsLoggedIn(true);
  }, []);
 
 
  return (
 <Router>
  <Routes>

    <Route path="/" element={<Home />} />

    <Route
      path="/login"
      element={<Login setIsLoggedIn={setIsLoggedIn} />}
    />

    <Route path="/register" element={<Register />} />

    <Route
      path="/settings"
      element={isLoggedIn ? <Settings /> : <Navigate to="/login" />}
    />

    <Route
      path="/achievements"
      element={isLoggedIn ? <Achievements /> : <Navigate to="/login" />}
    />

    <Route path="*" element={<Navigate to="/" />} />

  </Routes>
</Router>
  );
}
 
export default App;

 
