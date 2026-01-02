import { RuntimeKind } from "react-native-worklets";
import { Cast } from "../interfaces/cast.interface";
import { MovieDBResponse } from "../interfaces/moviedb-response";
import {
  MovieCast,
  MovieDBCreditsResponse,
} from "../interfaces/movieDB-credits.response";

export class CastMapper {
  static fromMovieDBToCast(actor: MovieCast): Cast {
    return {
      id: actor.id,
      name: actor.name,
      character: actor.character ?? "No Character",
      avatar: actor.profile_path
        ? `https://image.tmdb.org/t/p/w500${actor.profile_path}`
        : "https://i.stack.imgur.com/l60Hf.png",
    };
  }
}
