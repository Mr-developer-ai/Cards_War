import "./Header.scss"
import React from 'react'

function Header() {
    
  return (
    <header className="header">
        <div className='header_logo'>CARDS-WAR</div>

        <nav className='header_nav'>
            <a href="">Главная</a>
            <a href="">Карты</a>
            <a href="">Правила</a>
            <a href="">О игре</a>
            <a href="">Контакты</a>
        </nav>

        <button className='header_btn'>Начать игру</button>
    </header>
    
  )
}

export default Header;