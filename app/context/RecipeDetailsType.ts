export type RecipeIngredient = {
  quantity: number;
  unit: string;
  description: string;
};

export type RecipeDetails = {
 recipe:RecipeDetailsRecipe
};
export type RecipeDetailsRecipe={
 id: string;
  title: string;
  publisher: string;
  source_url: string;
  image_url: string;
  servings: number;
  cooking_time: number;
  ingredients: RecipeIngredient[];
}