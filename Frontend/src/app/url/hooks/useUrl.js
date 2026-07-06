import { useContext } from 'react';
import { UrlContext } from '../url.context';

export const useUrl = () => {
    const context = useContext(UrlContext);

    if (!context) {
        throw new Error('useUrl must be used within a UrlProvider');
    }

    const {
        url,
        setUrl,
        shortUrl,
        setShortUrl,
        error,
        setError,
        loading,
        setLoading,
        copied,
        setCopied,
    } = context;

    return {
        url,
        setUrl,
        shortUrl,
        error,
        loading,
        copied,
        setShortUrl,
        setError,
        setLoading,
        setCopied,
    };
};