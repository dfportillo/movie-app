import {
  View,
  useWindowDimensions,
  Image,
  Text,
  Pressable,
} from "react-native";
import React from "react";
import { CompleteMovie } from "@/infrastructure/interfaces/movie.interface";
import { Ionicons } from "@expo/vector-icons";
import { router } from "expo-router";
import { LinearGradient} from 'expo-linear-gradient'
import MovieDescription from "./MovieDescription";

interface MovieHeaderProps {
  title: CompleteMovie["title"];
  poster: CompleteMovie["poster"];
  originalTitle: CompleteMovie["originalTitle"];
}

const MovieHeader = ({ title, poster, originalTitle }: MovieHeaderProps) => {
  const { height: screenHeight } = useWindowDimensions();
  return (
      <>
      {/** Gradiente */}
      <LinearGradient 
        colors={['rgba(0,0,0,0.3)','transparent']}
        start={[0,0]}
        style={{
            height:screenHeight*0.4,
            position:"absolute",
            zIndex:1,
            width:'100%'

        }}
        />
      <View style={{
        position:'absolute',
        zIndex:99,
        elevation:9,
        top:35,
        left:10
      }}>
        <Pressable
            onPress={() => router.back()}
        >
          <Ionicons
            name="arrow-back"
            color={"white"}
            size={30}
            className=" shadow"
          />
        </Pressable>
      </View>
      <View
        style={{
          height: screenHeight * 0.7,
        }}
        className=" shadow-xl shadow-black/20 "
      >
        <View className=" flex-1 rounded-b-[-25px] overflow-hidden">
          <Image
            className=" flex-1"
            source={{ uri: poster }}
            resizeMode="cover"
          />
        </View>
        <View className=" px-5 mt-5">
          <Text className=" text-xl font-light">{title}</Text>
          <Text className=" text-2xl font-bold">{originalTitle}</Text>
        </View>
        <View>
        </View>
      </View>
    </>
  );
};

export default MovieHeader;
