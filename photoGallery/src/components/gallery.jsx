import { useState, useReducer, useMemo, useCallback } from "react";
import useFetchPhotos from "../hooks/fetchPhotos";
import FavouriteReducer, { initialState } from "../reducer/favouriteReducer";
import PhotoCard from "./photoCard";

const Gallery = () => {
  const { photos, loading, error } = useFetchPhotos();

  const [search, setSearch] = useState("");

  const [favourites, dispatch] = useReducer(FavouriteReducer, initialState);

  const handleSearch = useCallback(
    (e) => {
      setSearch(e.target.value);
    },
    [photos, search],
  );

  const filteredPhotos = useMemo(() => {
    return photos.filter((photo) =>
      photo.author.toLowerCase().includes(search.toLowerCase()),
    );
  }, [photos, search]);

  if (loading)
    return (
      <div className="flex justify-center mt-10">
        <div className="animate-spin h-10 w-10 border-4 border-blue-500 rounded-full"></div>
      </div>
    );

  if (error) return <p className="text-center text-red-500">{error}</p>;

  return (
    <div className="p-6">
      <input
        type="text"
        placeholder="Search by author"
        className="p-2 w-full mb-6 bg-[#ffff] rounded-lg"
        onChange={handleSearch}
      />

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {filteredPhotos.map((photo) => (
          <PhotoCard
            key={photo.id}
            photo={photo}
            favourites={favourites}
            dispatch={dispatch}
          />
        ))}
      </div>
    </div>
  );
};

export default Gallery;
