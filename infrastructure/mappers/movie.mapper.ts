import { CompleteMovie, Movie } from "../interfaces/movie.interface";
import { MovieDBRes } from "../interfaces/movieDB-movie.response";
import { Result } from "../interfaces/moviedb-response";

export class MovieMapper {
  static fromTheMovieDBtoMovieApp = (movie: Result): Movie => {
    return {
      id: movie.id,
      title: movie.original_title,
      description: movie.overview,
      releaseData: movie.release_date,
      rating: movie.popularity,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
    };
  };

  static frontMovieDBToCompleteMovie = (movie: MovieDBRes): CompleteMovie => {
    return {
      id: movie.id,
      title: movie.title,
      description: movie.overview,
      releaseData: movie.release_date,
      rating: movie.popularity,
      poster: `https://image.tmdb.org/t/p/w500${movie.poster_path}`,
      backdrop: `https://image.tmdb.org/t/p/w500${movie.backdrop_path}`,
      generes: movie.genres.map((g) => g.name),
      duration: movie.runtime,
      budget: movie.budget,
      originalTitle: movie.original_title,
      productionCompanies: movie.production_companies.map((p) => p.name),
    };
  };
}
