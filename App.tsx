import { StatusBar } from 'expo-status-bar';
import { FlatList, StyleSheet, Text } from 'react-native';
import { useState } from 'react';
import { SafeAreaProvider, SafeAreaView } from 'react-native-safe-area-context';
import Movie from './src/movie';

export const top10Movies = [
  {
    id: 1,
    name: "Um Sonho de Liberdade",
    poster: "https://m.media-amazon.com/images/M/MV5BMDFkYTc0MGEtZmNhMC00ZDIzLWFmNTEtODM1ZmRlYWMwMWFmXkEyXkFqcGdeQXVyMTMxODk2OTU@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 2,
    name: "O Poderoso Chefão",
    poster: "https://m.media-amazon.com/images/M/MV5BM2MyNjYxNmUtYTAwNi00MTYxLWJmNWYtYzZlODY3ZTk3OTFlXkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 3,
    name: "Batman: O Cavaleiro das Trevas",
    poster: "https://m.media-amazon.com/images/M/MV5BMTMxNTMwODM0NF5BMl5BanBnXkFtZTcwODAyMTk2Mw@@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 4,
    name: "O Poderoso Chefão II",
    poster: "https://m.media-amazon.com/images/M/MV5BMWMwMGQzZTItY2JlNC00OWZiLWIyMDctNDk2ZDQ2YjRjMWQ0XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 5,
    name: "12 Homens e uma Sentença",
    poster: "https://m.media-amazon.com/images/M/MV5BMWU4N2FjNzYtNTVkNC00NzQ0NDRVNDItYWFiYmZkRVhjZTEzXkEyXkFqcGdeQXVyNjc1NTYyMjg@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 6,
    name: "A Lista de Schindler",
    poster: "https://m.media-amazon.com/images/M/MV5BNDE4OTMxMTctNmRhYy00NWE2LTg3YzItYTk3M2UwOTU5Njg4XkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 7,
    name: "O Senhor dos Anéis: O Retorno do Rei",
    poster: "https://m.media-amazon.com/images/M/MV5BNzA5ZDNlZWMtM2NhNS00NDJjLTk4NDItYTRmY2EwMWZlMTY3XkEyXkFqcGdeQXVyNzkwMjQ5NzM@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 8,
    name: "Pulp Fiction: Tempo de Violência",
    poster: "https://m.media-amazon.com/images/M/MV5BNGNhMDIzZTItOXRmMy00NDNjLTjlNDItZWQ5MTNhMTZkODFkXkEyXkFqcGdeQXVyNjU0OTQ0OTY@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 9,
    name: "O Senhor dos Anéis: A Sociedade do Anel",
    poster: "https://m.media-amazon.com/images/M/MV5BN2EyZjM3NzUtNWUzMi00MTgxLWI0NTctMzY4M2VlOTdjZWRiXkEyXkFqcGdeQXVyNDUzOTQ5MjY@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  },
  {
    id: 10,
    name: "Três Homens em Conflito",
    poster: "https://m.media-amazon.com/images/M/MV5BNjJlYmNkZGItM2NhYy00MjlmLTk5NmQtNjg1NmM2ODU4OTMwXkEyXkFqcGdeQXVyMjUzOTY1NTc@._V1_FMjpg_UX1000_.jpg",
    favorite: false,
  }

];

const App = () => {
  const [movies, setMovies] = useState(top10Movies);

  const favorites = movies.filter((movie) => movie.favorite);

  return (
    <SafeAreaProvider>
      <SafeAreaView style={styles.container}>
        <Text>
          Filmes favoritos:
          {
            favorites.map(movie => movie.name).join(', ')
          }
        </Text>
        <FlatList
          data={movies}
          keyExtractor={item => item.id + ""}
          renderItem={({ item }) =>
            <Movie id={item.id} imageUrl={item.poster} name={item.name} favorite={item.favorite} onHeartClick={(id: number) => {
              const newMovies = movies.map((movie) =>
                movie.id === id ?
                  { ...movie, favorite: !movie.favorite } : movie
              );

              setMovies(newMovies);
            }}
            />
          }
        />
        <StatusBar style="auto" />
      </SafeAreaView>
    </SafeAreaProvider>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#fff',
  },
});

export default App;
