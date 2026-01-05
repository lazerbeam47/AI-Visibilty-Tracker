import { ScanForm } from "../components/scanForm.jsx";
import { ScanStatus } from "../components/scanStatus.jsx";
import { MetricsOverview } from "../components/metricsOverview.jsx";
import { BrandLeaderboard } from "../components/brandLeaderboard.jsx";
import { PromptResults } from "../components/promptResults.jsx";
import { useScan } from "../hooks/useScan.jsx";
import { TopCitedPages } from "../components/topCitedPages.jsx";

function MentionsList({ results = [], userBrand }) {
  if (!userBrand) return null;

  const mentioned = [];
  const notMentioned = [];
  for (const r of results || []) {
    const arr = r.mentions || [];
    const isMentioned =
  Array.isArray(arr) &&
  arr.some(
    (m) =>
      (m.brand || "").toLowerCase() === (userBrand || "").toLowerCase() &&
      m.mentioned === true
  );

    (isMentioned ? mentioned : notMentioned).push({
      prompt: r.prompt,
      answer: r.answer,
      promptId: r.promptId,
    });
  }
  
  return (
    <div className="section-card">
      <h2 className="section-title">Your Brand: {userBrand}</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-green-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
            </svg>
            <h3 className="text-lg font-semibold text-green-700">Mentioned ({mentioned.length})</h3>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {mentioned.length === 0 ? (
              <p className="text-gray-500 text-sm">No mentions yet.</p>
            ) : (
              mentioned.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-green-50 border border-green-200 rounded-lg"
                >
                  <div className="text-xs font-semibold text-green-700 uppercase mb-1">
                    {item.promptId?.replace(/_/g, " ")}
                  </div>
                  <div className="text-xs text-gray-600 mb-2 italic line-clamp-2">
                    {item.prompt}
                  </div>
                  <div className="text-sm text-gray-800 line-clamp-3">
                    {item.answer}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
        <div>
          <div className="flex items-center gap-2 mb-4">
            <svg className="w-5 h-5 text-red-600" fill="currentColor" viewBox="0 0 20 20">
              <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z" clipRule="evenodd" />
            </svg>
            <h3 className="text-lg font-semibold text-red-700">Not Mentioned ({notMentioned.length})</h3>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {notMentioned.length === 0 ? (
              <p className="text-gray-500 text-sm">
                Your brand appears in all prompts! 🎉
              </p>
            ) : (
              notMentioned.map((item, idx) => (
                <div
                  key={idx}
                  className="p-3 bg-red-50 border border-red-200 rounded-lg"
                >
                  <div className="text-xs font-semibold text-red-700 uppercase mb-1">
                    {item.promptId?.replace(/_/g, " ")}
                  </div>
                  <div className="text-xs text-gray-600 mb-2 italic line-clamp-2">
                    {item.prompt}
                  </div>
                  <div className="text-sm text-gray-800 line-clamp-3">
                    {item.answer}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export function ScanPage() {
  const { loading, error, data, startScan } = useScan();

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="container py-8">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            AI Visibility Tracker
          </h1>
          <p className="text-gray-600">
            Measure how often your brand appears in AI-generated responses
          </p>
        </div>

        {/* Form and Status */}
        <div className="space-y-6 mb-8">
          <ScanForm onSubmit={startScan} loading={loading} />
          <ScanStatus loading={loading} error={error} />
        </div>

        {/* Results */}
        {data && (
          <div className="space-y-8">
            {/* Metrics Overview */}
            <MetricsOverview data={data} />

            {/* Leaderboard and Mentions */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <BrandLeaderboard leaderboard={data.leaderboard} />
              <MentionsList
                results={data.results}
                userBrand={data.userBrand}
              />
            </div>

            {/* Top Cited Pages */}
            <TopCitedPages topCitedPages={data.topCitedPages} />

            {/* Detailed Prompt Results */}
            <PromptResults results={data.results} brands={data.trackedBrands} />
          </div>
        )}
      </div>
    </div>
  );
}
