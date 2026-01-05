export function BrandLeaderboard({ leaderboard }) {
  if (!leaderboard || leaderboard.length === 0) {
    return (
      <div className="section-card">
        <h2 className="section-title">Brand Leaderboard</h2>
        <p className="text-gray-500">No data available</p>
      </div>
    );
  }

  const sorted = [...leaderboard].sort((a, b) => b.aiVisibility - a.aiVisibility);

  return (
    <div className="section-card">
      <h2 className="section-title">Brand Leaderboard</h2>
      <div className="space-y-3">
        {sorted.map((b, index) => (
          <div
            key={b.brand}
            className="flex items-center justify-between p-4 bg-gradient-to-r from-gray-50 to-white rounded-lg border border-gray-200 hover:shadow-md transition-shadow"
          >
            <div className="flex items-center gap-4 flex-1">
              <div className="flex items-center justify-center w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 font-bold text-sm">
                {index + 1}
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{b.brand}</h3>
                <div className="flex items-center gap-4 mt-1">
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Visibility:</span>
                    <span className="font-medium text-indigo-600">
                      {b.aiVisibility.toFixed(1)}%
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs text-gray-500">Mention Share:</span>
                    <span className="font-medium text-gray-700">
                      {Number.isFinite(b.mentionShare)
                        ? b.mentionShare.toFixed(1) + "%"
                        : "—"}
                    </span>
                  </div>
                </div>
              </div>
            </div>
            <div className="w-32 ml-4">
              <div className="h-2 bg-gray-200 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-indigo-500 to-indigo-600 rounded-full transition-all duration-500"
                  style={{ width: `${Math.min(b.aiVisibility, 100)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
