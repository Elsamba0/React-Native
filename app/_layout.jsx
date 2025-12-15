import { StyleSheet,  View,BackHandler, Alert, StatusBar} from "react-native";
import React, { useEffect} from "react";
import { Slot } from 'expo-router'
import { COLORS } from "../constants";

const Index = () => {
//   useEffect(() => {
//     const exitHandler = () => {
//       Alert.alert("Exit App", 'Are you sure you want to Exit App', [
//         {
//           text: 'Cancel',
//           onPress: () => null,
//           style: "cancel",
//         },
//         {
//           text: "Ok",
//           onPress: () => BackHandler.exitApp(),
//         } 
//       ]);
//       return true
//     }
//     const backHandler = BackHandler.addEventListener("hardwareBackPress", exitHandler)
//     return () => backHandler.remove();
//   }, [])

  return(     
    <View style={styles.container}>
      <Slot/>
      <StatusBar barStyle={"light-content"} backgroundColor={COLORS.bg}/>
    </View>
  )
};

export default Index;

const styles = StyleSheet.create({
  container: {
    flex: 1,
  }
})