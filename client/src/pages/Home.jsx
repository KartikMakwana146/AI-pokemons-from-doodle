import { Link } from 'react-router-dom'

export default function Home () {
  const galleryItems = [
    {
      name: 'Umbrion',
      type: 'Dark/Electric',
      likes: 33,
      image: 'https://images.unsplash.com/photo-1675196319765-67f042cf40d2?auto=format&fit=crop&w=900&q=80',
      description:
        'A brooding, powerfully built humanoid with sleek dark plating and crackling red eyes.',
      powers: [
        'Shadow Bolt - A fast dark-energy projectile.',
        'Volt Fist - Electrified close combat strikes.',
        'Rage Surge - Temporary power-up burst.',
      ],
    },
    {
      name: 'Thrasher',
      type: 'Water/Fighting',
      likes: 129,
      image: 'https://images.unsplash.com/photo-1518020382113-a7e8fc38eac9?auto=format&fit=crop&w=900&q=80',
      description:
        'This muscular shark fighter dominates close-range battles with relentless pressure.',
      powers: [
        'Spike Slam - Heavy body impact attack.',
        'Jaws of Fury - Rapid burst bite combo.',
        'Crimson Gaze - Brief enemy stun effect.',
      ],
    },
    {
      name: 'Astrogeode',
      type: 'Rock/Fire',
      likes: 19,
      image: 'https://images.unsplash.com/photo-1614853316476-db77f2f3ef9a?auto=format&fit=crop&w=900&q=80',
      description:
        'A crystalline colossus with a blazing core and dense armor made for endurance.',
      powers: [
        'Stellar Barrage - Crystal shard burst.',
        'Geode Stomp - Arena-shaking slam attack.',
        'Radiant Shell - Short defensive boost.',
      ],
    },
  ];

  return (
    <div className='page-shell'>
      <header className='top-nav'>
        <div className='brand'>Doodle Almon</div>

        <div className='top-actions'>

          <Link to='/canvas' className='nav-link'>
            Generator
          </Link>
          <span className='nav-link active'>Gallery</span>
        </div>
      </header>

      <main className='gallery-wrap'>
        <section className='gallery-heading-row'>
          <h1 className='gallery-title'>Almon Gallery</h1>
          <div className='gallery-filters'>
            <label>
              Sort:
              <select>
                <option>Newest</option>
                <option>Popular</option>
              </select>
            </label>
            <label>
              Type:
              <select>
                <option>All Types</option>
                <option>Dark</option>
                <option>Water</option>
                <option>Rock</option>
              </select>
            </label>
          </div>
        </section>

        <section className='gallery-grid'>
          {galleryItems.map((item) => (
            <article className='gallery-card' key={item.name}>
              <img src={item.image} alt={item.name} className='gallery-card-image' />
              <div className='gallery-card-body'>
                <h2>{item.name}</h2>
                <span className='type-chip'>{item.type}</span>
                <p>{item.description}</p>

                <div className='powers'>
                  <h3>Powers:</h3>
                  {item.powers.map((power) => (
                    <p key={power}>{power}</p>
                  ))}
                </div>

                <button className='like-btn'>Like ({item.likes})</button>
              </div>
            </article>
          ))}
        </section>
      </main>
    </div>
  )
}
