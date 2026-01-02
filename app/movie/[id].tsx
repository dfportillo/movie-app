import { View, Text, ActivityIndicator } from "react-native";
import React from "react";
import { useLocalSearchParams } from "expo-router";
import { useMovie } from "@/presentation/hooks/usemovie";
import { ScrollView } from "react-native-gesture-handler";
import { SafeAreaView } from "react-native-safe-area-context";
import MovieHeader from "@/presentation/components/Movie/MovieHeader";
import MovieDescription from "@/presentation/components/Movie/MovieDescription";
import MovieCast from "@/presentation/components/Movie/MovieCast";

const MovieScreen = () => {
  const { id } = useLocalSearchParams();

  const { movieQuery,castQuery } = useMovie(+id);

  if (movieQuery.isLoading || !movieQuery.data) {
    return (
      <View className=" flex flex-1 justify-center items-center">
        <Text>Cargando datos de pelicula...</Text>
        <ActivityIndicator color={"purple"} size={30} />
      </View>
    );
  }

  const movieData = movieQuery.data

  return (
    <SafeAreaView>
      <ScrollView>
      <MovieHeader title={movieData.title} poster={movieData.poster} originalTitle={movieData.originalTitle} />
      <MovieDescription movie={movieData}/>
      <MovieCast cast={castQuery.data??[]}/>
    </ScrollView>
    </SafeAreaView>
    
  );
};

export default MovieScreen;
