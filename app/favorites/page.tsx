"use client"
import { useContext } from "react";
import { GlobalContext } from "./../context";
import Recipe from "./../components/recipe";

export default function Favorites() {
  const context = useContext(GlobalContext);
  if (!context) throw new Error("Context Undefined");
  const {  loading, favorites } = context;

  return (
    <div
      className="py-8 container mx-auto flex flex-wrap justify-center gap-10 "
    >
      {loading ? (
        <p className="text-gray-400 text-lg">Searching recipes...</p>
      ) : favorites && favorites.length > 0 ? (
        <>
          {
            favorites.map((recipe) => {
              return <Recipe key={recipe.id} recipe={recipe} />
            })
          }
        </>
      ) : (
        <div className="flex flex-col items-center justify-center py-20 text-center w-full">
          <span className="text-6xl mb-4">🍽️</span>

          <h2 className="text-2xl font-semibold text-gray-200">
            No Favorites found
          </h2>

        </div>
      )}
    </div>
  );
}
