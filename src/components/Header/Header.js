"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import styles from './Header.module.css';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faMagnifyingGlass } from '@fortawesome/free-solid-svg-icons';

export default function Header({ onSearch }) {
  const [searchTerm, setSearchTerm] = useState("");
  const [debouncedTerm, setDebouncedTerm] = useState("");

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedTerm(searchTerm);
    }, 300);
    return () => clearTimeout(timer);
  }, [searchTerm]);

  useEffect(() => {
    if (debouncedTerm.length >= 3 || debouncedTerm.length === 0) {
      onSearch(debouncedTerm);
    }
  }, [debouncedTerm, onSearch]);

  return (
    <header>
      <div>
        <Image 
          src="/logo/les-petits-plats.png"
          alt="Logo Les Petits Plats"
          width={400}
          height={300}
          className={styles.image}
        />
      </div>
      <div className={styles.recherchePlats}>
        <h1>Découvrez nos recettes <br /> du quotidien, simples et délicieuses</h1>
        <div className={styles.searchWrapper}>
          <FontAwesomeIcon icon={faMagnifyingGlass} className={styles.searchIcon} />
          <input
            placeholder="Rechercher une recette, un ingrédient, ..."
            value={searchTerm}
            onChange={e => setSearchTerm(e.target.value)}
          />
          {searchTerm && (
            <button className={styles.clearSearch} onClick={() => setSearchTerm('')}>✕</button>
          )}
        </div>
      </div>
    </header>
  );
}
