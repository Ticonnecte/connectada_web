import styles from "./card.module.css";
import { Trash2 } from "lucide-react";

interface CardProps {
  title: string;
  article: string;
  imageURL: string;
}

export function Card({ title, article, imageURL }: CardProps) {
  return (
    <div className={styles.card}>
      <div className={styles.cardHeader}>
        <h2 className={styles.title}>{title}</h2>
      </div>
      <div className={styles.cardIMG}>
        <img src={imageURL} alt="" />
      </div>
      <div className={styles.cardFooter}>
        <p className={styles.article}>{article}</p>
        <div className={styles.cardTrash}>
          <Trash2 size={16} color="#000000" />
        </div>
      </div>
    </div>
  );
}
