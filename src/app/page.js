"use client";

import './style.css';
import { useState } from 'react';
import Header from '../components/Header/Header';
import Home from '../components/Home/Home';
import Footer from '../components/Footer/Footer';

export default function HomePage() {
  const [searchTerm, setSearchTerm] = useState("");

  return (
    <div className="container">
      <Header onSearch={setSearchTerm} />
      <Home searchTerm={searchTerm} />
      <Footer />
    </div>
  );
}

