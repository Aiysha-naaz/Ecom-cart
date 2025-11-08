


import { useState, useContext, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import API from "../api";
import { UserContext } from "../contexts/UserContext";
import "../styles/Auth.css"; // import CSS

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();
  const { user, loginUser } = useContext(UserContext);

  useEffect(() => {
    if (user) navigate("/"); // redirect if already logged in
  }, [user, navigate]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/login", { email, password });
      localStorage.setItem("token", res.data.token);
      loginUser(res.data.user); // update context
      alert("Login successful!");
      navigate("/");
    } catch (err) {
      console.error(err);
      alert(err.response?.data?.message || "Login failed.");
    }
  };

  return (
    <form className="auth-form" onSubmit={handleSubmit}>
      <h2>Login</h2>
      <input
        type="email"
        placeholder="Email"
        value={email}
        required
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        required
        onChange={(e) => setPassword(e.target.value)}
      />
      <button type="submit">Login</button>
      <p className="switch-link" onClick={() => navigate("/register")}>
        Don't have an account? Register
      </p>
    </form>
  );
}

export default Login;
