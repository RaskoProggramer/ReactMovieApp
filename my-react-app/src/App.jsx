import { useEffect, useState } from 'react'
import './App.css'
import Search from './components/search'

const App = () => {
  const [searhTerm, setSearchTerm] = useState('');

  return (
    <main>
      <div className='parterns'/>
      <div className='wraper'>
        <header>
            <img src='/hero-img.png' alt='Banner'></img>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without Hassle</h1>
        </header>
        <Search searhTerm={searhTerm} setSearchTerm={setSearchTerm}/>
      </div>
    </main>
  )
}

export default App
