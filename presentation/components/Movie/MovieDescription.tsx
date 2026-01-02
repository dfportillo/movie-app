import { View, Text } from "react-native";
import React from "react";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { MovieFormatter } from "@/utils/formatter/FormaterMovieDetail";

interface MovieDescriptionProps {
  movie: CompleteMovie;
}

const MovieDescription = ({ movie }: MovieDescriptionProps) => {
  return (
    <View className=" mx-5">
      <View className=" flex flex-row">
        <Text>{movie.rating}</Text>
        <Text> - {movie.generes.join(', ')}</Text>
      </View>
      <Text className=" font-bold mt-5">Historia</Text>
      <Text className=" font-normal mt-2">{movie.description}</Text>
      <Text className=" font-bold mt-2 text-2xl">{MovieFormatter.currency(movie.budget)}</Text>
    </View>
  );
};

export default MovieDescription;
