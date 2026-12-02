import { useState } from 'react'
import { Link, useParams } from 'react-router'
import useApi from '../hooks/useApi'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getProduct } from '../api/products'
import { useCart } from '../context/CartContext'
import { formatPrice } from '../utils/format'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import ErrorMessage from '../components/ui/ErrorMessage'
export default function ProductDetails () {
  const { id } = useParams()
  const {
    data: product,
    loading,
    error,
    refetch
  } = useApi(signal => getProduct(id, { signal }), [id])
  const [activeImage, setActiveImage] = useState(0)
  const [added, setAdded] = useState(false)
  const { addItem } = useCart()
  useDocumentTitle(product ? product.title : 'Product')
  if (loading) return <Spinner text='Loading product...' />
  if (error) return <ErrorMessage message={error} onRetry={refetch} />
  if (!product) return null
  const mainImage = product.images[activeImage] ?? product.images[0]
  function handleAdd () {
    addItem(product)
    setAdded(true)
  }
  return (
    <article>
      {' '}
      <Link to='/products'>← Back to products</Link>{' '}
      <div className='details'>
        {' '}
        <div>
          {' '}
          <img className='main-img' src={mainImage} alt={product.title} />{' '}
          <div className='thumbs'>
            {' '}
            {product.images.map((src, i) => (
              <button
                key={src}
                onClick={() => setActiveImage(i)}
                ariapressed={i === activeImage}
                aria-label={`Show image ${i + 1} of ${product.images.length}`}
              >
                {' '}
                <img src={src} alt='' />{' '}
              </button>
            ))}{' '}
          </div>{' '}
        </div>{' '}
        <div>
          {' '}
          <p className='muted'>
            {product.brand} · {product.category}
          </p>{' '}
          <h1>{product.title}</h1>{' '}
          <p className='price'>{formatPrice(product.price)}</p>{' '}
          <p>
            ★ {product.rating} ·{' '}
            {product.stock > 0 ? `${product.stock} in stock` : 'Out of stock'}
          </p>{' '}
          <p>{product.description}</p>{' '}
          <Button onClick={handleAdd} disabled={product.stock === 0}>
            Add to cart
          </Button>{' '}
          {added && (
            <p role='status'>
              Added to cart. <Link to='/cart'>View cart</Link>
            </p>
          )}{' '}
          <h2>Reviews</h2>{' '}
          <ul>
            {' '}
            {product.reviews.map((r, i) => (
              <li key={i}>
                <strong>{r.rating}/5</strong> {r.comment}{' '}
                <span className='muted'>— {r.reviewerName}</span>
              </li>
            ))}{' '}
          </ul>{' '}
        </div>{' '}
      </div>{' '}
    </article>
  )
}
