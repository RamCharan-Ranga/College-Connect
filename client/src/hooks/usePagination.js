import { useState } from 'react';

const usePagination = (totalPages = 1) => {
  const [page, setPage] = useState(1);

  const nextPage = () => setPage((p) => Math.min(p + 1, totalPages));
  const prevPage = () => setPage((p) => Math.max(p - 1, 1));
  const goToPage = (p) => setPage(p);
  const reset = () => setPage(1);

  return { page, nextPage, prevPage, goToPage, reset };
};

export default usePagination;
