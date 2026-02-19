import { useState, useEffect } from 'react'

const MovieModal = ({ movieId, isOpen, onClose }) => {
  const [movie, setMovie] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  useEffect(() => {
    if (isOpen && movieId) {
      fetchMovieDetails()
    }
  }, [isOpen, movieId])

  const fetchMovieDetails = async () => {
    setLoading(true)
    setError('')

    try {
      const response = await fetch(
        `https://www.omdbapi.com/?apikey=41c7ae10&i=${movieId}`
      )
      const data = await response.json()

      if (data.Response === 'True') {
        setMovie(data)
      } else {
        setError(data.Error || 'Movie not found')
      }
    } catch (err) {
      setError('Failed to fetch movie details. Please try again.')
    } finally {
      setLoading(false)
    }
  }

  if (!isOpen) return null

  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-netflix-dark rounded-lg max-w-4xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {loading && (
          <div className="flex justify-center items-center py-20">
            <div className="animate-spin rounded-full h-16 w-16 border-t-4 border-b-4 border-netflix-red"></div>
          </div>
        )}

        {error && (
          <div className="p-8">
            <div className="bg-red-900/50 border border-red-600 rounded-lg p-4 text-red-200 text-center">
              {error}
            </div>
            <button
              onClick={onClose}
              className="mt-4 w-full px-4 py-2 bg-netflix-red hover:bg-red-700 text-white font-semibold rounded transition-colors"
            >
              Close
            </button>
          </div>
        )}

        {movie && !loading && (
          <div>
            {/* Close Button */}
            <button
              onClick={onClose}
              className="absolute top-4 right-4 z-10 p-2 bg-netflix-gray hover:bg-netflix-black rounded-full text-white transition-colors"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            {/* Content */}
            <div className="md:flex">
              {/* Poster */}
              <div className="md:w-1/3">
                {movie.Poster && movie.Poster !== 'N/A' ? (
                  <img
                    src={movie.Poster}
                    alt={movie.Title}
                    className="w-full h-auto object-cover rounded-t-lg md:rounded-l-lg md:rounded-t-none"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'
                    }}
                  />
                ) : (
                  <div className="w-full h-96 md:h-full bg-netflix-gray flex items-center justify-center rounded-t-lg md:rounded-l-lg md:rounded-t-none">
                    <span className="text-gray-500">No Poster Available</span>
                  </div>
                )}
              </div>

              {/* Details */}
              <div className="md:w-2/3 p-6 md:p-8">
                <h1 className="text-3xl md:text-4xl font-bold text-white mb-4">
                  {movie.Title}
                </h1>
                
                <div className="flex flex-wrap items-center gap-3 mb-6">
                  {movie.Year && movie.Year !== 'N/A' && (
                    <span className="px-3 py-1 bg-netflix-red rounded text-sm font-semibold">
                      {movie.Year}
                    </span>
                  )}
                  {movie.Rated && movie.Rated !== 'N/A' && (
                    <span className="px-3 py-1 bg-netflix-gray rounded text-sm">
                      {movie.Rated}
                    </span>
                  )}
                  {movie.Runtime && movie.Runtime !== 'N/A' && (
                    <span className="px-3 py-1 bg-netflix-gray rounded text-sm">
                      {movie.Runtime}
                    </span>
                  )}
                  {movie.imdbRating && movie.imdbRating !== 'N/A' && (
                    <div className="flex items-center gap-1 px-3 py-1 bg-yellow-600/20 border border-yellow-600 rounded text-sm">
                      <span className="text-yellow-400">★</span>
                      <span className="text-white font-semibold">{movie.imdbRating}</span>
                    </div>
                  )}
                </div>

                {movie.Plot && movie.Plot !== 'N/A' && (
                  <div className="mb-6">
                    <h2 className="text-xl font-semibold text-white mb-2">Plot</h2>
                    <p className="text-gray-300 leading-relaxed">{movie.Plot}</p>
                  </div>
                )}

                <div className="grid md:grid-cols-2 gap-4 mb-6">
                  {movie.Genre && movie.Genre !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Genre</h3>
                      <p className="text-white">{movie.Genre}</p>
                    </div>
                  )}

                  {movie.Director && movie.Director !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Director</h3>
                      <p className="text-white">{movie.Director}</p>
                    </div>
                  )}

                  {movie.Actors && movie.Actors !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Actors</h3>
                      <p className="text-white">{movie.Actors}</p>
                    </div>
                  )}

                  {movie.Writer && movie.Writer !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Writer</h3>
                      <p className="text-white">{movie.Writer}</p>
                    </div>
                  )}

                  {movie.Released && movie.Released !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Release Date</h3>
                      <p className="text-white">{movie.Released}</p>
                    </div>
                  )}

                  {movie.Language && movie.Language !== 'N/A' && (
                    <div>
                      <h3 className="text-sm font-semibold text-gray-400 mb-1">Language</h3>
                      <p className="text-white">{movie.Language}</p>
                    </div>
                  )}
                </div>

                {movie.Ratings && movie.Ratings.length > 0 && (
                  <div>
                    <h3 className="text-xl font-semibold text-white mb-4">Ratings</h3>
                    <div className="space-y-2">
                      {movie.Ratings.map((rating, index) => (
                        <div key={index} className="flex items-center gap-4 bg-netflix-gray/50 p-3 rounded">
                          <span className="font-semibold text-white min-w-[100px]">
                            {rating.Source}:
                          </span>
                          <span className="text-gray-300">{rating.Value}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}

export default MovieModal
