import { Link } from 'react-router-dom';
import { money, formatDate, statusLabels } from '../../utils/formatters';
import styles from './TransactionCard.module.css';

export default function TransactionCard({ item, from, filterState }) {
  return (
    <article className={styles.card}>
      <img className={styles.icon} src={item.image || 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%228%22%20fill%3D%22%23e6f0eb%22%2F%3E%3Cpath%20d%3D%22M13%2011h11l4%204v14H13z%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M24%2011v5h4M16%2020h9M16%2024h9%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E'} alt=""
        onError={event => {
          if (event.currentTarget.getAttribute('src') !== 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%228%22%20fill%3D%22%23e6f0eb%22%2F%3E%3Cpath%20d%3D%22M13%2011h11l4%204v14H13z%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M24%2011v5h4M16%2020h9M16%2024h9%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E') {
            event.currentTarget.src = 'data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20width%3D%2240%22%20height%3D%2240%22%20viewBox%3D%220%200%2040%2040%22%3E%3Crect%20width%3D%2240%22%20height%3D%2240%22%20rx%3D%228%22%20fill%3D%22%23e6f0eb%22%2F%3E%3Cpath%20d%3D%22M13%2011h11l4%204v14H13z%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linejoin%3D%22round%22%2F%3E%3Cpath%20d%3D%22M24%2011v5h4M16%2020h9M16%2024h9%22%20fill%3D%22none%22%20stroke%3D%22%23286750%22%20stroke-width%3D%221.7%22%20stroke-linecap%3D%22round%22%2F%3E%3C%2Fsvg%3E';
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
