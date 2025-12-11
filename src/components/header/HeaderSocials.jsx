import React from 'react'
import './header.css'
import { FaInstagram, FaYoutube, FaSpotify } from 'react-icons/fa';

const HeaderSocials = () => {
  return (
    <div className="header-socials">
      <a href="https://www.instagram.com" target="__blank"><FaInstagram /></a>
      <a href="https://www.youtube.com" target="__blank"><FaYoutube /></a>
      <a href="https://www.spotify.com" target="__blank"><FaSpotify /></a>
    </div>
  )
}

export default HeaderSocials