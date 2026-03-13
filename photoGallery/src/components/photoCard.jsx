const PhotoCard = ({ photo, favourites, dispatch }) => {
  const isFav = favourites.some((p) => p.id === photo.id);

  return (
    <div className="rounded-lg shadow bg-[#5998C5]">
      <img
        src={photo.download_url}
        alt={photo.author}
        className="w-full h-48 object-cover"
      ></img>
      <div className="flex justify-between p-2">
        <h2 className="text-white">{photo.author}</h2>
        <button
          onClick={() =>
            dispatch({
              type: "TOGGLE_FAV",
              payload: photo,
            })
          }
        >
          {isFav ? "❤️" : "🤍"}
        </button>
      </div>
    </div>
  );
};

export default PhotoCard;
