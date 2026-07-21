import { useState } from 'react'
import './SelectorCard.css'

function SelectorCard() {
  const [isFlipped, setIsFlipped] = useState(false)

  function toggleFlip() {
    setIsFlipped((prev) => !prev)
  }

  return (
    <div className={`flip-card border${isFlipped ? ' is-flipped' : ''}`} id="card">
      <div className="flip-card-inner border">
        <div className="flip-card-front border">
          <div className="card-layout">
            <button className="btn-rotate" id="rotate-front" onClick={toggleFlip}>
              ↻
            </button>
            <div className="posterbild-front">
              <div style={{ height: '100px', width: '100px', background: '#fffff', borderRadius: '8px' }} />
            </div>
            <button className="btn-yes">✓</button>
            <button className="btn-no">✗</button>
          </div>
        </div>

        <div className="flip-card-back border">
          <div className="card-layout">
            <button className="btn-rotate" id="rotate-back" onClick={toggleFlip}>
              ↺
            </button>
            <div className="posterbild-front">
              <div style={{ height: '50px', width: '50px', background: '#ddd', borderRadius: '8px' }} />
            </div>
            <button className="btn-yes">✓</button>
            <button className="btn-no">✗</button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default SelectorCard
