import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground, Animated } from 'react-native';
import Tittle from './TAGS/tittle/Tittle.js'; // ✅ certo
import Textos from './TAGS/textos/Textos.js'; // ✅ certo



export default function App() {
  return (
    <View style={styles.container}>
      <ImageBackground style={styles.fundo} source={require('./src/img/navio.jpg')}></ImageBackground> 
     
     <Tittle></Tittle>

      <View style={styles.tarefas2}>
        <Textos></Textos>
      </View>
    
    </View>
  );
}

const styles = StyleSheet.create({

  container: {
    display: 'flex',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
  },  
  fundo:{
    height: '100%',
    width: '100%', 
    display: 'flex',
    justifyContent: 'center',
    position: 'absolute',
    opacity: '95%'
  }

});
