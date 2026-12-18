import { useId, useState } from 'react';
import { categories } from '../../api/seed';
import { NOTE_LIMIT, validateTransaction } from '../../utils/validators';
import styles from './TransactionForm.module.css';

function emptyTransaction() {
  const now = new Date();
  const localDate = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return {
    title: '', type: 'expense', category: '', amount: '',
    date: localDate.toISOString().slice(0, 10), status: 'completed', note: '',
  };
}

export default function TransactionForm({ initial, onSave, onCancel }) {
  const id = useId();
  const [values, setValues] = useState(() => initial
    ? { ...initial, amount: String(initial.amount) } : emptyTransaction());
  const [touched, setTouched] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const errors = validateTransaction(values);

  function change(event) {
    const { name, value } = event.target;
    setValues(previous => ({
      ...previous,
      [name]: value,
      ...(name === 'type' ? { category: '' } : {}),
    }));
  }

  function showError(name) {
    return (touched[name] || submitted) && errors[name];
  }

  function props(name, required = true, extraId) {
    const describedBy = [extraId, showError(name) ? id + '-' + name + '-error' : null]
      .filter(Boolean).join(' ');
    return {
      id: id + '-' + name,
      name,
      value: values[name],
      required,
      onChange: change,
      onBlur: () => setTouched(previous => ({ ...previous, [name]: true })),
      'aria-invalid': Boolean(showError(name)),
      'aria-describedby': describedBy || undefined,
    };
  }

  function errorMessage(name) {
    return showError(name) && (
      <p className={styles.error} role="alert" id={id + '-' + name + '-error'}>{errors[name]}</p>
    );
  }

  function submit(event) {
    event.preventDefault();
    setSubmitted(true);
    if (Object.keys(errors).length > 0) return;
    onSave({
      title: values.title.trim(),
      type: values.type,
      category: values.category,
      amount: Number(values.amount),
      date: values.date,
      status: values.status,
      note: values.note.trim(),
    });
  }

  return (
    <form className={styles.form} noValidate onSubmit={submit}>
      <div className={styles.field}>
        <label htmlFor={id + '-title'}>Название</label>
        <input {...props('title')} placeholder="Например, продукты" />
        {errorMessage('title')}
      </div>
      <div className={styles.grid}>
        <div className={styles.field}>
          <label htmlFor={id + '-type'}>Тип операции</label>
          <select {...props('type')}>
            <option value="expense">Расход</option>
            <option value="income">Доход</option>
          </select>
          {errorMessage('type')}
        </div>
        <div className={styles.field}>
          <label htmlFor={id + '-category'}>Категория</label>
          <select {...props('category')}>
            <option value="">Выберите категорию</option>
            {categories[values.type].map(category => <option key={category}>{category}</option>)}
          </select>
          {errorMessage('category')}
        </div>
        <div className={styles.field}>
          <label htmlFor={id + '-amount'}>Сумма, ₽</label>
          <input {...props('amount')} type="number" min="0.01" step="any" placeholder="0.00" />
          {errorMessage('amount')}
        </div>
        <div className={styles.field}>
          <label htmlFor={id + '-date'}>Дата</label>
          <input {...props('date')} type="date" />
          {errorMessage('date')}
        </div>
      </div>
      <div className={styles.field}>
        <label htmlFor={id + '-status'}>Статус</label>
        <select {...props('status')}>
          <option value="completed">Проведена</option>
          <option value="planned">Запланирована</option>
        </select>
        {errorMessage('status')}
      </div>
      <div className={styles.field}>
        <label htmlFor={id + '-note'}>Заметка (необязательно)</label>
        <textarea {...props('note', false, id + '-counter')} rows="4" placeholder="Дополнительная информация" />
        <p id={id + '-counter'} className={values.note.length > NOTE_LIMIT ? styles.error : styles.counter}>
          {values.note.length} / {NOTE_LIMIT}
          {values.note.length > NOTE_LIMIT && ' — превышен лимит'}
        </p>
        {errorMessage('note')}
      </div>
      <div className={styles.actions}>
        <button className={styles.primary} type="submit">{initial ? 'Сохранить изменения' : 'Добавить операцию'}</button>
        <button className={styles.secondary} type="button" onClick={onCancel}>Отмена</button>
      </div>
    </form>
  );
}
