const API_URL = 'https://fakestoreapi.com/products'

async function request(url) {
  const res = await fetch(url)
  if (!res.ok) throw new Error('Error al obtener los datos de la tienda')
  return res.json()
}

export function getProducts() {
  return request(API_URL)
}

export function getCategories() {
  return request(`${API_URL}/categories`)
}

export function getProductsByCategory(category) {
  return request(`${API_URL}/category/${encodeURIComponent(category)}`)
}
