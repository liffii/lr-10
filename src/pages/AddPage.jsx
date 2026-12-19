import { useNavigate } from 'react-router-dom';
import { useFinanceContext } from '../context/FinanceContext';
import TransactionForm from '../components/TransactionForm/TransactionForm';
import styles from './DetailsPage.module.css';

export default function AddPage() {
  const { addTransaction } = useFinanceContext();
  const navigate = useNavigate();

  function save(data) {
    const id = addTransaction(data);
    navigate('/transaction/' + id, { state: { from: '/' } });
  }

  return (
    <section className={styles.page}>
      <h1>Новая операция</h1>
      <TransactionForm onSave={save} onCancel={() => navigate('/')} />
    </section>
  );
}
