export const fetchArticles = async () => {
  try {
    const response = await fetch('/data.json');
    if (!response.ok) {
      throw new Error('Failed to fetch data');
    }
    const data = await response.json();
    return data.articles;
  } catch (error) {
    console.error('Error fetching articles:', error);
    return [];
  }
};

export const fetchArticleBySlug = async (slug) => {
  const articles = await fetchArticles();
  return articles.find((article) => article.slug === slug);
};

export const fetchArticlesByTag = async (tag) => {
  const articles = await fetchArticles();
  return articles.filter((article) => 
    article.tags.some(t => t.toLowerCase() === tag.toLowerCase())
  );
};
