import Image from "next/image";
import Link from "next/link";
import styles from "./Card.module.css";

export default function Card({ slug, name, image, time, description, ingredients }) {
  return (
    <Link href={`/recette/${slug}`} className={styles.cardLink}>
      <div className={styles.card}>
        <div className={styles.imageContainer}>
          <Image
            src={`/images/recettes/${image}`}
            alt={name}
            width={380}
            height={250}
            className={styles.image}
          />
          <span className={styles.time}>{time}min</span>
        </div>

        <div className={styles.descriptionContainer}>
          <h2>{name}</h2>
          <h3>Recette</h3>
          <p>{description}</p>

          <h3>Ingrédients</h3>
          <div className={styles.ingredientsGrid}>
            {ingredients.map((item, index) => (
              <div key={index} className={styles.ingredientItem}>
                <span className={styles.ingredientName}>{item.ingredient}</span>
                <span className={styles.ingredientQty}>
                  {item.quantity ? `${item.quantity} ${item.unit ?? ""}` : "-"}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Link>
  );
}
