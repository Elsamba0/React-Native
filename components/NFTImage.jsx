import { StyleSheet, Text, View, Image } from 'react-native'
import React from 'react'

const NFTImage = ({image, imageStyle}) => {
  return (
    <View style={styles.container}>
      <Image source={image} style={imageStyle}/>
    </View>
  )
}

export default NFTImage

const styles = StyleSheet.create({
  container: {
    width: "100%",
    position: "relative",
  }
})