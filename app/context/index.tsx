"use client"
import React, { createContext, useState, ReactNode, useEffect } from "react";
import { ForkifySearchResponse, Recipe } from "./ResponseType";
import { RecipeDetails,RecipeDetailsRecipe } from "./RecipeDetailsType";

type GlobalContextType = {
    searchParams: string;
    setSearchParams: React.Dispatch<React.SetStateAction<string>>;
    handleSubmit: (
        e?: React.FormEvent<HTMLFormElement>,
        query?: string
    ) => Promise<void>;
    loading: boolean;
    recipes: Recipe[],
    recipeDetails:RecipeDetails | null,
    setRecipeDetails:React.Dispatch<React.SetStateAction<RecipeDetails | null>>;
    handleAddToFavorites:(recipe:RecipeDetailsRecipe)=>void,
    favorites:RecipeDetailsRecipe[]
};

export const GlobalContext = createContext<GlobalContextType | undefined>(
    undefined
);

type GlobalStateProps = {
    children: ReactNode;
};
export default function GlobalState({ children }: GlobalStateProps) {
    const [searchParams, setSearchParams] = useState("");
    const [loading, setLoading] = useState(false);
    const [recipes, setRecipes] = useState<Recipe[]>([]);
    const [recipeDetails,setRecipeDetails]=useState<null | RecipeDetails>(null);
    const [favorites,setFavorites]=useState<RecipeDetailsRecipe[]>([])

    async function handleSubmit(event?: React.FormEvent<HTMLFormElement>, query?: string) {
        event?.preventDefault() //To keep state and prevent 
        const search = query ?? searchParams;
        if (!search) return;
        try {
            setLoading(true)

            const res = await fetch(`https://forkify-api.herokuapp.com/api/v2/recipes?search=${search}`, { cache: "force-cache", next: { revalidate: 3600 } })
            const data: ForkifySearchResponse = await res.json();
            console.log(data)
            if (data?.data?.recipes) {
                setRecipes(data.data.recipes)
            }
        } catch (err) {
            console.log(err)
        } finally {
            setLoading(false);
        }
    }
    useEffect(() => {
        handleSubmit(undefined, "Pizza");
    }, []);
    
    function handleAddToFavorites(getCurrentRecipe:RecipeDetailsRecipe){
        let cpyFavorites = [...favorites];
        const index = cpyFavorites.findIndex((item:RecipeDetailsRecipe)=> item.id === getCurrentRecipe.id)
        if(index===-1){
            cpyFavorites.push(getCurrentRecipe)
        }else {
            cpyFavorites.splice(index)
        }
        setFavorites(cpyFavorites);
    }

    return (<GlobalContext.Provider
        value={{ searchParams, setSearchParams, handleSubmit, loading, recipes,recipeDetails,setRecipeDetails,handleAddToFavorites,favorites}}
    >
        {children}
    </GlobalContext.Provider>);
}