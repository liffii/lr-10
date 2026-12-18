export const categories = {
  income: ['Зарплата', 'Подработка', 'Подарки', 'Другое'],
  expense: ['Продукты', 'Транспорт', 'Жильё', 'Развлечения', 'Здоровье', 'Другое'],
};

export const initialTransactions = [
  { id: '1', title: 'Зарплата', type: 'income', category: 'Зарплата', amount: 45000, date: '2026-12-10', status: 'completed', note: 'Основная работа' },
  { id: '2', title: 'Продукты на неделю', type: 'expense', category: 'Продукты', amount: 3250, date: '2026-12-12', status: 'completed', note: 'Магазин' },
  { id: '3', title: 'Оплата квартиры', type: 'expense', category: 'Жильё', amount: 15000, date: '2026-12-05', status: 'completed', note: 'Аренда' },
  { id: '4', title: 'Проездной', type: 'expense', category: 'Транспорт', amount: 1800, date: '2026-12-11', status: 'completed', note: '' },
  { id: '5', title: 'Подработка', type: 'income', category: 'Подработка', amount: 6000, date: '2026-12-15', status: 'completed', note: '' },
  { id: '6', title: 'Поход в кино', type: 'expense', category: 'Развлечения', amount: 850, date: '2026-12-18', status: 'planned', note: '' },
  { id: '7', title: 'Аптека', type: 'expense', category: 'Здоровье', amount: 920, date: '2026-12-14', status: 'completed', note: '' },
];
