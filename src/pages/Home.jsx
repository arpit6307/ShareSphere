// src/pages/Home.jsx
import React from 'react';
import AppNavbar from '../layout/Navbar';
import Hero from '../components/Home/Hero';
import Features from '../components/Home/Features';
import { Footer } from '../layout/Footer'; // Abhi hum Footer banayenge iske baad

const Home = () => {
  return (
    <>
      <AppNavbar />
      <Hero />
      <Features />
      <Footer />
    </>
  );
};

export default Home;