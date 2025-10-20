import React, { useState } from "react";
import { auth } from "../../js/firebase";
import { signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate, Link } from "react-router-dom";
import "./Login.css";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      await signInWithEmailAndPassword(auth, email, password);
      navigate("/"); // بعد تسجيل الدخول يروح للصفحة الرئيسية
    } catch (err) {
      alert(err.message);
    }
  };

  return (
    <div className="login-container">
      <h2>سجل لحسابك</h2>
      <form onSubmit={handleLogin}>
        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        <button type="submit">Login</button>
      </form>
      <p className="changeTo">
        <Link to="/signup">ماعنديش حساب !</Link>
      </p>
    </div>
  );
}

export default Login;
