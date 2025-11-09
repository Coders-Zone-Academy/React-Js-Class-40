import { useState, useEffect } from "react";
import "./App.css";
import { Routes, Route, useNavigate, useLocation } from "react-router-dom";
import Form from "./components/Form";
import Home from "./components/Home";
import RegisterForm from "./components/RegisterForm";

const USER_EMAIL = "user@gmail.com";
const USER_PASSWORD = "ABcd12345";

function App() {
  const [access, setAccess] = useState(false);
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const login = () => {
    setAccess(true);
    navigate("/home");
  };

  console.log("re-rendered");

  useEffect(() => {
    !access && navigate("/");
  }, [access]);

  const onExit = () => {
    setAccess(false);
    location.reload();
  };

  return (
    <div>
      <Routes>
        <Route path="/register" element={<Form login={login} />} />
        <Route path="/home" element={<Home onExit={onExit} />} />
        <Route path="/" element={<RegisterForm />} />
      </Routes>
    </div>
  );
}

export default App;
