import { useState, useEffect } from 'react'
import { useNavigate } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import Navbar from '../components/Navbar'
import HeroBanner from '../components/HeroBanner'
import MovieCard from '../components/MovieCard'
import MovieModal from '../components/MovieModal'

const Home = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [movies, setMovies] = useState([])
  const [heroMovie, setHeroMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')
  const [selectedMovieId, setSelectedMovieId] = useState(null)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const navigate = useNavigate()
  const { isAuthenticated, loading: authLoading } = useAuth()

  useEffect(() => {
    if (!authLoading && !isAuthenticated) {
      navigate('/login')
    }
  }, [isAuthenticated, authLoading, navigate])

  useEffect(() => {
    // Fetch default movies on mount
    fetchDefaultMovies()
  }, [])

  const fetchDefaultMovies = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=batman&apikey=41c7ae10`
      )
      const data = await response.json()

      if (data.Response === 'True' && data.Search && data.Search.length > 0) {
        setMovies(data.Search)
        // Set first movie as hero
        setHeroMovie(data.Search[0])
      } else {
        setError('No movies found')
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  const searchMovies = async (term) => {
    if (!term.trim()) {
      fetchDefaultMovies()
      return
    }

    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?s=${encodeURIComponent(term)}&apikey=41c7ae10`
      )
      const data = await response.json()

      if (data.Response === 'True') {
        const movieResults = data.Search || []
        setMovies(movieResults)
        // Set first movie as hero if available
        if (movieResults.length > 0) {
          setHeroMovie(movieResults[0])
        } else {
          setHeroMovie(null)
        }
      } else {
        setError(data.Error || 'No movies found')
        setMovies([])
        setHeroMovie(null)
      }
    } catch (err) {
      setError('Failed to fetch movies. Please try again.')
      setMovies([])
      setHeroMovie(null)
    } finally {
      setLoading(false)
    }
  }

  const handleSearch = (term) => {
    searchMovies(term)
  }

  const handleMovieClick = (movieId) => {
    setSelectedMovieId(movieId)
    setIsModalOpen(true)
  }

  const handleCloseModal = () => {
    setIsModalOpen(false)
    setSelectedMovieId(null)
  }

  if (authLoading) {
    return (
      <div className="min-h-screen bg-netflix-black flex items-center justify-center">
        <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-netflix-red"></div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-netflix-black">
      <Navbar 
        searchTerm={searchTerm} 
        setSearchTerm={setSearchTerm} 
        onSearch={handleSearch}
      />
      
      {/* Hero Banner */}
      {heroMovie && !loading && <HeroBanner movie={heroMovie} />}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-netflix-red"></div>
          </div>
        )}

        {error && !loading && (
          <div className="bg-red-900/50 border border-red-600 rounded-lg p-4 mb-6 text-red-200 text-center">
            {error}
          </div>
        )}

        {!loading && !error && movies.length === 0 && (
          <div className="text-center py-20">
            <p className="text-gray-400 text-xl">No movies found. Try searching for something else!</p>
          </div>
        )}

        {movies.length > 0 && (
          <>
            <h2 className="text-2xl font-bold text-white mb-6">
              {searchTerm ? `Search Results (${movies.length})` : 'Popular Movies'}
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
              {movies.map((movie) => (
                <MovieCard 
                  key={movie.imdbID} 
                  movie={movie} 
                  onClick={handleMovieClick}
                />
              ))}
            </div>
          </>
        )}
      </div>

      {/* Movie Modal */}
      <MovieModal
        movieId={selectedMovieId}
        isOpen={isModalOpen}
        onClose={handleCloseModal}
      />
    </div>
  )
}

export default Home
