import { money } from '../../utils/formatters';
import styles from './Summary.module.css';

export default function Summary({ totals }) {
  return (
    <section className={styles.summary} aria-label="Сводка проведённых операций">
      <article className={styles.card}>
        <h2>Баланс</h2>
        <strong className={totals.balance < 0 ? styles.expense : ''}>{money(totals.balance)}</strong>
      </article>
      <article className={styles.card}>
        <h2>Доходы</h2>
        <strong className={styles.income}>{money(totals.income)}</strong>
      </article>
      <article className={styles.card}>
        <h2>Расходы</h2>
        <strong className={styles.expense}>{money(totals.expense)}</strong>
      </article>
    </section>
  );
}
