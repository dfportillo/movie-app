import { movieAPI } from "@/core/api/movie-api";
import {
  CompleteMovie,
  Movie,
} from "@/infrastructure/interfaces/movie.interface";
import { MovieDBRes } from "@/infrastructure/interfaces/movieDB-movie.response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const getMovieByIdAction = async (
  id: Movie["id"]
): Promise<CompleteMovie> => {
  try {
    const { data } = await movieAPI.get<MovieDBRes>(`/${id}`);

    console.log("pelicula HTTP Cargada");

    return MovieMapper.frontMovieDBToCompleteMovie(data);
  } catch (error) {
    console.log(error);
    throw "Error al buscar las peliculas mejor calificadas";
  }
};
