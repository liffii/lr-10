import { Link } from 'react-router-dom';
import styles from './DetailsPage.module.css';

export default function NotFoundPage() {
  return (
    <section className={styles.page}>
      <h1>404 — Страница не найдена</h1>
      <p>Проверьте адрес или вернитесь к списку операций.</p>
      <Link to="/">На главную</Link>
    </section>
  );
}
