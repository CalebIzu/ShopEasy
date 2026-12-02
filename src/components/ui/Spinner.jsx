export default function Spinner ({ text = 'Loading...' }) {
  return (
    <div className='spinner-wrap' role='status'>
      {' '}
      <div className='spinner' aria-hidden='true' /> <span>{text}</span>{' '}
    </div>
  )
}
