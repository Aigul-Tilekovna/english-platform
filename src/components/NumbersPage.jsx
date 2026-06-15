// src/pages/NumbersPage.jsx
import React from "react";
import { FlipCard } from "../components/FlipCard";
import { numbersData } from "../data/numbers";
import PageLayout from "../components/PageLayout";

const NumbersPage = () => {
  return (
    <PageLayout title="Numbers / Сандар">
      <div className="cards-grid">
        {numbersData.map((item) => (
          <FlipCard
            key={item.en}
            en={item.en}
            kg={item.kg}
            type="number"
            
          />
        ))}
      </div>
    </PageLayout>
  );
};

export default NumbersPage;