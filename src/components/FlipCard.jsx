// src/components/FlipCard.jsx
import React, { useState } from "react";
import "./FlipCard.css";


export const FlipCard = ({ en, kg, type = "fruit" }) => {
  const [flipped, setFlipped] = useState(false);

  const handleClick = () => {
    setFlipped(!flipped);
    const utterance = new SpeechSynthesisUtterance(en);
    utterance.lang = "en-US";
    utterance.rate = 0.92;
    speechSynthesis.speak(utterance);
  };

  return (
    <div className="flip-card" onClick={handleClick}>
      <div className={`flip-inner ${flipped ? "flipped" : ""}`}>

        {/* Передняя сторона */}
        <div className="front">
          <h2>{en}</h2>
          <p>{kg}</p>
        </div>

        {/* Задняя сторона */}
        <div className={`back ${type}`}>
          {type === "color" && (
            <div className="full-color" style={{ backgroundColor: en.toLowerCase() }} />
          )}

          {type === "fruit" && <div className="fruit-emoji">{getFruitEmoji(en)}</div>}
          {type === "number" && <div className="number-emoji">{getNumbersEmoji(en)}</div>}
          <h2>{en}</h2>
          <p>{kg}</p>
        </div>

      </div>
    </div>
  );
};

// Эмодзи фруктов
const getFruitEmoji = (en) => {
  const map = {
    "Apple": "🍎", "Banana": "🍌", "Orange": "🍊", "Grapes": "🍇",
    "Pineapple": "🍍", "Strawberry": "🍓", "Cherry": "🍒",
    "Watermelon": "🍉", "Melon": "🍈", "Lemon": "🍋", "Peach": "🍑",
    "Apricot": "🍑", "Plum": "🍑", "Kiwi": "🥝", "Mango": "🥭"
  };
  return map[en] || "🍎";
};
//
  const getNumbersEmoji = (en) => {
  const num = parseInt(en);
  const fruits = ["🍎", "🍌", "🍐", "🍒", "🍓", "🍊", "🥝", "🍇", "🍉", "🍍"];
  return fruits[num ] || "🍎";   // циклически повторяет фрукты
};
                                                        
