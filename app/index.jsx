import { StyleSheet, Text, View, Image, Animated, } from 'react-native'
import React, { useEffect, useRef } from 'react'
import { COLORS, FONTS, SIZES } from '../constants'
import { nft08, nft06, nft04 } from '../assets'
import { Button } from '../components'
import { useNavigation } from '@react-navigation/native'
import { SafeAreaView } from 'react-native-safe-area-context'

const index = () => {
  const duration = 1000;
  const delay = duration + 250;
  const navigation = useNavigation();
  const fadeImagesAnimation = useRef(new Animated.Value(0)).current;
  const moveImagesAnimation = useRef(
    new Animated.ValueXY({x: 100, y: 25})
  ).current;
  const imagesAninmationHandler = () => {
    Animated.sequence([
      Animated.timing(fadeImagesAnimation, {
        toValue: 1,
        duration: 800,
        useNativeDriver: true,
      }),
      Animated.spring(moveImagesAnimation, {
        toValue: {x: 0, y: 0},
        useNativeDriver: true,
        stiffness: 90,
        damping: 20,
        mass: 1,
      })
    ]).start();
  };
  const fadeTextAnimation = useRef(new Animated.Value(0)).current;
  const moveButtonAnimtion = useRef(new Animated.Value(1)).current;
  const textAnimationHandler = () => {
    Animated.timing(fadeTextAnimation, {
      toValue: 1,
      duration,
      delay,
      useNativeDriver: true, 
    }).start();
  };
  const buttonAnimtionHandler = () => {
    Animated.spring(moveButtonAnimtion, {
      toValue: 0,
      delay,
      stiffness: 90,
      damping: 20,
      mass: 1,
      useNativeDriver: true,
    }).start();
  };
  useEffect(() => {
    imagesAninmationHandler();
    textAnimationHandler();
    buttonAnimtionHandler();
  }, []);
  const pressHandlerBtn = () => {
    navigation.navigate("Home")
  };
  return (
    <SafeAreaView style={styles.container}>
      <Animated.View 
        style={
          [
            styles.imageContainer, 
            {
              opacity: fadeImagesAnimation,
              transform: moveImagesAnimation.getTranslateTransform(),
            }
          ]
        }
      >
        <View style={styles.imageCard}>
          <Image style={styles.image} source={nft08}/>
        </View>
        <View style={[styles.imageCard, {top: SIZES.medium + 10}]}>
          <Image style={styles.image} source={nft04}/>
        </View>
        <View style={styles.imageCard}>
          <Image style={styles.image} source={nft06}/>
        </View>
      </Animated.View>
      <Animated.View 
        style={
          [
            styles.textContainer,
            {
              opacity: fadeTextAnimation,
            }
          ]
        }
      >
        <Text style={styles.mainText}>
          Find, Collect and sell Amazing NFTs
        </Text>
        <Text style={styles.subText}>
          Explore the top collection of NFTs and buy and sell your NFTs as well
        </Text>
      </Animated.View>
      <Animated.View 
        style={
          [
            styles.buttonContainer,
            {
              transform:[{
                translateY: moveButtonAnimtion.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 200],  
                })
              }]
            }
          ]
        }
      >
        <Button
          title="get Started"
          pressHandler={pressHandlerBtn}
          styleButton={styles.button}
          styleText={styles.textButton}
        />
      </Animated.View>
    </SafeAreaView>
  )
}

export default index

const styles = StyleSheet.create({
  container: {
    paddingHorizontal: SIZES.small + 10,
    alignItems: "center",
    justifyContent: 'center',
    flex: 1,
    backgroundColor: COLORS.bg
  },
  imageContainer:{
    top: -SIZES.medium,
    flexDirection: "row",
    gap: SIZES.small,
  },
  imageCard:{
    borderRadius: SIZES.medium,
    padding: SIZES.small,
    backgroundColor: COLORS.cardBg,
  },
  image:{
    width: 200,
    height: 200,
    borderRadius: SIZES.medium,
  },
  textContainer:{
    margin: SIZES.small,
    padding: SIZES.small,
    marginVertical: SIZES.xLarge + 6,
  },
  mainText:{
    fontFamily: FONTS.bold,
    fontSize: SIZES.xLarge + 5,
    textAlign: "center",
    color: COLORS.white,
  },
  subText:{
    fontFamily: FONTS.light,
    textAlign: "center",
    marginTop: SIZES.large,
    color: COLORS.gray,
  },
  buttonContainer:{
    position: "absolute",
    bottom: SIZES.xLarge +10,
    marginVertical: SIZES.xLarge,
  },
  button: {
    backgroundColor: COLORS.second,
    padding: SIZES.small + 4,
    width: 240,
    alignItems: "center", 
    borderRadius: SIZES.medium,
  },
  textButton: {
    color: COLORS.white,
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.large,
  }
})