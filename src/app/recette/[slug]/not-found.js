import Image from "next/image";
import styles from "../../page.module.css";
import '../../style.css';
import Footer from '../../../components/Footer/Footer';

export default function NotFound() {
  return (
    <div>
      <div className={styles.notFound}>
        
        <Image
          src="/logo/les-petits-plats.png"
          alt="Logo Les Petits Plats"
          width={200}
          height={150}
          className={styles.notFoundLogo}
        />

        <h1>404 :(</h1>
        <p>La page que vous demandez est introuvable.</p>
      </div>
      <Footer />
    </div>
  );
}
