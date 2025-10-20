import React from "react";
import { Routes, Route } from "react-router-dom";
import Landing from "./components/Home/Home-jsx/Landing";
import Introduction from "./components/Home/Home-jsx/Introduction";
import Vocabulary from "./components/Courses/Vocabulary/vocabulary";
import Writing from "./components/Courses/Writing/Writing";
import Reading from "./components/Courses/Reading/Reading";
import Grammar from "./components/Courses/Grammar/Grammar";
import Listening from "./components/Courses/Listening/Listening";
import Login from "./components/Auth/Login";
import Signup from "./components/Auth/Signup"; 
import ProtectedPage from "./components/Auth/ProtectedPage";

import "./index.css";

function App() {
  return (
    <div style={{ color: "white", textAlign: "center" }}>
    <Routes>
      <Route path="/" element={<Landing />} />
      <Route path="/introduction" element={<Introduction />} />

      <Route path="/vocabulary" element={<ProtectedPage><Vocabulary /></ProtectedPage>} />
      <Route path="/writing" element={<ProtectedPage><Writing /></ProtectedPage>} />
      <Route path="/reading" element={<ProtectedPage><Reading /></ProtectedPage>} />
      <Route path="/grammar" element={<ProtectedPage><Grammar /></ProtectedPage>} />
      <Route path="/listening" element={<ProtectedPage><Listening /></ProtectedPage>} />

      <Route path="/login" element={<Login />} />
      <Route path="/signup" element={<Signup />} /> 
    </Routes>


    </div>
  );
}

export default App;
