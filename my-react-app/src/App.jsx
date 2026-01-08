import { useEffect, useState } from 'react'
import './App.css'
import Search from './components/search'
import Spinner from './components/Spinner.jsx'
import MovieCard from './components/MovieCard.jsx'
import { useDebounce } from 'react-use'

const API_BASE_URL = 'https://api.themoviedb.org/3';
const API_KEY = import.meta.env.VITE_TMBD_API_KEY;

const options = {
  method: 'GET',
  headers: {
    accept: 'application/json',
  Authorization: `Bearer ${API_KEY}`
  }
};



const App = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [errorMessage, setErrorMessage] = useState('');
  const [movieList, setMovieList] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [debouncedSearchTerm, setDebouncedSearchTerm] = useState('')

  useDebounce(() => setDebouncedSearchTerm(searchTerm), 500, [searchTerm])

  const fetchMovies = async (query = '') => {
  setIsLoading(true);
  setErrorMessage('');
  try {
    const endPoint = query ?
    `${API_BASE_URL}/search/movie?query=${encodeURIComponent(query)}`
    :`${API_BASE_URL}/discover/movie?sort_by=popularity.dec`;

    const response = await fetch(endPoint, options);
    if(!response.ok){
      throw new Error(`failed to fetch movie`);
    }

    const data = await response.json();
    if(data.response == false){
      setErrorMessage(data.error || `Failed to fetch movie`);
      setMovieList([]);
      return;
    }
    setMovieList(data.results || []);
  } catch (error) {
    console.log(`Error Fetching Movie : ${error}`);
    setErrorMessage(`Error fetching Movie, Please try Again`);
  } finally{
    setIsLoading(false);
  }
}

  useEffect(() => {
    fetchMovies(debouncedSearchTerm);
  }, [debouncedSearchTerm]);

  return (
    <main>
      <div className='parterns'/>
      <div className='wraper'>
        <header>
            <img src='/hero-img.png' alt='Banner'></img>
          <h1>Find <span className='text-gradient'>Movies</span> You'll Enjoy Without Hassle</h1>
          <Search searchTerm={searchTerm} setSearchTerm={setSearchTerm}/>
        </header>
        <section className='all-movies'>
          <h2 className="mt-10" >All Movies</h2>
          {isLoading ? (<Spinner />  ) :
          errorMessage ? (<p className='text-red-500'>{errorMessage}</p>) :
          (<ul>
            {movieList.map((movie) => (
              <MovieCard key={movie.id} movie={movie}/>
            ))}
          </ul>)}
        </section>
      </div>
    </main>
  )
}

export default App
