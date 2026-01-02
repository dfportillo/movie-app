import { View, Text, useWindowDimensions } from "react-native";
import React from "react";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import Carousel, {
  type ICarouselInstance,
} from "react-native-reanimated-carousel";
import MoviePoster from "./MoviePoster";

interface MainSlidesShowProps {
  movies: Movie[];
}

const MainSlidesShow = ({ movies }: MainSlidesShowProps) => {
  const ref = React.useRef<ICarouselInstance>(null);
  const width = useWindowDimensions().width;
  return (
    <View className="h-[250px] w-full">
      <Carousel
        ref={ref}
        data={movies}
        width={200}
        height={350}
        mode="parallax"
        defaultIndex={0}
        modeConfig={{
            parallaxScrollingScale:0.9,
            parallaxScrollingOffset:50
        }}
        style={{
          width: width,
          height: 350,
          justifyContent: "center",
          alignItems: "center",
        }}
        renderItem={({ item }) => <MoviePoster id={item.id} poster={item.poster}/>}
      />
    </View>
  );
};

export default MainSlidesShow;
