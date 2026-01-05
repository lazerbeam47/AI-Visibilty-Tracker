
export function calculateTopCitedPages(results) {
  const map = {};

  results.forEach((r) => {
    (r.citations || []).forEach((c) => {
      const key = `${c.brand}|${c.url}`;

      if (!map[key]) {
        map[key] = {
          brand: c.brand,
          url: c.url,
          count: 0
        };
      }

      map[key].count += 1;
    });
  });

  return Object.values(map).sort((a, b) => b.count - a.count);
}
