import { useCallback, useState } from 'react';
import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { useFinanceContext } from '../context/FinanceContext';
import { useAsyncData } from '../hooks/useAsyncData';
import { getTransaction } from '../api/client';
import { money, typeLabels, statusLabels, formatDate } from '../utils/formatters';
import StatusView from '../components/StatusView/StatusView';
import TransactionForm from '../components/TransactionForm/TransactionForm';
import styles from './DetailsPage.module.css';

export default function DetailsPage() {
  const { id } = useParams();
  const location = useLocation();
  const navigate = useNavigate();
  const { transactions, updateTransaction, deleteTransaction } = useFinanceContext();
  const [editing, setEditing] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(false);

  const load = useCallback(signal => getTransaction(transactions, id, signal), [transactions, id]);
  const result = useAsyncData(load);
  const item = result.data;

  function goBack() {
    navigate(location.state?.from === '/' ? location.state.from : '/', {
      state: { filterState: location.state?.filterState },
    });
  }

  function save(data) {
    updateTransaction(id, data);
    setEditing(false);
  }

  function remove() {
    deleteTransaction(id);
    goBack();
  }

  return (
    <section className={styles.page}>
      <button className={styles.back} type="button" onClick={goBack}>← Назад к операциям</button>
      {result.status !== 'success' ? <StatusView status={result.status} retry={result.retry} /> :
        !item ? <StatusView message="Операция не найдена или была удалена." /> :
        editing ? <>
          <h1>Редактирование операции</h1>
          <TransactionForm key={id} initial={item} onSave={save} onCancel={() => setEditing(false)} />
        </> : <>
          <h1>{item.title}</h1>
          <article className={styles.card}>
            <strong className={item.type === 'income' ? styles.income : styles.expense}>
              {item.type === 'income' ? '+' : '−'}{money(item.amount)}
            </strong>
            <dl className={styles.details}>
              <dt>Тип операции</dt><dd>{typeLabels[item.type]}</dd>
              <dt>Категория</dt><dd>{item.category}</dd>
              <dt>Дата</dt><dd>{formatDate(item.date)}</dd>
              <dt>Статус</dt><dd>{statusLabels[item.status]}</dd>
              <dt>Заметка</dt><dd>{item.note || '—'}</dd>
            </dl>
            {confirmDelete ? (
              <div className={styles.confirm}>
                <p role="alert">Удалить эту операцию?</p>
                <div className={styles.actions}>
                  <button type="button" className={styles.danger} onClick={remove}>Да, удалить</button>
                  <button type="button" onClick={() => setConfirmDelete(false)}>Отмена</button>
                </div>
              </div>
            ) : <div className={styles.actions}>
              <button type="button" onClick={() => setEditing(true)}>Редактировать</button>
              <button type="button" className={styles.danger} onClick={() => setConfirmDelete(true)}>Удалить</button>
            </div>}
          </article>
        </>}
    </section>
  );
}
