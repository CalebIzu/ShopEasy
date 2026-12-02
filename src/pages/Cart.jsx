import { Link } from 'react-router'
import { useCart } from '../context/CartContext'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
export default function Cart () {
  const { items, subtotal, setQuantity, removeItem, clearCart } = useCart()
  if (items.length === 0) {
    return (
      <EmptyState title='Your cart is empty'>
        {' '}
        <Link to='/products'>Start shopping</Link>{' '}
      </EmptyState>
    )
  }
  return (
    <section>
      {' '}
      <h1>Your cart</h1>{' '}
      {items.map(item => (
        <div key={item.id} className='cart-row'>
          {' '}
          <img src={item.thumbnail} alt='' />{' '}
          <div className='grow'>
            {' '}
            <p>{item.title}</p> <p className='muted'>${item.price} each</p>{' '}
          </div>{' '}
          <div className='qty'>
            {' '}
            <Button
              variant='secondary'
              onClick={() => setQuantity(item.id, item.quantity - 1)}
              disabled={item.quantity === 1}
              aria-label={`Decrease quantity of ${item.title}`}
            >
              −
            </Button>{' '}
            <span>{item.quantity}</span>{' '}
            <Button
              variant='secondary'
              onClick={() => setQuantity(item.id, item.quantity + 1)}
              aria-label={`Increase quantity of ${item.title}`}
            >
              +
            </Button>{' '}
          </div>{' '}
          <p className='price'>${(item.price * item.quantity).toFixed(2)}</p>{' '}
          <Button variant='danger' onClick={() => removeItem(item.id)}>
            Remove
          </Button>{' '}
        </div>
      ))}{' '}
      <p className='price'>Subtotal: ${subtotal.toFixed(2)}</p>{' '}
      <Button variant='secondary' onClick={clearCart}>
        Clear cart
      </Button>{' '}
    </section>
  )
}
