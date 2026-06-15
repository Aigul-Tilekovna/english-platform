// src/pages/ColorsPage.jsx
import React from "react";
import { FlipCard } from "../components/FlipCard";
import { colorsData } from "../data/colors";
import PageLayout from "../components/PageLayout";

const ColorsPage = () => {
  return (
    <PageLayout title="Colors / Түстөр">
      {colorsData.map((item) => (
        <FlipCard
          key={item.en}
          en={item.en}
          kg={item.kg}
          type="color"
        />
      ))}
    </PageLayout>
  );
};

export default ColorsPage;