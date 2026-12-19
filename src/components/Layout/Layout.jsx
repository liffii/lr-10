import { NavLink, Outlet } from 'react-router-dom';
import styles from './Layout.module.css';

export default function Layout() {
  const active = ({ isActive }) => isActive ? styles.active : '';
  return (
    <div className={styles.layout}>
      <header className={styles.header}>
        <NavLink to="/" className={styles.brand}>Личные финансы</NavLink>
        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLink to="/" end className={active}>Операции</NavLink>
          <NavLink to="/analytics" className={active}>Аналитика</NavLink>
          <NavLink to="/add" className={active}>Добавить</NavLink>
        </nav>
      </header>
      <main className={styles.main}>
        <Outlet />
      </main>
      <footer className={styles.footer}>Учёт доходов и расходов</footer>
    </div>
  );
}
