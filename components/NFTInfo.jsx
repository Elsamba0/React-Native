import { StyleSheet, Text, View } from 'react-native'
import React, { useEffect, useState } from 'react'
import { COLORS, FONTS, SIZES } from '../constants'
import Button from "./Button"
import { Feather, MaterialCommunityIcons, Foundation, AntDesign, Entypo } from "@expo/vector-icons"
const NFTInfo = ({comments, views, price, love}) => {
  const [useHaert, setHeart] = useState(false)
  const heartLoveToggle = () => {
    setHeart(useHaert => !useHaert)
  }
  return (
    <View style={styles.container}>
      <View style={styles.wrapper}>
        <Feather name='eye' size={15} color="white"/>
        <Text style={styles.text}>{views}</Text>
      </View>
      <View style={styles.wrapper}>
      <MaterialCommunityIcons name="comment-text-outline" size={15} color="white" />
        <Text style={styles.text}>{comments}</Text>
      </View>
      <View style={styles.wrapper}>
      <Foundation name="price-tag" size={15} color="white" />
        <Text style={styles.text}>{price}</Text>
      </View>
      
      {useHaert ? (
          <Button
          Icon={<Entypo name="heart-outlined" size={15} color={COLORS.second} />}
          styleButton={styles.btnHeart}
          pressHandler={heartLoveToggle}
          />
        ) : (
          <Button
            Icon={<AntDesign name="heart" size={15} color={COLORS.second}/>}
            styleButton={styles.btnHeart}
            pressHandler={heartLoveToggle}
          />
        ) 
      }
    </View>
  )
}

export default NFTInfo

const styles = StyleSheet.create({
  container: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap:5,
  },
  wrapper:{
    flexDirection: "row",
    alignContent: "center",
    justifyContent: "center",
    backgroundColor: COLORS.second,
    width: 80,
    borderRadius: SIZES.xLarge,
    paddingVertical:3,
    gap: 5,
  },
  text:{
    fontFamily: FONTS.medium,
    fontSize: SIZES.medium,
    color: COLORS.white,
  },
  btnHeart:{
    backgroundColor: COLORS.bg,
    padding: 5,
    borderRadius:20,
    borderWidth: 1,
    borderColor: COLORS.second,
  },
})