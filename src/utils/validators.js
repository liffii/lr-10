import { categories } from '../api/seed.js';

export const NOTE_LIMIT = 180;

export function validateRange(min, max) {
  if ((min !== '' && (!Number.isFinite(Number(min)) || Number(min) < 0)) ||
      (max !== '' && (!Number.isFinite(Number(max)) || Number(max) < 0))) {
    return 'Введите неотрицательные суммы.';
  }
  if (min !== '' && max !== '' && Number(min) > Number(max)) {
    return 'Минимальная сумма не может превышать максимальную.';
  }
  return '';
}

export function validateTransaction(values) {
  const errors = {};
  if (!values.title.trim()) errors.title = 'Введите название операции.';
  else if (values.title.length > 80) errors.title = 'Не более 80 символов.';

  if (!['income', 'expense'].includes(values.type)) errors.type = 'Выберите тип.';
  if (!categories[values.type]?.includes(values.category)) errors.category = 'Выберите категорию.';
  if (values.amount === '' || !Number.isFinite(Number(values.amount)) || Number(values.amount) <= 0) {
    errors.amount = 'Сумма должна быть больше нуля.';
  }

  const date = new Date(values.date);
  if (!values.date || Number.isNaN(date.getTime()) || date.toISOString().slice(0, 10) !== values.date) {
    errors.date = 'Укажите корректную дату.';
  }

  if (!['completed', 'planned'].includes(values.status)) errors.status = 'Выберите статус.';
  if (values.note.length > NOTE_LIMIT) errors.note = 'Сократите заметку до 180 символов.';
  return errors;
}
