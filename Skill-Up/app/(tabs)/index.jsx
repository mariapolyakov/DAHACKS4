import { ImageBackground } from 'expo-image'
import { View, Text, StyleSheet } from 'react-native'
import coffee from "@/assets/images/coffee.png"


const app = () => {
  return (
    <View style={styles.container}>
      <ImageBackground
        source={coffee}>
        resizeMode=`cover`
        style={styles.image}
      <Text style={styles.text}>Test file</Text>
      </ImageBackground>
    
    </View>
  )
}

export default app

const styles = StyleSheet.create({
  container: {
    flex: 1,
    flexDirection: 'column',
  },
  image:{
    width: '100%',
    height: '100%',
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  text: {
    color: 'white',
    fontSize: 20,
    fontWeight: 'bold',
    textAlign: 'center',
  },
})