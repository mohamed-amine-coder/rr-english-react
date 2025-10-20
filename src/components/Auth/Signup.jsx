import React, { useState } from "react";
import { auth, db } from "../../js/firebase";
import { createUserWithEmailAndPassword, updateProfile } from "firebase/auth";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { useNavigate, Link } from "react-router-dom";
import "./Signup.css";

function Signup() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState(""); 
  const [sexe, setSexe] = useState(""); // الحقل الجديد
  const navigate = useNavigate();

  const handleSignup = async (e) => {
    e.preventDefault();
    try {
      const userCredential = await createUserWithEmailAndPassword(auth, email, password);
      await updateProfile(userCredential.user, { displayName: username });

      await setDoc(doc(db, "users", userCredential.user.uid), {
        username: username,
        email: email,
        sexe: sexe,             // القيمة اللي اختارها المستخدم
        role: "free",
        progress: {
          vocabulary: 0,
          reading: 0,
          writing: 0,
          listening: 0,
          grammar: 0
        },
        createdAt: serverTimestamp()
      });

      navigate("/");
    } catch (err) {
      if (err.code === "auth/email-already-in-use") {
        alert("This email is already registered. Please login instead.");
        navigate("/login");
      } else {
        alert(err.message);
      }
    }
  };

  return (
    <div className="signup-container">
      <h2>أنشئ حسابك</h2>
      <form onSubmit={handleSignup}>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          required
        />

        <div className="gender-selection">
            <label className={`gender-btn ${sexe === "Female" ? "selected" : ""}`} onClick={() => setSexe("Female")}>
                ♀️ متعلمة
            </label>
            <label className={`gender-btn ${sexe === "Male" ? "selected" : ""}`} onClick={() => setSexe("Male")}>
                ♂️ متعلم
            </label>
        </div>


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
        <button type="submit">Sign Up</button>
      </form>
      <p className="changeTo">
        <Link to="/login">ديجا عندي حساب !</Link>
      </p>
    </div>
  );
}

export default Signup;
