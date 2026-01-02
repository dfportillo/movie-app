import { getCastByMovieId } from "@/core/actions/Credits/get-credits-by-movieId";
import { getMovieByIdAction } from "@/core/actions/movie/get-movie-by-id.action";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { useQuery } from "@tanstack/react-query";

export const useMovie = (id: Movie["id"]) => {
  const movieQuery = useQuery({
    queryKey: ["movie", id],
    queryFn: () => getMovieByIdAction(id),
    staleTime: 1000 * 24 * 60 * 60,
  });
  const castQuery = useQuery({
    queryKey: ["movie","cast", id],
    queryFn:() => getCastByMovieId(id),
    staleTime:1000*60*60*24
  });
  return {
    movieQuery,
    castQuery
  };
};
