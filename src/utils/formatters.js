export const money = value => value.toLocaleString('ru-RU', {
  style: 'currency', currency: 'RUB', maximumFractionDigits: 2,
});

export const percent = value => value.toLocaleString('ru-RU', {
  maximumFractionDigits: 1,
}) + '%';

export const formatDate = value => new Date(value + 'T12:00:00').toLocaleDateString('ru-RU');
export const typeLabels = { income: 'Доход', expense: 'Расход' };
export const statusLabels = { completed: 'Проведена', planned: 'Запланирована' };
