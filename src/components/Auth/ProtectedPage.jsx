import React, { useEffect, useState } from "react";
import { auth } from "../../js/firebase";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import "./ProtectedPage.css"; // ملف CSS جديد

function ProtectedPage({ children }) {
  const [loading, setLoading] = useState(true);
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      if (user) setCurrentUser(user);
      else navigate("/login"); // redirect إلا ما مسجل
      setLoading(false);
    });

    return () => unsubscribe();
  }, [navigate]);

  const handleLogout = async () => {
    await signOut(auth);
    navigate("/");
  };

  if (loading) return <p>Loading...</p>;

  return (
    <div className="protected-page">
      {/* المحتوى ديال الصفحة */}
      {children}

      {/* Logout button أسفل الصفحة */}
      {currentUser && (
        <div className="logout-container">
          <button className="logout-btn" onClick={handleLogout}>
            تسجيل الخروج
          </button>
        </div>
      )}
    </div>
  );
}

export default ProtectedPage;
