import UrlForm from '../components/UrlForm.jsx';
import ShortUrlCard from '../components/ShortUrlCard.jsx';
import { useUrl } from '../hooks/useUrl.js';
import { shortenUrl } from '../services/url.api.js';
import { isValidUrl } from '../utils/validators.js';

const Home = () => {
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
	} = useUrl();

	const handleShortenUrl = async (event) => {
		event.preventDefault();

		const trimmedUrl = url.trim();

		if (!isValidUrl(trimmedUrl)) {
			setError('Enter a valid URL starting with http:// or https://');
			setShortUrl('');
			setCopied(false);
			return;
		}

		setLoading(true);
		setError('');
		setCopied(false);

		try {
			const response = await shortenUrl({ url: trimmedUrl });
			setShortUrl(response?.shortUrl || '');
		} catch (requestError) {
			const message = requestError?.response?.data?.message || 'Failed to shorten the URL';
			setError(message);
			setShortUrl('');
		} finally {
			setLoading(false);
		}
	};

	const handleCopy = async () => {
		if (!shortUrl) {
			return;
		}

		try {
			await navigator.clipboard.writeText(shortUrl);
			setCopied(true);
		} catch {
			setError('Copy failed. Please copy the link manually.');
		}
	};

	return (
		<main className="min-h-screen bg-slate-50 px-4 py-10 text-slate-900 sm:px-6 lg:px-8">
			<div className="mx-auto flex w-full max-w-xl flex-col gap-6">
				<header className="space-y-3">
					<p className="text-sm font-medium uppercase tracking-[0.28em] text-slate-500">URL Shortener</p>
					<h1 className="text-3xl font-semibold tracking-tight sm:text-4xl">Shorten a link</h1>
					<p className="text-sm leading-6 text-slate-600">
						Paste a full URL, generate a short link, and use the copied result anywhere you need it.
					</p>
				</header>

				<section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
					<UrlForm
						value={url}
						onChange={(event) => setUrl(event.target.value)}
						onSubmit={handleShortenUrl}
						loading={loading}
						error={error}
					/>

					<div className="mt-5">
						<ShortUrlCard shortUrl={shortUrl} onCopy={handleCopy} copied={copied} />
					</div>
				</section>
			</div>
		</main>
	);
};

export default Home;

