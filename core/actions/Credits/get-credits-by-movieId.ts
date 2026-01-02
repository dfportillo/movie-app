import { movieAPI } from "@/core/api/movie-api";
import { Cast } from "@/infrastructure/interfaces/cast.interface";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBCreditsResponse } from "@/infrastructure/interfaces/movieDB-credits.response";
import { CastMapper } from "@/infrastructure/mappers/cast.mapper";

export const getCastByMovieId = async (id: Movie["id"]):Promise<Cast[]> => {
  try {
    const { data } = await movieAPI.get<MovieDBCreditsResponse>(
      `/${id}/credits`
    );

    return  data.cast.map((actor) => CastMapper.fromMovieDBToCast(actor))
  } catch (error) {
    console.log(error);
    throw "Error al buscar el cast de las peliculas";
  }
};
