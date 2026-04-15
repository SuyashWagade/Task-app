import { useState, useCallback, useEffect, useRef } from 'react';

/**
 * useApi(apiFn, deps)
 * Returns { data, loading, error, refetch }
 * apiFn is called on mount and whenever deps change.
 */
export function useApi(apiFn, deps = []) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const fnRef = useRef(apiFn);

    useEffect(() => {
        fnRef.current = apiFn;
    });

    const execute = useCallback(async () => {
        setLoading(true);
        setError(null);
        try {
            const result = await fnRef.current();
            setData(result);
            return result;
        } catch (err) {
            setError(err.message || 'Something went wrong');
            throw err;
        } finally {
            setLoading(false);
        }
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, deps);

    useEffect(() => {
        execute();
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [execute]);

    return { data, loading, error, refetch: execute };
}

export default useApi;
