import { StyleSheet, Text, View, TouchableWithoutFeedback, Keyboard, FlatList, Animated } from 'react-native'
import React, { useEffect, useRef, useState } from 'react'
import { SafeAreaView } from 'react-native-safe-area-context'
import { COLORS, FONTS, SIZES, DATA } from '../constants'
import { NFTCard, HomeHeader, NotFoundNFT } from '../components'

const Home = () => {
  const moveSearchAnimation = useRef(new Animated.Value(0)).current;
  const searchAnimationHandler = () => {
    Animated.spring(moveSearchAnimation, {
      toValue: 1,
      stiffness: 90,
      damping: 20,
      mass: 1,
      useNativeDriver: true
    }).start();
  };
  const fadeCardAnimation = useRef(new Animated.Value(0)).current;
  const moveCardAnimation = useRef(new Animated.ValueXY({x: 25, y: 25})).current;
  const cardAnimationHandler = () => {
    Animated.parallel([
      Animated.timing(fadeCardAnimation, {
        toValue: 1,
        duration: 800,
        delay: 100,
        useNativeDriver: true
      }),
      Animated.spring(moveCardAnimation,{
        toValue: {x: 0, y: 0},
        stiffness: 90,
        delay: 100,
        damping: 20,
        mass: 1,
        useNativeDriver: true
      }),
    ]).start();
  }
  const searchHandlerFun = (value) => {
    if(value){
      const filterData = DATA.filter((nft) => nft.name.toLowerCase().includes(value.toLowerCase()));
      setNftsData(filterData)
    }else{
      setNftsData(DATA);
    }
  };
  useEffect(() => {
    cardAnimationHandler();
    searchAnimationHandler();
  }, []);
  const [nftsData, setNftsData] = useState(DATA)
  return (
    <SafeAreaView style={styles.container}>
      <TouchableWithoutFeedback onPress={() => Keyboard.dismiss()}>
        <View style={{flex: 1}}>
          <Animated.View
            style={{
              top: -300,
              transform: [{
                translateY: moveSearchAnimation.interpolate({
                  inputRange: [0, 1],
                  outputRange: [0, 300],
                })
              }],
            }}
            >
              <HomeHeader searchHandler={searchHandlerFun}/>
          </Animated.View>
          <Animated.View
            style={{
              opacity: fadeCardAnimation,
              transform: moveCardAnimation.getTranslateTransform(),
            }}
          >
            {!nftsData.length ? (
              <NotFoundNFT
                notFoundContainerStyle={styles.styleNotFoundContainer}
                notFoundTextStyle={styles.styleNotFoundText}
              />
            ) : (
              
              <FlatList
                data={nftsData}
                renderItem={({item}) => <NFTCard NFTData={item}/>}
                keyExtractor={(item) => item.id}
                keyboardDismissMode='on-drag'
                keyboardShouldPersistTaps="handled"
                showsVerticalScrollIndicator={false}
              />
            )}
          </Animated.View>
        </View>
      </TouchableWithoutFeedback>
    </SafeAreaView>
  )
}

export default Home

const styles = StyleSheet.create({
  container:{
    flex: 1,
    backgroundColor: COLORS.bg,
  },
  styleNotFoundContainer: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    paddingVertical: SIZES.xLarge,
  },
  styleNotFoundText:{
    color: COLORS.white,
    fontFamily: FONTS.bold,
    fontSize: SIZES.xLarge
  }
})