import { Link } from 'react-router-dom'

export default function Home () {

  return (
    <div>
        <h1>AI pokemon generator</h1>

        <Link to='/canvas'>
            <button>Canvas</button>
        </Link>
    </div>
  )
}
