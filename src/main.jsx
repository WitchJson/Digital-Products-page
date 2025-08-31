import React, { useState } from 'react';
import ReactDOM from 'react-dom/client';
import './style.css';
import CardList from './CardItem';
import cards from './backEndData';
import TypeOfCours from './FilterSearchCards';
import './FilterSearchCardsStyle.css';
function MyCours() {
  return <h1 style={{
    position:'relative',
    left:'-100px',
    color:'#8982fe'
  }}>My React Cours</h1>;
}

function App() {
  // حالت فیلتر رو با ساختار آبجکت میگیریم
  // types: آرایه‌ای از نوع‌های انتخاب شده
  // category: یکی از گزینه‌های مرتب‌سازی یا null
  const [filter, setFilter] = useState({ types: [], category: null });

  // فیلتر کردن کارت‌ها بر اساس انواع انتخاب شده (چند انتخابی)
  let filteredCards = cards.filter((card) => {
    if (filter.types.length === 0) return true; // اگر نوعی انتخاب نشده همه رو بیار

    // هر کدوم از نوع‌های انتخاب شده رو بررسی می‌کنیم، اگر حداقل یکی درست بود کارت رو نگه میداریم
    return filter.types.some((type) => {
      if (type === 'ongoing') return card.endCourse === false;
      if (type === 'completed') return card.endCourse === true;
      if (type === 'discount') return card.discount === true;
      return false;
    });
  });

  // مرتب سازی کارت‌ها بر اساس دسته انتخاب شده
  if (filter.category === 'news') {
    filteredCards = filteredCards.sort(
      (a, b) => new Date(b.date) - new Date(a.date)
    );
  } else if (filter.category === 'older') {
    filteredCards = filteredCards.sort(
      (a, b) => new Date(a.date) - new Date(b.date)
    );
  } else if (filter.category === 'lover') {
    filteredCards = filteredCards.sort((a, b) => b.liked - a.liked);
  }

  return (
    <React.StrictMode>
      <MyCours />
      <TypeOfCours setFilter={setFilter} />
      <div className="page-wrapper">
        <div className="cards-container">
          {filteredCards.map((card, index) => (
            <CardList key={index} {...card} />
          ))}
        </div>
      </div>
    </React.StrictMode>
  );
}

ReactDOM.createRoot(document.getElementById('root')).render(<App />);
