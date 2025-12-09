"use client";

import React, { useState, useMemo } from "react";
import Card from "../Cards/Card";
import recipesData from "../../data/recipes.json";
import styles from "./Home.module.css";
import InteractiveFilter from "../Filters/Filters";

export default function Home({ searchTerm }) {
    const [selectedFilters, setSelectedFilters] = useState({
        ingredients: "",
        appliance: "",
        ustensils: "",
    });

    const filterOptions = useMemo(() => {
        const ingredients = new Set(),
            appliance = new Set(),
            ustensils = new Set();

        recipesData.forEach((r) => {
            r.ingredients.forEach((i) => ingredients.add(i.ingredient.toLowerCase()));
            if (r.appliance) appliance.add(r.appliance.toLowerCase());
            r.ustensils?.forEach((u) => ustensils.add(u.toLowerCase()));
        });

        return {
            ingredients: [...ingredients].sort(),
            appliance: [...appliance].sort(),
            ustensils: [...ustensils].sort(),
        };
    }, []);

    const handleFilterChange = (type, value) => {
        setSelectedFilters((prev) => ({ ...prev, [type]: value }));
    };

    const filteredRecipes = useMemo(() => {
        let recipes = recipesData;

        if (searchTerm && searchTerm.length >= 3) {
            const term = searchTerm.toLowerCase();
            recipes = recipes.filter(
                (r) =>
                    r.name.toLowerCase().includes(term) ||
                    r.ingredients.some((i) => i.ingredient.toLowerCase().includes(term))
            );
        }

        if (selectedFilters.ingredients)
            recipes = recipes.filter((r) =>
                r.ingredients.some(
                    (i) => i.ingredient.toLowerCase() === selectedFilters.ingredients.toLowerCase()
                )
            );

        if (selectedFilters.appliance)
            recipes = recipes.filter(
                (r) => r.appliance.toLowerCase() === selectedFilters.appliance.toLowerCase()
            );

        if (selectedFilters.ustensils)
            recipes = recipes.filter((r) =>
                r.ustensils?.some(
                    (u) => u.toLowerCase() === selectedFilters.ustensils.toLowerCase()
                )
            );

        return recipes;
    }, [searchTerm, selectedFilters]);

    return (
        <main className={styles.main}>
            <div className={styles.container}>

                <div className={styles.filtresMenu}>
                    <div className={styles.filtres}>
                        {["ingredients", "appliance", "ustensils"].map((key) => (
                            <InteractiveFilter
                                key={key}
                                label={key}
                                options={filterOptions[key]}
                                selectedValue={selectedFilters[key]}
                                onSelect={handleFilterChange}
                                filterKey={key}
                            />
                        ))}
                    </div>
                    <p>{filteredRecipes.length} recettes</p>
                </div>

                <div className={styles.cartes}>
                    {filteredRecipes.length === 0 ? (
                        <p className={styles.noResults}>
                            Aucune recette ne correspond à vos filtres.<br />
                            Ajustez votre recherche.
                        </p>
                    ) : (
                        filteredRecipes.map((r) => <Card key={r.slug} {...r} />)
                    )}
                </div>

            </div>
        </main>
    );
}
