import { useState } from "react";

export function ScanForm({ onSubmit, loading }) {
  const [category, setCategory] = useState("");
  const [trackedBrands, setTrackedBrands] = useState("");
  const [userBrand, setUserBrand] = useState("");
  const [mode, setMode] = useState("organic");

  function handleSubmit(e) {
    e.preventDefault();

    onSubmit({
      category,
      trackedBrands: trackedBrands
        .split(",")
        .map(b => b.trim())
        .filter(Boolean),
      userBrand: userBrand || undefined,
      mode
    });
  }

  return (
    <form onSubmit={handleSubmit} className="section-card space-y-4">
      <h2 className="section-title">Start a New Scan</h2>
      
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Category
        </label>
        <input
          type="text"
          placeholder="e.g. AI writing tools, project management software"
          value={category}
          onChange={e => setCategory(e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          disabled={loading}
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Tracked Brands <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          placeholder="Comma separated (e.g. Notion, Asana, Trello)"
          value={trackedBrands}
          onChange={e => setTrackedBrands(e.target.value)}
          required
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          disabled={loading}
        />
        <p className="mt-1 text-xs text-gray-500">
          Enter brand names separated by commas
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Your Brand (Optional)
        </label>
        <input
          type="text"
          placeholder="Your brand name"
          value={userBrand}
          onChange={e => setUserBrand(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all"
          disabled={loading}
        />
        <p className="mt-1 text-xs text-gray-500">
          Highlight your brand in the results
        </p>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mode
        </label>
        <select
          value={mode}
          onChange={e => setMode(e.target.value)}
          className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-indigo-500 outline-none transition-all bg-white"
          disabled={loading}
        >
          <option value="organic">Organic</option>
          <option value="paid">Paid</option>
        </select>
      </div>

      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-6 bg-indigo-600 text-white font-semibold rounded-lg hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-all shadow-md hover:shadow-lg"
      >
        {loading ? (
          <span className="flex items-center justify-center gap-2">
            <svg className="animate-spin h-5 w-5" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
            </svg>
            Running Scan...
          </span>
        ) : (
          "Run Scan"
        )}
      </button>
    </form>
  );
}
