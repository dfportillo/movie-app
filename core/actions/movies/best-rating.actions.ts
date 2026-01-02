import { movieAPI } from "@/core/api/movie-api";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

interface Options {
  page?:number,
  limit?:number
}

export const bestRatedMovies = async ({page=1,limit=10}:Options) => {
  try {
    const { data } = await movieAPI.get<MovieDBResponse>("/top_rated",{
      params:{
        page:page
      }
    });
    const movies: Movie[] = data.results.map((m) =>
      MovieMapper.fromTheMovieDBtoMovieApp(m)
    );

    return movies;
  } catch (error) {
    console.log(error);
    throw "Error al buscar las peliculas mejor calificadas";
  }
};
