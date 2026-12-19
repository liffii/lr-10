import { Link } from 'react-router-dom';
import { money, formatDate, statusLabels } from '../../utils/formatters';
import styles from './TransactionCard.module.css';

export default function TransactionCard({ item, from, filterState }) {
  const fallbackImage = item.type === 'income' ? '/income-marker.svg' : '/expense-marker.svg';

  return (
    <article className={styles.card}>
      <img className={item.image ? styles.image : styles.marker} src={item.image || fallbackImage} alt=""
        onError={event => {
          const src = event.currentTarget.getAttribute('src');
          if (src !== fallbackImage && src !== '/placeholder.svg') {
            event.currentTarget.src = fallbackImage;
          } else if (src === fallbackImage) {
            event.currentTarget.src = '/placeholder.svg';
          }
        }} />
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
