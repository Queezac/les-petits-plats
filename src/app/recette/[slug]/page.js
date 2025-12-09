import { notFound } from "next/navigation";
import Image from "next/image";

import Footer from '../../../components/Footer/Footer';
import recettesData from "../../../data/recipes.json";
import styles from "../../page.module.css";
import '../../style.css';

export default async function RecettePage({ params }) {

  const { slug } = await params;

  if (!slug) notFound();

  const recette = recettesData.find(r => r.slug === slug);

  if (!recette) notFound();

  return (
    <div className={styles.page}>
        <div className={styles.headerRecette}>
            <Image 
                src="/logo/les-petits-plats.png"
                alt="Logo Les Petits Plats"
                width={400}
                height={300}
                className={styles.imageHeaderRecette}
            />
        </div>
        <div className={styles.pageRecette}>
            <Image 
                src={`/images/recettes/${recette.image}`}
                alt={recette.name}
                width={700}
                height={400}
                className={styles.imageRecette}
            />
            <div className={styles.descriptionRecette}>
                <h1>{recette.name}</h1>

                <h2>Temps de préparation</h2>
                <p className={styles.time}>{recette.time}min</p>

                <h2>Ingrédients</h2>
                <div className={styles.ingredientsContainer}>
                {recette.ingredients.map((ing, index) => (
                    <div key={index} className={styles.ingredientItem}>
                    <p className={styles.ingredientName}>{ing.ingredient}</p>
                    <p className={styles.ingredientQty}>
                        {ing.quantity ? `${ing.quantity} ${ing.unit ?? ""}` : ""}
                    </p>
                    </div>
                ))}
                </div>
                <h2>Ustensiles nécessaires</h2>
                <div className={styles.ustensilsContainer}>
                {recette.ustensils.map((ustensil, index) => (
                    <div key={index} className={styles.ustensilItem}>
                    {ustensil}
                    </div>
                ))}
                </div>
                <h2>Appareils nécessaires</h2>
                <div className={styles.applianceContainer}>
                    <div className={styles.applianceItem}>
                        {recette.appliance}
                    </div>
                </div>
                <h2>Recette</h2>
                <p>{recette.description}</p>
            </div>
        </div>
        <Footer />
    </div>
  );
}
