import { movieAPI } from "@/core/api/movie-api";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { MovieDBResponse } from "@/infrastructure/interfaces/moviedb-response";
import { MovieMapper } from "@/infrastructure/mappers/movie.mapper";

export const nowPlayingAction = async () => {
  try {
    const { data } = await movieAPI.get<MovieDBResponse>(
      "/now_playing?language=en-US&page=1"
    );

    const movies:Movie[] = data.results.map((m) => MovieMapper.fromTheMovieDBtoMovieApp(m))


    return movies ;
  } catch (error) {
    console.log(error);
  }
};
