import styles from './StatusView.module.css';

export default function StatusView({ status, message, retry }) {
  if (status === 'idle' || status === 'loading') {
    return <p className={styles.message} role="status">Загрузка...</p>;
  }
  if (status === 'error') {
    return (
      <div className={styles.message} role="alert">
        <p>Не удалось загрузить данные. {message}</p>
        <button type="button" onClick={retry}>Повторить</button>
      </div>
    );
  }
  return <p className={styles.message} role="status">{message ?? 'Ничего не найдено.'}</p>;
}
