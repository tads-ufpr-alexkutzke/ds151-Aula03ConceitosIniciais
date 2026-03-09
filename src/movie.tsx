import { View, StyleSheet, Text, Image } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';

export interface MovieData {
  id: number;
  name: string;
  poster: string;
  favorite: boolean;
}

interface MovieProps {
  movie: MovieData;
  onHeartClick: (id: number) => void;
}

const Movie = ({ movie, onHeartClick }: MovieProps) => {

  const heart = movie.favorite ? "heart" : "heart-outline";

  return (
    <View style={styles.movie}>
      <Image
        source={{ uri: movie.poster }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text
        style={styles.name}
      >
        {movie.name}
      </Text>
      <Ionicons name={heart} size={24} color="black" onPress={() => onHeartClick(movie.id)} />
    </View>
  )
}

const styles = StyleSheet.create({
  movie: {
    padding: 5,
    flexDirection: "row",
    alignItems: "center",
    borderBottomColor: "#ccc",
    borderBottomWidth: 1,
  },
  image: {
    height: 75,
    width: 50,
  },
  name: {
    flex: 1,
    marginLeft: 15,
    fontSize: 16,
    fontWeight: "bold",
  }
})

export default Movie;
