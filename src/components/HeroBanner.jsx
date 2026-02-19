const HeroBanner = ({ movie }) => {
  if (!movie) return null

  const backgroundImage = movie.Poster && movie.Poster !== 'N/A' 
    ? movie.Poster 
    : 'https://via.placeholder.com/1920x1080?text=No+Poster'

  return (
    <div className="relative h-[70vh] md:h-[80vh] w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url(${backgroundImage})`,
        }}
      >
        {/* Gradient Overlay */}
        <div className="absolute inset-0 bg-gradient-to-r from-netflix-black via-netflix-black/80 to-transparent"></div>
        <div className="absolute inset-0 bg-gradient-to-t from-netflix-black via-transparent to-transparent"></div>
      </div>

      {/* Content */}
      <div className="relative h-full flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-6xl font-bold text-white mb-4 drop-shadow-2xl">
              {movie.Title}
            </h1>
            <div className="flex items-center gap-4 mb-4">
              <span className="px-3 py-1 bg-netflix-red rounded text-sm font-semibold">
                {movie.Year}
              </span>
              {movie.Type && (
                <span className="px-3 py-1 bg-netflix-gray rounded text-sm uppercase">
                  {movie.Type}
                </span>
              )}
            </div>
            {movie.Plot && movie.Plot !== 'N/A' ? (
              <p className="text-gray-200 text-lg md:text-xl mb-6 line-clamp-3 drop-shadow-lg">
                {movie.Plot}
              </p>
            ) : (
              <p className="text-gray-300 text-lg mb-6">
                Discover amazing movies and shows
              </p>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}

export default HeroBanner
