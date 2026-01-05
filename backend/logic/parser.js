export function extractMentions(answer,brands=[]){
    const text=answer.toLowerCase();

    return brands.map((brand)=>({
        brand,
        mentioned: text.includes(brand.toLowerCase())
    }));
}


export function extractCitations(answer, trackedBrands) {
  const urlRegex = /(https?:\/\/[^\s)\]]+)/gi;
  const urls = [...new Set(answer.match(urlRegex) || [])];

  const citations = [];

  urls.forEach((url) => {
    trackedBrands.forEach((brand) => {
      if (url.toLowerCase().includes(brand.toLowerCase())) {
        citations.push({
          brand,
          url
        });
      }
    });
  });

  return citations;
}
