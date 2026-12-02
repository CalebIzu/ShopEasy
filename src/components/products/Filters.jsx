import Input from '../ui/Input'
import Button from '../ui/Button'
export default function Filters ({ filters, categories, onChange, onClear }) {
  return (
    <form
      className='filters'
      onSubmit={e => e.preventDefault()}
      arialabel='Filter products'
    >
      {' '}
      <Input
        label='Search'
        type='search'
        value={filters.q}
        onChange={e => onChange({ q: e.target.value }, { replace: true })}
      />{' '}
      <div className='field'>
        {' '}
        <label htmlFor='category'>Category</label>{' '}
        <select
          id='category'
          value={filters.category}
          onChange={e => onChange({ category: e.target.value })}
        >
          {' '}
          <option value=''>All categories</option>{' '}
          {categories.map(c => (
            <option key={c} value={c}>
              {c.replace(/-/g, ' ')}
            </option>
          ))}{' '}
        </select>{' '}
      </div>{' '}
      <Input
        label='Min price ($)'
        type='number'
        min='0'
        value={filters.minPrice}
        onChange={e =>
          onChange({ minPrice: e.target.value }, { replace: true })
        }
      />{' '}
      <Input
        label='Max price ($)'
        type='number'
        min='0'
        value={filters.maxPrice}
        onChange={e =>
          onChange({ maxPrice: e.target.value }, { replace: true })
        }
      />{' '}
      <div className='field'>
        {' '}
        <label htmlFor='sort'>Sort by</label>{' '}
        <select
          id='sort'
          value={filters.sort}
          onChange={e => onChange({ sort: e.target.value })}
        >
          {' '}
          <option value='default'>Recommended</option>{' '}
          <option value='price-asc'>Price: low to high</option>{' '}
          <option value='price-desc'>Price: high to low</option>{' '}
          <option value='rating'>Best rated</option>{' '}
        </select>{' '}
      </div>{' '}
      <Button variant='secondary' onClick={onClear}>
        Clear all
      </Button>{' '}
    </form>
  )
}
