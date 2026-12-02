import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import useApi from '../hooks/useApi'
import useDocumentTitle from '../hooks/useDocumentTitle'
import { getCategories, getTopRated } from '../api/products'
import Button from '../components/ui/Button'
import Spinner from '../components/ui/Spinner'
import ErrorMessage from '../components/ui/ErrorMessage'
import ProductGrid from '../components/products/ProductGrid'
import NewsletterForm from '../components/products/NewsletterForm'
export default function Home () {
  const [q, setQ] = useState('')
  const navigate = useNavigate()
  const categories = useApi(signal => getCategories({ signal }), [])
  const topRated = useApi(signal => getTopRated({ signal }), [])
  useDocumentTitle('Home')
  function handleSearch (e) {
    e.preventDefault()
    if (q.trim()) navigate(`/products?q=${encodeURIComponent(q.trim())}`)
  }
  return (
    <>
      {' '}
      <section className='hero'>
        {' '}
        <h1>Everything you need, delivered.</h1>{' '}
        <p>Phones, fashion, beauty, groceries and more.</p>{' '}
        <form onSubmit={handleSearch} role='search'>
          {' '}
          <label htmlFor='home-search' className='sr-only'>
            Search products
          </label>{' '}
          <input
            id='home-search'
            type='search'
            value={q}
            onChange={e => setQ(e.target.value)}
            placeholder='What are you looking for?'
          />{' '}
          <Button type='submit' variant='secondary'>
            Search
          </Button>{' '}
        </form>{' '}
      </section>{' '}
      <h2>Shop by category</h2>{' '}
      {categories.loading && <Spinner text='Loading categories...' />}{' '}
      {categories.data && (
        <div className='chips'>
          {' '}
          {categories.data.slice(0, 12).map(c => (
            <Link
              key={c.slug}
              to={`/products?category=${c.slug}`}
              className='chip'
            >
              {c.name}
            </Link>
          ))}{' '}
        </div>
      )}{' '}
      <h2>Top rated</h2>{' '}
      {topRated.loading && <Spinner text='Loading products...' />}{' '}
      {topRated.error && (
        <ErrorMessage message={topRated.error} onRetry={topRated.refetch} />
      )}{' '}
      {topRated.data && <ProductGrid products={topRated.data.products} />}{' '}
      <h2>Stay in touch</h2> <NewsletterForm />{' '}
    </>
  )
}
