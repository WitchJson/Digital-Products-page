import React, { useState } from 'react';
import {
  FaChevronUp,
  FaChevronDown,
  FaRegClipboard,
  FaThLarge,
} from 'react-icons/fa';

function TypeOfCours({ setFilter }) {
  const [openMenu, setOpenMenu] = useState(null);
  const [checkedTypes, setCheckedTypes] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState(null);

  const handleMenuClick = (menuName) => {
    setOpenMenu(openMenu === menuName ? null : menuName);
  };

  const toggleType = (type) => {
    setCheckedTypes((prev) => {
      let newTypes;
      if (prev.includes(type)) {
        newTypes = prev.filter((i) => i !== type);
      } else {
        newTypes = [...prev, type];
      }
      setFilter({ types: newTypes, category: selectedCategory });
      return newTypes;
    });
  };

  const selectCategory = (category) => {
    setSelectedCategory(category);
    setFilter({ types: checkedTypes, category: category });
  };

  const labels = {
    ongoing: 'در حال برگزاری',
    completed: 'تکمیل ضبط شده‌ها',
    discount: 'تخفیف‌دار',
    older: 'قدیمی‌ترین‌ها',
    news: 'جدیدترین‌ها',
    lover: 'محبوب‌ترین‌ها',
  };

  return (
    <div className="filter-container">
      {/* نوع دوره */}
      <div className="filter-box">
        <div
          className="filter-header"
          onClick={() => handleMenuClick('type')}
          role="button"
          tabIndex={0}
        >
          <div className="header-left">
            <FaRegClipboard className="header-icon" />
            <span className="spans">نوع دوره</span>
          </div>
          {openMenu === 'type' ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        <div className={`filter-content ${openMenu === 'type' ? 'open' : ''}`}>
          {['ongoing', 'completed', 'discount'].map((item, idx) => (
            <label key={idx} className="filter-item">
              <input
                type="checkbox"
                checked={checkedTypes.includes(item)}
                onChange={() => toggleType(item)}
              />
              <span className="spans">{labels[item]}</span>
            </label>
          ))}
        </div>
      </div>

      {/* دسته دوره */}
      <div className="filter-box">
        <div
          className="filter-header"
          onClick={() => handleMenuClick('category')}
          role="button"
          tabIndex={0}
        >
          <div className="header-left">
            <FaThLarge className="header-icon" />
            <span className="spans">دسته دوره</span>
          </div>
          {openMenu === 'category' ? <FaChevronUp /> : <FaChevronDown />}
        </div>

        <div
          className={`filter-content ${openMenu === 'category' ? 'open' : ''}`}
        >
          {['older', 'news', 'lover'].map((item, idx) => (
            <label key={idx} className="filter-item">
              <input
                type="radio"
                name="category"
                checked={selectedCategory === item}
                onChange={() => selectCategory(item)}
              />
              <span className="spans">{labels[item]}</span>
            </label>
          ))}
        </div>
      </div>
    </div>
  );
}

export default TypeOfCours;
