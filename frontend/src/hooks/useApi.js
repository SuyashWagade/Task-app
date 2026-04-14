import { useState, useCallback } from 'react';

export function useApi(apiFn, { immediate = false } = {}) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(immediate);
    const [error, setError] = useState(null);

    const execute = useCallback(async (...args) => {
        try {
            setLoading(true);
            setError(null);
            const result = await apiFn(...args);
            setData(result);
            return result;
        } catch (err) {
            setError(err.response?.data?.error || err.message || 'Something went wrong');
            throw err;
        } finally {
            setLoading(false);
        }
    }, [apiFn]);

    return { data, loading, error, execute };
}
