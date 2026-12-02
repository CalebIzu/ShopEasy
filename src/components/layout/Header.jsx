import { Link, NavLink } from 'react-router'
import { useCart } from '../../context/CartContext'
import { useAuth } from '../../context/AuthContext'
export default function Header () {
  const { itemCount } = useCart()
  const { user } = useAuth()
  return (
    <header className='header'>
      {' '}
      <Link to='/' className='logo'>
        ShopEasy
      </Link>{' '}
      <nav aria-label='Main'>
        {' '}
        <NavLink to='/' end>
          Home
        </NavLink>{' '}
        <NavLink to='/products'>Products</NavLink>{' '}
        <NavLink to='/cart'>
          {' '}
          Cart{' '}
          <span className='badge' aria-hidden='true'>
            {itemCount}
          </span>{' '}
          <span className='sr-only' aria-live='polite'>
            , {itemCount} items
          </span>{' '}
        </NavLink>{' '}
        {user ? (
          <NavLink to='/account'>Hi, {user.firstName}</NavLink>
        ) : (
          <NavLink to='/login'>Log in</NavLink>
        )}{' '}
      </nav>{' '}
    </header>
  )
}
