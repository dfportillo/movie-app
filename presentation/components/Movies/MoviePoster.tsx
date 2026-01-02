import { View, Text, Pressable, Image } from "react-native";
import React from "react";
import { Movie } from "@/infrastructure/interfaces/movie.interface";
import { router } from "expo-router";

interface MoviePosterProps {
  id:Movie['id'],
  poster:Movie['poster'],
  smallPoster?:boolean,
  className?:string
}

const MoviePoster = ({id,poster,smallPoster=false,className}:MoviePosterProps) => {
  return (
    <Pressable 
      className={`active:opacity-80 px-2 ${className}`}
      onPress={() => router.push(`/movie/${id}`)}
      >
      <Image src={poster}
      className=" shadow-lg rounded-2xl w-full h-full" 
      style={{
        width: smallPoster?85:150,
        height: smallPoster?130:250
      }}
      resizeMode="cover"
      />
    </Pressable>
  );
};

export default MoviePoster;
