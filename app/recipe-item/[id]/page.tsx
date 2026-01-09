"use client";
import { GlobalContext } from "@/app/context";
import { useContext, useEffect } from "react";
import { useParams } from "next/navigation";

export default function RecipeItem() {
  const { id } = useParams<{ id: string }>();

  const context = useContext(GlobalContext);
  if (!context) throw new Error("Context Empty");

  const { recipeDetails, setRecipeDetails,handleAddToFavorites,favorites } = context;

  useEffect(() => {
    if (!id) return;

    async function getRecipeDetails() {
      const res = await fetch(
        `https://forkify-api.herokuapp.com/api/v2/recipes/${id}`
      );
      const data = await res.json();
      if (data?.data) setRecipeDetails(data.data);
    }

    getRecipeDetails();
  }, [id]);

  const recipe = recipeDetails?.recipe;
  if (!recipe) return <p className="text-gray-400">Loading...</p>;

  return (
    <div className="container mx-auto py-10 grid grid-cols-1 lg:grid-cols-2 gap-10">

      {/* IMAGE */}
      <div className="row-start-2 lg:row-start-auto">
        <div className="h-96 overflow-hidden rounded-xl group">
          <img
            src={recipe.image_url}
            alt={recipe.title}
            className="
              w-full h-full object-cover block
              transition-transform duration-300
              group-hover:scale-110
            "
          />
        </div>
      </div>

      {/* DETAILS */}
      <div className="flex flex-col gap-3">
        <span className="text-sm text-lime-800 font-semibold">
          {recipe.publisher}
        </span>

        <h3 className="font-semibold text-2xl truncate text-indigo-500">
          {recipe.title}
        </h3>
        <a
          href={recipe.source_url}
          target="_blank"
          rel="noopener noreferrer"
          className="
    inline-flex items-center gap-2
    text-md font-medium text-violet-500
    hover:text-violet-100
    underline underline-offset-4
    mt-1
  "
        >
          🔗 View original recipe
        </a>
        {/* ✅ NEW: meta info (very subtle) */}
        <div className="flex gap-6 text-sm text-blue-100">
          <span>🍽 {recipe.servings} servings</span>
          <span>⏱ {recipe.cooking_time} min</span>
        </div>

        {/* BUTTON */}
        <div>
          <button
            className="
              p-3 px-8 rounded-lg text-sm uppercase font-semibold
              tracking-wider mt-3 inline-block
              shadow-md bg-cyan-200 text-emerald-950
              transition-all duration-150
              active:scale-95 active:shadow-inner
            "
            onClick={()=>handleAddToFavorites(recipe)}
          >
          {
            favorites && favorites.length>0 && favorites.findIndex(favorite=>favorite.id === recipeDetails?.recipe?.id) !==-1 ? "Remove from Favorites":"Add to Favorites"
          }
          </button>
        </div>

        {/* INGREDIENTS */}
        <div>
          <span className="text-2xl font-bold text-blue-200">
            Ingredients :
          </span>

          <ul className="mt-6 space-y-4">
            {recipe.ingredients.map((ingredient, index) => (
              <li
                key={index}
                className="
                  group flex items-start gap-4
                  rounded-xl border border-gray-200
                  bg-cyan-500 px-5 py-4
                  shadow-sm hover:shadow-md
                  transition
                "
              >
                <span className="
                  flex h-8 w-8 items-center justify-center
                  rounded-full bg-indigo-600
                  text-sm font-bold text-white
                ">
                  {index + 1}
                </span>

                <div>
                  <p className="font-semibold text-gray-900">
                    {ingredient.description}
                  </p>
                  <p className="text-sm text-gray-100">
                    {ingredient.quantity} {ingredient.unit}
                  </p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
