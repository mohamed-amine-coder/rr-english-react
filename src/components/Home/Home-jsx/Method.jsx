import React from 'react';
import '../Home-css/Method.css';

const items = [
  {
    title: "علاش الإنجليزية مهمة",
    text: "الإنجليزية كتفتح بزاف ديال الأبواب: دراسة، خدمة، والوصول للمحتوى العالمي. كل نهار كنلقى مصطلحات ومصادر جديدة لي بالإنجليزية.",
    img: "../../../../public/logo.png",
  },
  {
    title: "التعلم بالتكرار الصغير",
    text: "خدم جلسات قصيرة كل نهار؛ 10-15 دقيقة فعّالة كتخلي الكلمات والقواعد يدخلوا براس بسرعة كبيرة.",
    img: "../../../../public/logo.png",
  },
  {
    title: "التعلم بالاستماع والنطق",
    text: "سمع نصوص بسيطة، وعدد الجمل ونطقهم بصوت عالي. هاد الطريقة كتقوي الفمامات والنطق وكتحسن الفهم السمعي.",
    img: "../../../../public/logo.png",
  },
  {
    title: "الكتابة التطبيقية",
    text: "كتب ملاحظات قصيرة، جمل بسيطة، أو ملخّص قصير بعد ما تقرأ نص. الكتابة كتثبت المعلومة وكتكشف الأخطاء.",
    img: "../../../../public/logo.png",
  },
  {
    title: "القراءة المركزة",
    text: "قرا نصوص قصيرة مع ملاحظات على الكلمات الصعبة. سطل على الجمل المهمة وبنّي رصيدك تدريجياً.",
    img: "../../../../public/logo.png",
  }
];

function Method() {
  return (
    <section className="method-section" aria-labelledby="method-title">
      <h2 id="method-title" className="method-title">كيفاش نتعلمو الإنجليزية</h2>

      <div className="method-list">
        {items.map((item, i) => {
          const isReverse = i % 2 === 1;
          return (
            <article
              key={item.title}
              className={`method-item ${isReverse ? 'reverse' : ''}`}
              role="article"
              aria-labelledby={`method-item-${i}-title`}
            >
              <div className="method-media" aria-hidden="true">
                <img src={item.img} alt={item.title} loading="lazy" />
              </div>

              <div className="method-body">
                <h3 id={`method-item-${i}-title`} className="method-item-title">{item.title}</h3>
                <p className="method-item-text">{item.text}</p>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}

export default Method;
