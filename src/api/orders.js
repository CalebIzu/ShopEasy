const KEY = 'orders'
function readAll () {
  try {
    return JSON.parse(localStorage.getItem(KEY)) ?? []
  } catch {
    return []
  }
}
export async function createOrder (order) {
  const newOrder = {
    ...order,
    id: `ORD-${Date.now()}`,
    createdAt: new Date().toISOString(),
    status: 'Processing'
  }
  localStorage.setItem(KEY, JSON.stringify([newOrder, ...readAll()]))
  return newOrder
}
export async function getOrdersForUser (username) {
  return readAll().filter(o => o.username === username)
}
export async function getOrder (id) {
  const order = readAll().find(o => o.id === id)
  if (!order) throw new Error("We couldn't find that order.")
  return order
}
