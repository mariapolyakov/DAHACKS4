import { ImageBackground } from 'expo-image';
import { View, Text, StyleSheet } from 'react-native';


const App = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={"/coffee.png"}
        resizeMode="cover"
        style={styles.image}
      >
        <Text style={styles.text}>Test file</Text>
      </ImageBackground>
    </View>
  );
};

export default App;

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  image: {
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'flex-start',
    alignItems: 'flex-start',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
});
