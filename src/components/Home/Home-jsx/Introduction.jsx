import React, { useEffect, useState } from 'react';
import { auth } from '../../../js/firebase';
import { onAuthStateChanged } from "firebase/auth";
import '../Home-css/Introduction.css';
import { useNavigate } from 'react-router-dom';

function Introduction() {
  const [currentUser, setCurrentUser] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setCurrentUser(user); // إذا كان مسجل → user object، وإلا null
    });
    return () => unsubscribe();
  }, []);

  const sections = [
    { title: "المفردات", description: "زيد كلمات جديدة بسهولة مع الترجمة والنطق وجمل باش تطبق.", path: "/vocabulary" },
    { title: "القراءة", description: "نصوص قصيرة وشيقة مع سوالات باش تفهم المضمون مزيان.", path: "/reading" },
    { title: "الاستماع", description: "قَصَص مسموعة وتمارين باش تحسّن السمع ديالك.", path: "/listening" },
    { title: "الكتابة", description: "تدريبات على كتابة جُمَل وفقرات بسيطة وبالدارجة باش تبدا ترتاح.", path: "/writing" },
    { title: "القواعد", description: "أهم القواعد مبسطة مع أمثلة وتمارين قصيرة.", path: "/grammar" },
  ];

  const handleButtonClick = (path) => {
    navigate(currentUser ? path : "/login");
  };

  return (
    <section className="introduction" aria-labelledby="intro-title">
      <header className="intro-header">
        <h2 id="intro-title" className="intro-title">معلومات RR-ENGLISH</h2>
        <p className="intro-text">
          مع <strong>RR-English</strong> غادي تتعلم الإنجليزية بطريقة مبسطة وممتعة.
          كل قسم خُصّص باش يعطيك تدريب يومي من الكلمات حتى للقواعد.
        </p>
      </header>

      <div className="cards" role="list" aria-label="أقسام التعلم">
        {sections.map((section, index) => (
          <article
            key={section.title}
            className="card"
            role="listitem"
            tabIndex="0"
            aria-labelledby={`card-title-${index}`}
            data-section={section.title}
          >
            <div className="card-media" aria-hidden="true"></div>

            <div className="card-body">
              <h3 id={`card-title-${index}`} className="card-title">{section.title}</h3>
              <p className="card-desc">{section.description}</p>
              <div className="card-actions">
                <button
                  className={`card-btn ${currentUser ? 'primary' : 'ghost'}`}
                  onClick={() => handleButtonClick(section.path)}
                  aria-label={currentUser ? `بدا ${section.title}` : `سجل الدخول باش تبدا ${section.title}`}
                >
                  {currentUser ? "بدا" : "سجل الدخول"}
                </button>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Introduction;
