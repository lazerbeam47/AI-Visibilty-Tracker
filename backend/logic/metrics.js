export function calculateMetrics(results, brands) {
  const visibility = {};
  const totalMentions = {};

  brands.forEach((brand) => {
    visibility[brand] = 0;
    totalMentions[brand] = 0;
  });

  results.forEach((result) => {
    const mentions = result?.mentions || [];
    const brandsMentionedInPrompt = new Set();

    mentions.forEach((mention) => {
      if (!mention.mentioned) return;

      const brand = mention.brand;
      if (!brands.includes(brand)) return;

      brandsMentionedInPrompt.add(brand);
      totalMentions[brand] += 1;
    });

    brandsMentionedInPrompt.forEach((brand) => {
      visibility[brand] += 1;
    });
  });

  const totalPromptCount = results.length || 1;
  const mentionSum = Object.values(totalMentions).reduce((a, b) => a + b, 0);

  return brands.map((brand) => ({
    brand,
    aiVisibility: (visibility[brand] / totalPromptCount) * 100,
    mentionShare: mentionSum
      ? (totalMentions[brand] / mentionSum) * 100
      : 0
  }));
}
