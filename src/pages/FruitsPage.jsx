// src/pages/FruitsPage.jsx
import React from "react";
import { FlipCard } from "../components/FlipCard";
import { fruitsData } from "../data/fruits";
import PageLayout from "../components/PageLayout";

const FruitsPage = () => {
  return (
    <PageLayout title="Fruits / Жемиштер">
      {fruitsData.map((item) => (
        <FlipCard
          key={item.en}
          en={item.en}
          kg={item.kg}
          type="fruit"
        />
      ))}
    </PageLayout>
  );
};

export default FruitsPage;