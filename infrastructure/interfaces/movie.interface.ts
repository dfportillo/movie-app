export interface Movie {
  id: number;
  title: string;
  description: string;
  releaseData: Date;
  rating: number;
  poster: string;
  backdrop: string;
}

export interface CompleteMovie extends Movie{
  generes:string[],
  duration: number,
  budget:number,
  originalTitle:string,
  productionCompanies:string[]
}