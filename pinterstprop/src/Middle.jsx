
import React from 'react'
// import './Middle.css'

const ITM = [
  { id: 1, IMG: 'https://picsum.photos/400/550?random=11', NAME: 'Nature Inspiration' },
  { id: 2, IMG: 'https://picsum.photos/400/350?random=12', NAME: 'Beautiful Places' },
  { id: 3, IMG: 'https://picsum.photos/400/600?random=13', NAME: 'Photography' },
  { id: 4, IMG: 'https://picsum.photos/400/450?random=14', NAME: 'Travel Ideas' },
  { id: 5, IMG: 'https://picsum.photos/400/500?random=15', NAME: 'Creative Art' },
  { id: 6, IMG: 'https://picsum.photos/400/350?random=16', NAME: 'Architecture' },
  { id: 7, IMG: 'https://picsum.photos/400/550?random=17', NAME: 'Fashion Ideas' },
  { id: 8, IMG: 'https://picsum.photos/400/400?random=18', NAME: 'Design Inspiration' },
  { id: 9, IMG: 'https://picsum.photos/400/600?random=19', NAME: 'Photography Ideas' },
  { id: 10, IMG: 'https://picsum.photos/400/450?random=20', NAME: 'Dream Places' }
]

const Middle = () => {
  return (
    <main className="middle">

      <div className="feed-heading">
        <h2>Explore ideas</h2>
        <p>Find inspiration for your next project</p>
      </div>

      <div className="container">
        {ITM.map((item) => (
          <div className="card" key={item.id}>

            <div className="image-wrapper">
              <img src={item.IMG} alt={item.NAME} />

              <button className="save-btn">
                Save
              </button>
            </div>

            <h3>{item.NAME}</h3>

          </div>
        ))}
      </div>

    </main>
  )
}

export default Middle
