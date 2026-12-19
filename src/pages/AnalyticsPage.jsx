import { useMemo } from 'react';
import { useFinanceContext } from '../context/FinanceContext';
import { calculateCategories, calculateTotals } from '../utils/calculations';
import { money, percent } from '../utils/formatters';
import Summary from '../components/Summary/Summary';
import styles from './AnalyticsPage.module.css';

function CategoryList({ title, items, income }) {
  return (
    <section className={styles.panel}>
      <h2>{title}</h2>
      {items.length === 0 ? <p className={styles.empty}>Нет проведённых операций.</p> :
        <ul className={styles.rows}>
          {items.map(item => (
            <li key={item.category}>
              <div className={styles.row}>
                <span>{item.category} ({item.count})</span>
                <strong>{money(item.total)} · {percent(item.percent)}</strong>
              </div>
              <div className={styles.track}>
                <div className={income ? styles.income : styles.expense} style={{ width: item.percent + '%' }} />
              </div>
            </li>
          ))}
        </ul>
      }
    </section>
  );
}

export default function AnalyticsPage() {
  const { transactions } = useFinanceContext();
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const income = useMemo(() => calculateCategories(transactions, 'income'), [transactions]);
  const expense = useMemo(() => calculateCategories(transactions, 'expense'), [transactions]);
  return (
    <div className={styles.page}>
      <div className={styles.heading}>
        <h1>Аналитика</h1>
        <p>Учитываются только проведённые операции.</p>
      </div>
      <Summary totals={totals} />
      <div className={styles.columns}>
        <CategoryList title="Доходы по категориям" items={income} income />
        <CategoryList title="Расходы по категориям" items={expense} />
      </div>
    </div>
  );
}
