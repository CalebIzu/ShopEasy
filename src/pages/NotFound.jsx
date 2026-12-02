import { Link } from 'react-router'
import EmptyState from '../components/ui/EmptyState'
export default function NotFound () {
  return (
    <EmptyState title='Page not found'>
      {' '}
      <Link to='/'>Go back home</Link>{' '}
    </EmptyState>
  )
}
