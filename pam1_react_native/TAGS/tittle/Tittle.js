import React, { useRef, useEffect } from "react";
import { Text, View, Animated, Text } from 'react-native';
import { styles} from '/TAGS/tittle/styles'; 

const AnimatedTitle = ({ title }) => {
  const colorAnim = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.loop(
      Animated.timing(colorAnim, {
        toValue: 1,
        duration: 4000, // tempo da animação (4s)
        useNativeDriver: false,
      })
    ).start();
  }, [colorAnim]);

  const textColor = colorAnim.interpolate({
    inputRange: [0, 0.25, 0.5, 0.75, 1],
    outputRange: ["red", "blue", "green", "purple", "red"], // ciclo de cores RGB
  });

  return (
    <Animated.Text style={[styles.title, { color: textColor }]}>
      {title}
    </Animated.Text>


  );
}


export default function Tittle() {
  return (
    <View style={styles.container}>
            <Text style={styles.title}>Pedro Aguiar de Oliveira Junior III</Text>
    </View>
