const originalPhotos = {
  1: ['https://images.unsplash.com/photo-1546094096-0df4bcaaa337?', '/market/tomatoes.jpg'],
  7: ['https://images.unsplash.com/photo-1563565375-f3fdfdbefa83?', '/market/peppers.jpg']
}

const numberFormatter = new Intl.NumberFormat('en-NG', {
  style: 'currency',
  currency: 'NGN',
  minimumFractionDigits: 0,
  maximumFractionDigits: 2
})

export function formatNaira(amount) {
  return numberFormatter.format(amount)
}

export function productPhoto(product) {
  const original = originalPhotos[product.id]
  return original && product.image?.startsWith(original[0]) ? original[1] : product.image
}
