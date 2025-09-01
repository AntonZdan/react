import React from 'react'
import styles from './Header.module.css'
import { Link } from 'react-router-dom'

function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.leftContainer}>
        <img className={styles.logo} src="/assets/images/logo.png" alt="" />
        <p>My Movies</p>
      </div>
      <div className={styles.rightContainer}>
        <Link to='/'>Home</Link>
        <Link to='/movies'>Movies</Link>
        <Link to='/about'>About</Link>
      </div>
    </header>
  )
}

export default Header
