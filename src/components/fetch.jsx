import { useEffect, useState } from 'react';

export function useRecalls() {
  const [recalls, setRecalls] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetch('http://167.99.10.237:3000/recalls')
      .then((response) => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then((data) => {
        const sortedData = [...data].sort(
          (a, b) =>
            Number(b.report_date || 0) -
            Number(a.report_date || 0)
        );

        setRecalls(sortedData);
        setLoading(false);
      })
      .catch((err) => {
        console.error('Error fetching recalls:', err);
        setError(err.message);
        setLoading(false);
      });
  }, []);

  return { recalls, loading, error };
}