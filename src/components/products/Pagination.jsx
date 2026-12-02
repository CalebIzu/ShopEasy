import Button from '../ui/Button'
export default function Pagination ({ page, totalPages, onPageChange }) {
  if (totalPages <= 1) return null
  return (
    <nav className='pagination' aria-label='Pagination'>
      {' '}
      <Button
        variant='secondary'
        onClick={() => onPageChange(page - 1)}
        disabled={page === 1}
      >
        ← Previous
      </Button>{' '}
      <span>
        Page {page} of {totalPages}
      </span>{' '}
      <Button
        variant='secondary'
        onClick={() => onPageChange(page + 1)}
        disabled={page === totalPages}
      >
        Next →
      </Button>{' '}
    </nav>
  )
}
