"use client";

import React, { useState, useEffect, useRef } from "react";
import styles from "./Filters.module.css";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faMagnifyingGlass, faChevronDown, faChevronUp } from "@fortawesome/free-solid-svg-icons";

const labelMapping = {
    ingredients: "Ingrédients",
    appliance: "Appareils",
    ustensils: "Ustensiles"
};

export default function InteractiveFilter({ label, options, selectedValue, onSelect, filterKey }) {
    const [isOpen, setIsOpen] = useState(false);
    const [searchTerm, setSearchTerm] = useState("");
    const ref = useRef(null);

    useEffect(() => {
        const handleClickOutside = (e) => {
            if (ref.current && !ref.current.contains(e.target)) {
                setIsOpen(false);
                setSearchTerm("");
            }
        };
        document.addEventListener("mousedown", handleClickOutside);
        return () => document.removeEventListener("mousedown", handleClickOutside);
    }, []);

    const handleSelect = (value) => {
        onSelect(filterKey, value);
        setIsOpen(false);
        setSearchTerm("");
    };

    const filteredOptions = searchTerm
        ? options.filter((o) => o.includes(searchTerm.toLowerCase()) && o !== selectedValue)
        : options.filter((o) => o !== selectedValue);

    const displayText = selectedValue
        ? selectedValue.charAt(0).toUpperCase() + selectedValue.slice(1)
        : labelMapping[label];

    return (
        <div className={styles.dropdownContainer} ref={ref}>
            <button
                className={`${styles.filterButton} ${isOpen ? styles.active : ""}`}
                onClick={() => setIsOpen((prev) => !prev)}
            >
                {displayText}
                <FontAwesomeIcon icon={isOpen ? faChevronUp : faChevronDown} className={styles.arrowIcon} />
            </button>

            {selectedValue && (
                <div className={styles.tag}>
                    <span>{displayText}</span>
                    <button onClick={() => onSelect(filterKey, "")} className={styles.crossTag}>
                        ✕
                    </button>
                </div>
            )}

            {isOpen && (
                <div className={styles.dropdownContent}>
                    <div className={styles.searchBar}>
                        <FontAwesomeIcon icon={faMagnifyingGlass} className={styles.searchIcon} />
                        <input
                            type="text"
                            placeholder="Rechercher..."
                            value={searchTerm}
                            onChange={(e) => setSearchTerm(e.target.value)}
                            className={styles.searchInput}
                        />
                        {searchTerm && (
                            <button className={styles.clearSearch} onClick={() => setSearchTerm("")}>
                                ✕
                            </button>
                        )}
                    </div>

                    <div className={styles.optionsList}>
                        {selectedValue && (
                            <div className={`${styles.optionItem} ${styles.selectedOption}`} onClick={() => handleSelect("")}>
                                <span>{displayText}</span>
                                <span className={styles.optionCross}>✕</span>
                            </div>
                        )}

                        {filteredOptions.length > 0 ? (
                            filteredOptions.map((option) => (
                                <div key={option} className={styles.optionItem} onClick={() => handleSelect(option)}>
                                    {option.charAt(0).toUpperCase() + option.slice(1)}
                                </div>
                            ))
                        ) : (
                            <div className={styles.noOption}>Aucune option trouvée</div>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
