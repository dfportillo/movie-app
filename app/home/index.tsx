import MainSlidesShow from "@/presentation/components/Movies/MainSlidesShow";
import MovieHorizontalList from "@/presentation/components/Movies/MovieHorizontalList";
import { useMovies } from "@/presentation/hooks/useMovies";
import React from "react";
import { ActivityIndicator, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

const Home = () => {
  const {
    nowPlayingQuery,
    popularMoviesQuery,
    topRatedMovies,
    upComingMoviesQuery,
  } = useMovies();

  if (nowPlayingQuery.isLoading)
    return (
      <View className=" justify-center items-center flex-1">
        <ActivityIndicator color="purple" size={40} />
      </View>
    );

    //*
    // .flat() [[1,2],[3,4]].flat() => [1,2,3,4] 
    //
    //*/
  return (
    <SafeAreaView className=" mt-2"> 
      <ScrollView className=" pb-10">
        <View>
          <Text className=" text-3xl font-bold px-4 mb-2">MoviesApp</Text>
          <MainSlidesShow movies={nowPlayingQuery.data ?? []} />
          <MovieHorizontalList
            title="Peliculas Populares"
            movies={popularMoviesQuery.data ?? []}
          />
          <MovieHorizontalList
            title="peliculas mejor calificadas"
            movies={topRatedMovies.data?.pages.flat() ?? []}
            loadNextPage={topRatedMovies.fetchNextPage}
          />
          <MovieHorizontalList
            title="peliculas a estrenarse"
            movies={upComingMoviesQuery.data ?? []}
          />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
};

export default Home;
