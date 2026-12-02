import { lazy, Suspense } from 'react'
import { Routes, Route } from 'react-router'
import Layout from './components/layout/Layout'
import ProtectedRoute from './components/products/ProtectedRoute'
import Spinner from './components/ui/Spinner'
import Home from './pages/Home'
import Products from './pages/Products'
import NotFound from './pages/NotFound'
const ProductDetails = lazy(() => import('./pages/ProductDetails'))
const Cart = lazy(() => import('./pages/Cart'))
const Checkout = lazy(() => import('./pages/Checkout'))
const OrderSuccess = lazy(() => import('./pages/OrderSuccess'))
const Login = lazy(() => import('./pages/Login'))
const Register = lazy(() => import('./pages/Register'))
const Account = lazy(() => import('./pages/Account'))
export default function App () {
  return (
    <Suspense fallback={<Spinner text='Loading page...' />}>
      {' '}
      <Routes>
        {' '}
        <Route element={<Layout />}>
          {' '}
          <Route index element={<Home />} />{' '}
          <Route path='products' element={<Products />} />{' '}
          <Route path='products/:id' element={<ProductDetails />} />{' '}
          <Route path='cart' element={<Cart />} />{' '}
          <Route path='login' element={<Login />} />{' '}
          <Route path='register' element={<Register />} />{' '}
          {/* Login required */}{' '}
          <Route element={<ProtectedRoute />}>
            {' '}
            <Route path='checkout' element={<Checkout />} />{' '}
            <Route path='order-success/:orderId' element={<OrderSuccess />} />{' '}
            <Route path='account' element={<Account />} />{' '}
          </Route>{' '}
          <Route path='*' element={<NotFound />} />{' '}
        </Route>{' '}
      </Routes>{' '}
    </Suspense>
  )
}
