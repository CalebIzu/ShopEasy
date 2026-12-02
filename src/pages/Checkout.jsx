import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { useAuth } from '../context/AuthContext'
import { useCart } from '../context/CartContext'
import { createOrder } from '../api/orders'
import { formatPrice } from '../utils/format'
import useDocumentTitle from '../hooks/useDocumentTitle'
import Input from '../components/ui/Input'
import Button from '../components/ui/Button'
import EmptyState from '../components/ui/EmptyState'
const PAYMENT_OPTIONS = [
  { value: 'delivery', label: 'Pay on delivery' },
  { value: 'transfer', label: 'Bank transfer' },
  { value: 'card', label: 'Card (demo only)' }
]
function validate (form) {
  const errors = {}
  if (!form.fullName.trim()) errors.fullName = 'Enter your full name.'
  if (!/^\S+@\S+\.\S+$/.test(form.email))
    errors.email = 'Enter a valid email address.'
  if (!/^\+?\d{10,14}$/.test(form.phone.replace(/\s/g, '')))
    errors.phone = 'Enter a phone number with 10 to 14 digits.'
  if (!form.address.trim()) errors.address = 'Enter your delivery address.'
  if (!form.city.trim()) errors.city = 'Enter your city.'
  return errors
}
export default function Checkout () {
  const { user } = useAuth()
  const { items, subtotal, shipping, total, clearCart } = useCart()
  const navigate = useNavigate()
  const [form, setForm] = useState({
    fullName: `${user.firstName} ${user.lastName}`,
    email: user.email ?? '',
    phone: '',
    address: '',
    city: '',
    payment: 'delivery'
  })
  const [errors, setErrors] = useState({})
  const [placing, setPlacing] = useState(false)
  useDocumentTitle('Checkout')
  if (items.length === 0) {
    return (
      <EmptyState title='Your cart is empty'>
        {' '}
        <Link to='/products'>Browse products</Link>{' '}
      </EmptyState>
    )
  }
  function handleChange (e) {
    setForm({ ...form, [e.target.name]: e.target.value })
  }
  async function handleSubmit (e) {
    e.preventDefault()
    const found = validate(form)
    setErrors(found)
    if (Object.keys(found).length > 0) return
    setPlacing(true)
    const { payment, ...delivery } = form
    const order = await createOrder({
      username: user.username,
      items,
      subtotal,
      shipping,
      total,
      delivery,
      payment
    })
    clearCart()
    navigate(`/order-success/${order.id}`, { replace: true })
  }
  return (
    <div className='checkout'>
      {' '}
      <form onSubmit={handleSubmit} noValidate>
        {' '}
        <h1>Checkout</h1> <h2>Delivery details</h2>{' '}
        <Input
          label='Full name'
          name='fullName'
          value={form.fullName}
          onChange={handleChange}
          error={errors.fullName}
          autoComplete='name'
        />{' '}
        <Input
          label='Email'
          name='email'
          type='email'
          value={form.email}
          onChange={handleChange}
          error={errors.email}
          autoComplete='email'
        />{' '}
        <Input
          label='Phone number'
          name='phone'
          type='tel'
          value={form.phone}
          onChange={handleChange}
          error={errors.phone}
          autoComplete='tel'
        />{' '}
        <Input
          label='Address'
          name='address'
          value={form.address}
          onChange={handleChange}
          error={errors.address}
          autoComplete='street-address'
        />{' '}
        <Input
          label='City'
          name='city'
          value={form.city}
          onChange={handleChange}
          error={errors.city}
          autoComplete='address-level2'
        />{' '}
        <fieldset className='field'>
          {' '}
          <legend>Payment method</legend>{' '}
          {PAYMENT_OPTIONS.map(opt => (
            <label key={opt.value}>
              {' '}
              <input
                type='radio'
                name='payment'
                value={opt.value}
                checked={form.payment === opt.value}
                onChange={handleChange}
              />{' '}
              {opt.label}{' '}
            </label>
          ))}{' '}
        </fieldset>{' '}
        {form.payment === 'card' && (
          <p className='muted'>
            Demo only: no card details are collected. A real shop would open its
            payment provider here.
          </p>
        )}{' '}
        <Button type='submit' disabled={placing}>
          {' '}
          {placing
            ? 'Placing order...'
            : `Place order (${formatPrice(total)})`}{' '}
        </Button>{' '}
      </form>{' '}
      <aside className='summary' aria-label='Order summary'>
        {' '}
        <h2>Order summary</h2>{' '}
        {items.map(item => (
          <div key={item.id} className='summary-row'>
            {' '}
            <span>
              {item.quantity} × {item.title}
            </span>{' '}
            <span>{formatPrice(item.price * item.quantity)}</span>{' '}
          </div>
        ))}{' '}
        <hr />{' '}
        <div className='summaryrow'>
          <span>Subtotal</span>
          <span>{formatPrice(subtotal)}</span>
        </div>{' '}
        <div className='summary-row'>
          <span>Shipping</span>
          <span>{shipping === 0 ? 'Free' : formatPrice(shipping)}</span>
        </div>{' '}
        <div className='summary-row price'>
          <span>Total</span>
          <span>{formatPrice(total)}</span>
        </div>{' '}
      </aside>{' '}
    </div>
  )
}
