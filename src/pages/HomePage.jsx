import { useCallback, useMemo, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useFinanceContext } from '../context/FinanceContext';
import { useDebounce } from '../hooks/useDebounce';
import { useAsyncData } from '../hooks/useAsyncData';
import { searchTransactions } from '../api/client';
import { calculateTotals, filterTransactions } from '../utils/calculations';
import { validateRange } from '../utils/validators';
import Summary from '../components/Summary/Summary';
import FilterBar, { emptyFilters } from '../components/FilterBar/FilterBar';
import StatusView from '../components/StatusView/StatusView';
import TransactionCard from '../components/TransactionCard/TransactionCard';
import styles from './HomePage.module.css';

export default function HomePage() {
  const { transactions, clearTransactions } = useFinanceContext();
  const location = useLocation();
  const [query, setQuery] = useState(() => location.state?.filterState?.query ?? '');
  const [filters, setFilters] = useState(() => location.state?.filterState?.filters ?? emptyFilters);
  const debouncedQuery = useDebounce(query, 300);

  const load = useCallback(signal => searchTransactions(transactions, debouncedQuery, signal),
    [transactions, debouncedQuery]);
  const result = useAsyncData(load);
  const rangeError = validateRange(filters.min, filters.max);
  const totals = useMemo(() => calculateTotals(transactions), [transactions]);
  const visible = useMemo(() => result.data && !rangeError
    ? filterTransactions(result.data, filters) : [], [result.data, filters, rangeError]);

  function clearHistory() {
    if (window.confirm('Удалить все операции? Отменить это действие нельзя.')) {
      clearTransactions();
      setQuery('');
      setFilters(emptyFilters);
    }
  }

  return (
    <div className={styles.dashboard}>
      <div className={styles.heading}>
        <h1>Операции</h1>
        <Link to="/add" className={styles.add}>Добавить операцию</Link>
      </div>
      <div className={styles.summary}>
        <p>Сводка по проведённым операциям</p>
        <Summary totals={totals} />
      </div>
      <div className={styles.filters}>
        <FilterBar query={query} setQuery={setQuery} filters={filters} setFilters={setFilters} rangeError={rangeError} />
      </div>
      <section className={styles.list} aria-labelledby="operations-title">
        <div className={styles.listHeading}>
          <h2 id="operations-title">История операций</h2>
          <button type="button" className={styles.clear} disabled={transactions.length === 0} onClick={clearHistory}>
            Удалить всю историю
          </button>
        </div>
        {transactions.length === 0 ? <StatusView message="История операций пуста." /> :
          rangeError ? <StatusView status="success" message="Исправьте диапазон сумм." /> :
          result.status !== 'success' ? <StatusView status={result.status} retry={result.retry} /> :
          visible.length === 0 ? <StatusView message="Операции не найдены." /> :
          <div className={styles.cards}>
            {visible.map(item => <TransactionCard key={item.id} item={item}
              from={location.pathname} filterState={{ query, filters }} />)}
          </div>}
      </section>
    </div>
  );
}
