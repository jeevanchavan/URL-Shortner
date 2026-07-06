import { createContext, useState } from 'react';

export const UrlContext = createContext(null);

export const UrlProvider = ({ children }) => {
    const [url, setUrl] = useState('');
    const [shortUrl, setShortUrl] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    const [copied, setCopied] = useState(false);

    return (
        <UrlContext.Provider
            value={{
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
            }}
        >
            {children}
        </UrlContext.Provider>
    );
};