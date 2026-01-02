import {
  View,
  Text,
  FlatList,
  NativeScrollEvent,
  NativeSyntheticEvent,
} from "react-native";
import React, { useEffect, useRef } from "react";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import MoviePoster from "./MoviePoster";

interface MovieHorizontalListProps {
  movies: Movie[];
  title?: string;
  className?: string;
  loadNextPage?: () => void;
}

const MovieHorizontalList = ({
  movies,
  title,
  className,
  loadNextPage,
}: MovieHorizontalListProps) => {
  useEffect(() => {
    setTimeout(() => {
      isLoading.current = false;
    }, 200);
  }, [movies]);
  const isLoading = useRef(false);
  
  // buscamos utilizar los eventos del scroll pero solamente los que necesitemos
  const onScroll = (e: NativeSyntheticEvent<NativeScrollEvent>) => {
    if (isLoading.current) return;

    const { contentOffset, layoutMeasurement, contentSize } = e.nativeEvent;

    //------------ scrollEjeX------- total de medidaLayout---600px extra
    const isEnd =
      contentOffset.x + layoutMeasurement.width + 600 >= contentSize.width;
    if (!isEnd) return;

    isLoading.current = true;

    // ---- cargar las siguientes peliculas ------
    loadNextPage && loadNextPage(); // si existe ejecutar la funcion
  };

  return (
    <View className={`${className} mb-2`}>
      <Text className=" text-2xl font-bold px-4 mb-2">{title}</Text>
      <FlatList
        horizontal
        data={movies}
        showsHorizontalScrollIndicator={false}
        keyExtractor={(item, index) => `${item.id}-${index}`} // no recomendable pero mantiene un Key para cada elemento
        renderItem={({ item }) => (
          <MoviePoster id={item.id} poster={item.poster} smallPoster />
        )}
        onScroll={onScroll}
      />
    </View>
  );
};

export default MovieHorizontalList;
