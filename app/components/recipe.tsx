import Link from "next/link";
import { Recipe as RecipeType } from "../context/ResponseType";

type RecipeProps = {
    recipe: RecipeType;
}

export default function Recipe({ recipe }: RecipeProps) {
    return (
        <div className="flex flex-col w-80 overflow-hidden p-5 bg-blue-300 shadow-xl border-2 rounded-2xl border-gray-200 ">
            <div className="h-40 flex justify-center overflow-hidden items-center rounded-xl ">
                <img src={recipe.image_url} alt={recipe.title} className="block w-full" />
            </div>
            <div>
                <span
                    className="text-sm text-lime-800 font-semibold">
                    {recipe?.publisher}
                </span>
                <h3
                    className="font-semibold text-2xl truncate text-shadow-blue-800 text-indigo-950"
                >{recipe?.title}</h3>
                <Link
                    href={`/recipe-item/${recipe.id}`}
                    className="
    inline-block mt-4
    px-5 py-2
    rounded-full
    bg-indigo-600 text-white
    font-semibold text-sm
    shadow-md
    hover:bg-indigo-700
    hover:shadow-lg
    transition
    active:scale-95
    focus:outline-none focus:ring-2 focus:ring-indigo-400
  "
                >
                    Recipe Details →
                </Link>
            </div>
        </div>
    )
}