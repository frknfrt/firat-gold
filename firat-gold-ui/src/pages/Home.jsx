// src/pages/Home.jsx
import React from 'react';
import Hero from "../components/Hero";
import FeaturedProducts from "../components/FeaturedProducts";
import BestSellers from "../components/BestSellers";
import InfoCards from '../components/InfoCards'; // InfoCards bileşenini içeri aktarın

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedProducts />
      <BestSellers />
      <InfoCards /> {/* Yeni bölümü ekledik */}
    </>
  );
}
