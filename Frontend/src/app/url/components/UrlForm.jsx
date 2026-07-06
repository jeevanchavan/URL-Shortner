const UrlForm = ({ value, onChange, onSubmit, loading, error }) => {
  return (
    <form onSubmit={onSubmit} className="space-y-3">
      <div>
        <label htmlFor="url" className="mb-2 block text-sm font-medium text-slate-700">
          Enter a long URL
        </label>
        <input
          id="url"
          name="url"
          type="url"
          inputMode="url"
          value={value}
          onChange={onChange}
          placeholder="https://example.com/very/long/link"
          className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-slate-500"
        />
      </div>

      {error ? <p className="text-sm text-red-600">{error}</p> : null}

      <button
        type="submit"
        disabled={loading}
        className="inline-flex items-center justify-center rounded-xl bg-slate-900 px-4 py-3 text-sm font-medium text-white transition disabled:cursor-not-allowed disabled:opacity-60"
      >
        {loading ? 'Shortening...' : 'Shorten URL'}
      </button>
    </form>
  );
};

export default UrlForm;
