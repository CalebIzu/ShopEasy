import { Link, useParams } from 'react-router'
import useApi from '../hooks/useApi'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getOrder } from '../api/orders'
import { formatPrice } from '../utils/format'
import Spinner from '../components/ui/Spinner'
import ErrorMessage from '../components/ui/ErrorMessage'
export default function OrderSuccess () {
  const { orderId } = useParams()
  const {
    data: order,
    loading,
    error
  } = useApi(() => getOrder(orderId), [orderId])
  useDocumentTitle('Order placed')
  if (loading) return <Spinner text='Loading your order...' />
  if (error) return <ErrorMessage message={error} />
  return (
    <section className='summary'>
      {' '}
      <h1>Thank you! Your order is placed.</h1>{' '}
      <p>
        Order number: <strong>{order.id}</strong>
      </p>{' '}
      <p>
        We'll deliver to {order.delivery.address}, {order.delivery.city}.
      </p>{' '}
      <p>
        Total: <strong>{formatPrice(order.total)}</strong>
      </p>{' '}
      <p>
        <Link to='/account'>View your orders</Link> ·{' '}
        <Link to='/products'>Keep shopping</Link>
      </p>{' '}
    </section>
  )
}
