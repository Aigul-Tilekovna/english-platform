// src/pages/HomePage.jsx
import { useState } from "react";
import { CategoryCard } from "../components/CategoryCard";
import { FlipCard } from "../components/FlipCard";
import { alphabetData } from "../data/alphabet";
import { colorsData } from "../data/colors";
import { fruitsData } from "../data/fruits";
import { numbersData } from "../data/numbers";
import "./HomePage.css";

const HomePage = () => {
  const [activeCategory, setActiveCategory] = useState(null);

  const speak = (text) => {
    speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    utterance.pitch = 1.1;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="home-page">
      <main className="main-content">
        <div className="categories-container">
          <CategoryCard 
            titleEn="ABC / Letters" 
            titleKg="Тамгалар" 
            icon="🔤" 
            color="#A5D8FF" 
            onClick={() => setActiveCategory({ 
              title: "ABC / Тамгалар", 
              data: alphabetData, 
              type: "alphabet" 
            })} 
          />

          <CategoryCard 
            titleEn="Colors" 
            titleKg="Түстөр" 
            icon="🎨" 
            color="#FFE5B4" 
            onClick={() => setActiveCategory({ 
              title: "Colors / Түстөр", 
              data: colorsData, 
              type: "color" 
            })} 
          />

          <CategoryCard 
            titleEn="Fruits" 
            titleKg="Жемиштер" 
            icon="🍎" 
            color="#FFB6C1" 
            onClick={() => setActiveCategory({ 
              title: "Fruits / Жемиштер", 
              data: fruitsData, 
              type: "fruit" 
            })} 
          />

          <CategoryCard 
            titleEn="Numbers" 
            titleKg="Сандар" 
            icon="🔢" 
            color="#D8B4FF" 
            onClick={() => setActiveCategory({ 
              title: "Numbers / Сандар", 
              data: numbersData, 
              type: "number" 
            })} 
          />
        </div>
      </main>

      {/* Модалка */}
{activeCategory && (
  <div className="modal-overlay" onClick={() => setActiveCategory(null)}>
    <div className="modal-content" onClick={(e) => e.stopPropagation()}>
      
      {/* Кнопка ← Артка в левом верхнем углу модалки */}
      <button 
        className="modal-back-button"
        onClick={() => setActiveCategory(null)}
      >
        ← Артка
      </button>

      <h2 className="modal-title">{activeCategory.title}</h2>
      
      <div className="cards-grid">
        {activeCategory.data.map((item) => (
          <FlipCard 
            key={item.en} 
            en={item.en} 
            kg={item.kg} 
            type={activeCategory.type}
          />
        ))}
      </div>

      <button 
        className="close-btn" 
        onClick={() => setActiveCategory(null)}
      >
        Жабуу
      </button>
    </div>
  </div>
)}
    </div>
  );
};

export default HomePage;