// Имитация ответа сервера. Каждый запрос можно отменить через AbortSignal.
function request(getResult, signal, delay = 450) {
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Запрос отменён', 'AbortError'));
      return;
    }

    const cancel = () => {
      clearTimeout(timer);
      reject(new DOMException('Запрос отменён', 'AbortError'));
    };

    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', cancel);
      try {
        resolve(getResult());
      } catch (error) {
        reject(error);
      }
    }, delay);

    signal?.addEventListener('abort', cancel, { once: true });
  });
}

export function searchTransactions(transactions, query, signal) {
  const text = query.trim().toLowerCase();
  return request(() => transactions.filter(item =>
    item.title.toLowerCase().includes(text) ||
    item.note.toLowerCase().includes(text)
  ), signal);
}

export function getTransaction(transactions, id, signal) {
  return request(() => transactions.find(item => item.id === id) ?? null, signal);
}
