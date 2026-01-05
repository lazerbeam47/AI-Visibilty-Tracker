export function TopCitedPages({ topCitedPages = [] }) {
  if (!Array.isArray(topCitedPages) || topCitedPages.length === 0) {
    return (
      <div className="section-card">
        <h2 className="section-title">Top Cited Pages</h2>
        <p className="text-gray-500">No cited pages found in the AI responses.</p>
      </div>
    );
  }

  return (
    <div className="section-card">
      <h2 className="section-title">Top Cited Pages</h2>
      <p className="text-sm text-gray-600 mb-4">
        Pages most frequently cited by the AI across all prompts
      </p>
      <div className="space-y-3">
        {topCitedPages.map((item, idx) => (
          <div
            key={idx}
            className="p-4 bg-gray-50 rounded-lg border border-gray-200 hover:bg-gray-100 transition-colors"
          >
            <div className="flex items-start justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-3 mb-2">
                  <span className="flex items-center justify-center w-6 h-6 rounded-full bg-indigo-100 text-indigo-600 text-xs font-bold">
                    {idx + 1}
                  </span>
                  {item.brand && (
                    <span className="px-2 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded">
                      {item.brand}
                    </span>
                  )}
                  {typeof item.count === "number" && (
                    <span className="px-2 py-1 bg-gray-200 text-gray-700 text-xs font-medium rounded">
                      {item.count} {item.count === 1 ? "citation" : "citations"}
                    </span>
                  )}
                </div>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-indigo-600 hover:text-indigo-800 hover:underline break-all block"
                  >
                    {item.url}
                  </a>
                )}
                {(item.title || item.page) && (
                  <p className="text-sm text-gray-700 mt-1 font-medium">
                    {item.title || item.page}
                  </p>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
