import { View, StyleSheet, Text, Image } from "react-native";
import Ionicons from '@expo/vector-icons/Ionicons';

interface MovieProps {
  imageUrl: string,
  id: number,
  name: string,
  favorite: boolean,
  onHeartClick: (id: number) => void,
}

const Movie = ({ id, imageUrl, name, favorite, onHeartClick }: MovieProps) => {

  const heart = favorite ? "heart" : "heart-outline";

  return (
    <View style={styles.movie}>
      <Image
        source={{ uri: imageUrl }}
        style={styles.image}
        resizeMode="cover"
      />
      <Text
        style={styles.name}
      >
        {name}
      </Text>
      <Ionicons name={heart} size={24} color="black" onPress={() => onHeartClick(id)} />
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
