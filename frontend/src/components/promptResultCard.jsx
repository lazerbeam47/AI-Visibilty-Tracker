function extractDisplayPrompt(prompt = "") {
  const categoryMatch = prompt.match(/Category:\s*(.*)/i);
  const questionMatch = prompt.match(/Question:\s*([\s\S]*)/i);

  return {
    category: categoryMatch?.[1]?.trim() || "",
    question: questionMatch?.[1]?.trim() || "",
  };
}

export function PromptResultCard({ promptId, prompt, answer, mentions }) {
  const mentionedBrands = mentions?.filter((m) => m.mentioned) || [];
  const notMentionedBrands = mentions?.filter((m) => !m.mentioned) || [];

  const { category, question } = extractDisplayPrompt(prompt);

  return (
    <div className="section-card border-l-4 border-l-indigo-500 hover:shadow-lg transition-shadow">
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-lg font-semibold text-gray-900 capitalize">
          {promptId?.replace(/_/g, " ")}
        </h3>
        <span className="px-3 py-1 bg-indigo-100 text-indigo-700 text-xs font-semibold rounded-full">
          {mentionedBrands.length} mentioned
        </span>
      </div>

      {/* Prompt */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-600 mb-2">Prompt</p>
        <div className="bg-gray-50 p-3 rounded-lg border border-gray-200 space-y-1">
          {category && (
            <div className="text-gray-700">
              <span className="font-semibold">Category:</span>{" "}
              <span>{category}</span>
            </div>
          )}
          {question && (
            <div className="text-gray-700">
              <span className="font-semibold">Question:</span>{" "}
              <span>{question}</span>
            </div>
          )}
        </div>
      </div>

      {/* AI Response */}
      <div className="mb-4">
        <p className="text-sm font-medium text-gray-600 mb-2">AI Response</p>
        <div className="bg-white p-4 rounded-lg border border-gray-200 text-gray-800 whitespace-pre-wrap">
          {answer}
        </div>
      </div>

      {/* Mentions */}
      <div className="grid grid-cols-2 gap-4 mt-4">
        {/* Mentioned */}
        <div>
          <p className="text-sm font-medium text-green-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                clipRule="evenodd"
              />
            </svg>
            Mentioned ({mentionedBrands.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {mentionedBrands.length === 0 ? (
              <span className="text-sm text-gray-500">None</span>
            ) : (
              mentionedBrands.map((m) => (
                <span
                  key={m.brand}
                  className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded"
                >
                  {m.brand}
                </span>
              ))
            )}
          </div>
        </div>

        {/* Not Mentioned */}
        <div>
          <p className="text-sm font-medium text-red-700 mb-2 flex items-center gap-2">
            <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
              <path
                fillRule="evenodd"
                d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
                clipRule="evenodd"
              />
            </svg>
            Not Mentioned ({notMentionedBrands.length})
          </p>
          <div className="flex flex-wrap gap-2">
            {notMentionedBrands.length === 0 ? (
              <span className="text-sm text-gray-500">All mentioned</span>
            ) : (
              notMentionedBrands.map((m) => (
                <span
                  key={m.brand}
                  className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded"
                >
                  {m.brand}
                </span>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

// export function PromptResultCard({
//   promptId,
//   prompt,
//   answer,
//   mentions,
//   userBrand
// }) {
//   const mentionedBrands = mentions?.filter(m => m.mentioned) || [];
//   const notMentionedBrands = mentions?.filter(m => !m.mentioned) || [];

//   // ✅ CORRECT per-prompt user brand check
//   const userMention = mentions?.find(m => m.brand === userBrand);
//   const isUserMentioned = userMention?.mentioned === true;

//   return (
//     <div className="section-card border-l-4 border-l-indigo-500 hover:shadow-lg transition-shadow">
//       {/* Header */}
//       <div className="flex items-center justify-between mb-4">
//         <h3 className="text-lg font-semibold text-gray-900 capitalize">
//           {promptId?.replace(/_/g, " ")}
//         </h3>

//         {/* ✅ FIXED: user-brand-aware badge */}
//         <span
//           className={`px-3 py-1 text-xs font-semibold rounded-full ${
//             isUserMentioned
//               ? "bg-green-100 text-green-700"
//               : "bg-red-100 text-red-700"
//           }`}
//         >
//           {isUserMentioned ? "Your brand mentioned" : "Your brand NOT mentioned"}
//         </span>
//       </div>

//       {/* Prompt */}
//       <div className="mb-4">
//         <p className="text-sm font-medium text-gray-600 mb-2">Prompt:</p>
//         <p className="text-gray-700 italic bg-gray-50 p-3 rounded-lg border border-gray-200">
//           {prompt}
//         </p>
//       </div>

//       {/* Answer */}
//       <div className="mb-4">
//         <p className="text-sm font-medium text-gray-600 mb-2">AI Response:</p>
//         <div className="bg-white p-4 rounded-lg border border-gray-200 text-gray-800 whitespace-pre-wrap">
//           {answer}
//         </div>
//       </div>

//       {/* Mentions */}
//       <div className="grid grid-cols-2 gap-4 mt-4">
//         {/* Mentioned */}
//         <div>
//           <p className="text-sm font-medium text-green-700 mb-2 flex items-center gap-2">
//             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//               <path
//                 fillRule="evenodd"
//                 d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             Mentioned ({mentionedBrands.length})
//           </p>

//           <div className="flex flex-wrap gap-2">
//             {mentionedBrands.length === 0 ? (
//               <span className="text-sm text-gray-500">None</span>
//             ) : (
//               mentionedBrands.map(m => (
//                 <span
//                   key={m.brand}
//                   className="px-2 py-1 bg-green-100 text-green-800 text-xs font-medium rounded"
//                 >
//                   {m.brand}
//                 </span>
//               ))
//             )}
//           </div>
//         </div>

//         {/* Not Mentioned */}
//         <div>
//           <p className="text-sm font-medium text-red-700 mb-2 flex items-center gap-2">
//             <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
//               <path
//                 fillRule="evenodd"
//                 d="M10 18a8 8 0 100-16 8 8 0 000 16zM8.707 7.293a1 1 0 00-1.414 1.414L8.586 10l-1.293 1.293a1 1 0 101.414 1.414L10 11.414l1.293 1.293a1 1 0 001.414-1.414L11.414 10l1.293-1.293a1 1 0 00-1.414-1.414L10 8.586 8.707 7.293z"
//                 clipRule="evenodd"
//               />
//             </svg>
//             Not Mentioned ({notMentionedBrands.length})
//           </p>

//           <div className="flex flex-wrap gap-2">
//             {notMentionedBrands.length === 0 ? (
//               <span className="text-sm text-gray-500">All mentioned</span>
//             ) : (
//               notMentionedBrands.map(m => (
//                 <span
//                   key={m.brand}
//                   className="px-2 py-1 bg-red-100 text-red-800 text-xs font-medium rounded"
//                 >
//                   {m.brand}
//                 </span>
//               ))
//             )}
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
