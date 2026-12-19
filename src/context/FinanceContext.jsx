import { createContext, useContext, useEffect, useState } from 'react';
import { initialTransactions } from '../api/seed';

const FinanceContext = createContext(null);
const STORAGE_KEY = 'lr10-finance-transactions';

function loadFromStorage() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    if (saved !== null) {
      const parsed = JSON.parse(saved);
      const valid = Array.isArray(parsed) && parsed.every(item =>
        item && typeof item.id === 'string' &&
        typeof item.title === 'string' && typeof item.note === 'string' &&
        ['income', 'expense'].includes(item.type) &&
        ['completed', 'planned'].includes(item.status) &&
        Number.isFinite(item.amount) && item.amount > 0 &&
        typeof item.category === 'string' && typeof item.date === 'string'
      );
      if (valid) return parsed;
    }
  } catch {
    // Если данные повреждены, загружаем исходный набор.
  }
  return initialTransactions;
}

export function FinanceProvider({ children }) {
  const [transactions, setTransactions] = useState(() => loadFromStorage());

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(transactions));
    } catch (error) {
      console.warn('Не удалось сохранить операции:', error);
    }
  }, [transactions]);

  function addTransaction(data) {
    const id = crypto.randomUUID();
    setTransactions(previous => [...previous, { ...data, id }]);
    return id;
  }

  function updateTransaction(id, data) {
    setTransactions(previous => previous.map(item =>
      item.id === id ? { ...item, ...data, id } : item
    ));
  }

  function deleteTransaction(id) {
    setTransactions(previous => previous.filter(item => item.id !== id));
  }

  function clearTransactions() {
    setTransactions([]);
  }

  return (
    <FinanceContext.Provider value={{
      transactions, addTransaction, updateTransaction, deleteTransaction, clearTransactions
    }}>
      {children}
    </FinanceContext.Provider>
  );
}

export function useFinanceContext() {
  const context = useContext(FinanceContext);
  if (!context) throw new Error('FinanceProvider не найден');
  return context;
}
