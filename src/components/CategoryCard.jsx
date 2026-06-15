import React from "react";
import "./CategoryCard.css";

export const CategoryCard = ({ titleEn, titleKg, icon = "🔤", color = "#A5D8FF", onClick }) => {
  return (
    <div 
      className="category-card" 
      style={{ backgroundColor: color }}
      onClick={onClick}
    >
      <div className="icon-big">{icon}</div>
      <h3>{titleEn}</h3>
      <p>{titleKg}</p>
    </div>
  );
};