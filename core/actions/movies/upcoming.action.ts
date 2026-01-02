import { movieAPI } from "@/core/api/movie-api";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const upcomingMovies = async () => {
  try {
    const {data} = await movieAPI.get<MovieDBResponse>('/upcoming')
    const movies:Movie[] = data.results.map((m) => MovieMapper.fromTheMovieDBtoMovieApp(m))

    return movies
  } catch (error) {
    console.log(error)
    throw 'error al cargar las peliculas por estrenar '
  }
};
