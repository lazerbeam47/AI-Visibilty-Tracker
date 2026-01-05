import { PromptResultCard } from "./promptResultCard";

export function PromptResults({ results, brands }) {
  if (!results || results.length === 0) {
    return (
      <div className="section-card">
        <h2 className="section-title">Prompt Results</h2>
        <p className="text-gray-500">No results available</p>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="section-card bg-gradient-to-r from-indigo-50 to-purple-50 border-indigo-200">
        <h2 className="section-title">Detailed Prompt Results</h2>
        <p className="text-sm text-gray-600">
          View how each brand performed across different types of queries
        </p>
      </div>
      {results.map((r, idx) => (
        <PromptResultCard key={idx} {...r} brands={brands} />
      ))}
    </div>
  );
}
