import { Link } from 'react-router-dom';
import { money, formatDate, statusLabels } from '../../utils/formatters';
import styles from './TransactionCard.module.css';

export default function TransactionCard({ item, from, filterState }) {
  return (
    <article className={styles.card}>
      <div className={styles.info}>
        <h3><Link to={'/transaction/' + item.id} state={{ from, filterState }}>{item.title}</Link></h3>
        <p>{item.category} · {formatDate(item.date)}</p>
      </div>
      <div className={styles.right}>
        <strong className={item.type === 'income' ? styles.income : styles.expense}>
          {item.type === 'income' ? '+' : '−'}{money(item.amount)}
        </strong>
        <span className={item.status === 'planned' ? styles.planned : styles.completed}>{statusLabels[item.status]}</span>
      </div>
    </article>
  );
}
