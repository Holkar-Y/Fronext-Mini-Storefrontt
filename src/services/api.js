const BASE_URL = "https://api.fronextgroup.com/api/v1";

const apiRequest = async (endpoint) => {
  const response = await fetch(`${BASE_URL}${endpoint}`);

  if (!response.ok) {
    throw new Error(`API Error: ${response.status}`);
  }

  const result = await response.json();
  if (!result.success) {
    throw new Error(result.message || "Something went wrong");
  }

  return result.data;
};

export const getProducts = async (page = 1, limit = 10) => {
  return apiRequest(`/products?page=${page}&limit=${limit}`);
};

export const searchProducts = async (
  query,
  page = 1,
  limit = 10
) => {
  return apiRequest(
    `/products/search?q=${encodeURIComponent(query)}&page=${page}&limit=${limit}`
  );
};


export const getProductBySlug = async (slug) => {
  return apiRequest(`/products/slug/${encodeURIComponent(slug)}`);
};
