import React from 'react'
import './playlist.css'
import { FaSpotify } from 'react-icons/fa';

const Playlist = () => {
  return (
    <div className='playlist-container'>
      <div className="playlist-text">
        <h2>Beats for <span className='pink'>gains</span></h2>
        <p>Get pumped up with our <br />
          workout playlist!</p>
      </div>
      <button className='play-btn'><FaSpotify style={{ fontSize: '1.5rem', marginRight: '10px' }} /> Play</button>
    </div>
  )
}

export default Playlist