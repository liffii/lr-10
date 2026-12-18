export function filterTransactions(items, filters) {
  return items.filter(item =>
    (filters.type === 'all' || item.type === filters.type) &&
    (filters.category === 'all' || item.category === filters.category) &&
    (filters.status === 'all' || item.status === filters.status) &&
    (filters.min === '' || item.amount >= Number(filters.min)) &&
    (filters.max === '' || item.amount <= Number(filters.max))
  ).sort((a, b) => b.date.localeCompare(a.date));
}

export function calculateTotals(items) {
  let income = 0;
  let expense = 0;
  for (const item of items) {
    if (item.status !== 'completed') continue;
    if (item.type === 'income') income += item.amount;
    else expense += item.amount;
  }
  return { income, expense, balance: income - expense };
}

export function calculateCategories(items, type) {
  const totals = new Map();
  let total = 0;
  for (const item of items) {
    if (item.type !== type || item.status !== 'completed') continue;
    const entry = totals.get(item.category) ?? { category: item.category, total: 0, count: 0 };
    entry.total += item.amount;
    entry.count += 1;
    totals.set(item.category, entry);
    total += item.amount;
  }
  return [...totals.values()].map(item => ({
    ...item, percent: total > 0 ? item.total / total * 100 : 0
  })).sort((a, b) => b.total - a.total);
}
