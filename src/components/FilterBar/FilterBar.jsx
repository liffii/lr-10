import { useId } from 'react';
import { categories } from '../../api/seed';
import styles from './FilterBar.module.css';

export const emptyFilters = { type: 'all', category: 'all', status: 'all', min: '', max: '' };

export default function FilterBar({ query, setQuery, filters, setFilters, rangeError }) {
  const id = useId();
  const options = filters.type === 'all'
    ? [...new Set([...categories.income, ...categories.expense])]
    : categories[filters.type];

  function change(event) {
    const { name, value } = event.target;
    setFilters(previous => ({
      ...previous,
      [name]: value,
      ...(name === 'type' ? { category: 'all' } : {}),
    }));
  }

  return (
    <aside className={styles.panel} aria-labelledby={id + '-title'}>
      <h2 id={id + '-title'}>Фильтры</h2>
      <label htmlFor={id + '-search'}>Поиск</label>
      <input id={id + '-search'} type="search" value={query} onChange={event => setQuery(event.target.value)} placeholder="Название или заметка" />

      <label htmlFor={id + '-type'}>Тип операции</label>
      <select id={id + '-type'} name="type" value={filters.type} onChange={change}>
        <option value="all">Все типы</option>
        <option value="income">Доход</option>
        <option value="expense">Расход</option>
      </select>
      <label htmlFor={id + '-category'}>Категория</label>
      <select id={id + '-category'} name="category" value={filters.category} onChange={change}>
        <option value="all">Все категории</option>
        {options.map(category => <option key={category}>{category}</option>)}
      </select>
      <label htmlFor={id + '-status'}>Статус</label>
      <select id={id + '-status'} name="status" value={filters.status} onChange={change}>
        <option value="all">Все операции</option>
        <option value="completed">Проведена</option>
        <option value="planned">Запланирована</option>
      </select>
      <fieldset className={styles.range}>
        <legend>Сумма, ₽</legend>
        <label>От
          <input type="number" name="min" value={filters.min} onChange={change} min="0" step="any"
            aria-invalid={Boolean(rangeError)} aria-describedby={rangeError ? id + '-range-error' : undefined} />
        </label>
        <label>До
          <input type="number" name="max" value={filters.max} onChange={change} min="0" step="any"
            aria-invalid={Boolean(rangeError)} aria-describedby={rangeError ? id + '-range-error' : undefined} />
        </label>
      </fieldset>
      {rangeError && <p className={styles.error} role="alert" id={id + '-range-error'}>{rangeError}</p>}
      <button type="button" className={styles.reset} onClick={() => { setQuery(''); setFilters(emptyFilters); }}>Сбросить фильтры</button>
    </aside>
  );
}
