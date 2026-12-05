export default function farmerDestination(user) {
  if (!user) return '/signup?role=farmer'
  return user.role === 'farmer' ? '/dashboard' : '/faq#farmer-registration'
}
