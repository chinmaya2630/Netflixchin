const MovieCard = ({ movie, onClick }) => {
  return (
    <div
      onClick={() => onClick(movie.imdbID)}
      className="bg-netflix-dark rounded-lg overflow-hidden cursor-pointer transform transition-all duration-300 hover:scale-105 hover:shadow-2xl group"
    >
      <div className="relative overflow-hidden">
        {movie.Poster && movie.Poster !== 'N/A' ? (
          <img
            src={movie.Poster}
            alt={movie.Title}
            className="w-full h-80 object-cover transition-transform duration-300 group-hover:scale-110"
            onError={(e) => {
              e.target.src = 'https://via.placeholder.com/300x450?text=No+Poster'
            }}
          />
        ) : (
          <div className="w-full h-80 bg-netflix-gray flex items-center justify-center">
            <span className="text-gray-500 text-sm">No Poster Available</span>
          </div>
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
      </div>
      
      <div className="p-4">
        <h3 className="text-white font-semibold text-lg mb-2 line-clamp-2 group-hover:text-netflix-red transition-colors">
          {movie.Title}
        </h3>
        <div className="flex items-center justify-between text-sm text-gray-400">
          <span>{movie.Year}</span>
          <span className="px-2 py-1 bg-netflix-gray rounded text-xs uppercase">
            {movie.Type}
          </span>
        </div>
      </div>
    </div>
  )
}

export default MovieCard
