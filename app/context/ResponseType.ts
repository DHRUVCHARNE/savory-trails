export interface Recipe {
  id: string;
  title: string;
  publisher: string;
  image_url: string;
}
export interface ForkifySearchResponse {
  status: "success" | "fail";
  results: number;
  data: {
    recipes: Recipe[];
  };
}
