import { bestRatedMovies } from "@/core/actions/movies/best-rating.actions";
import { nowPlayingAction } from "@/core/actions/movies/now-playing,actions";
import { popularMoviesAction } from "@/core/actions/movies/popular.actions";
import { upcomingMovies } from "@/core/actions/movies/upcoming.action";
import { useInfiniteQuery, useQuery } from "@tanstack/react-query";

export const useMovies = () => {
  const nowPlayingQuery = useQuery({
    queryKey: ["movies", "nowPlaying"],
    queryFn: nowPlayingAction,
    staleTime: 1000 * 60 * 24, // mantener la informacion actualizada por 24hs
  });

  const popularMoviesQuery = useQuery({
    queryKey: ["movies", "poular"],
    queryFn: popularMoviesAction,
    staleTime: 1000 * 60 * 24,
  });

  const topRatedMovies = useInfiniteQuery({
    initialPageParam: 1,
    queryKey: ["movies", "topRated"],
    queryFn: ({ pageParam }) => {
      return bestRatedMovies({ page: pageParam });
    },
    // argumento obligatorio individual de useInfinite Query
    getNextPageParam: (lastPage, pages) => pages.length+1,
    staleTime: 1000 * 60 * 24,
  });

  const upComingMoviesQuery = useQuery({
    queryKey: ["movies", "upcoming"],
    queryFn: upcomingMovies,
    staleTime: 1000 * 60 * 24,
  });
  return {
    nowPlayingQuery,
    popularMoviesQuery,
    topRatedMovies,
    upComingMoviesQuery,
  };
};
