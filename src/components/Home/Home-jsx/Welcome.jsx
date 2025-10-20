import React, { useEffect, useState } from 'react';
import { auth } from '../../../js/firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Auth from './Auth';
import '../Home-css/welcome.css';

function Welcome() {
  const [currentUser, setCurrentUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user); // إذا مسجّل → user object، وإلا null
    });
    return () => unsubscribe();
  }, []);

  return (
    <section className="welcome-container" aria-labelledby="welcome-title">
      {currentUser ? (
        <div className="welcome-card welcome-loggedin" role="region" aria-label="ترحيب المستخدم">
          <h1 id="welcome-title" className="welcome-title">
            مرحبا <span className="welcome-name">{currentUser.displayName || currentUser.email} 👋</span>
          </h1>
          <p className="welcome-sub">
            فرحانين بالعودة ديالك<span className="emoji">🚀</span>
          </p>
          <p className="welcome-desc">
            معانا غادي تتعلم الإنجليزية بطريقة
            <span className="highlight"> سهلة، ممتعة، وفعالة</span>
          </p>
        </div>
      ) : (
        <div className="welcome-card welcome-guest" role="region" aria-label="ترحيب الزائر">
          <h1 id="welcome-title" className="welcome-title">
            مرحبا بك في <strong>RR-English</strong> <span className="emoji">🌟</span>
          </h1>
          <p className="welcome-sub">
            كلمات جديدة، نصوص ممتعة، وقواعد مبسطة لكل مستواك
          </p>
          <p className="welcome-desc">
            ابدأ الآن وطور مستواك من <span className="accent">الصفر</span> إلى الاحتراف!
          </p>
          <div className="auth-wrapper">
            <Auth />
          </div>
        </div>
      )}
    </section>
  );
}

export default Welcome;
