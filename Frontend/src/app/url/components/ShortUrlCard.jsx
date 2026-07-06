const ShortUrlCard = ({ shortUrl, onCopy, copied }) => {
  if (!shortUrl) {
    return null;
  }

  return (
    <div className="rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <p className="mb-2 text-sm font-medium text-slate-700">Short URL</p>
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <a
          href={shortUrl}
          target="_blank"
          rel="noreferrer"
          className="break-all text-sm text-slate-900 underline decoration-slate-400 underline-offset-4"
        >
          {shortUrl}
        </a>
        <button
          type="button"
          onClick={onCopy}
          className="rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:text-slate-900"
        >
          {copied ? 'Copied' : 'Copy'}
        </button>
      </div>
    </div>
  );
};

export default ShortUrlCard;
