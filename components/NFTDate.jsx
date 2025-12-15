import { StyleSheet, Text, View } from 'react-native'
import React from 'react'
import { COLORS, FONTS, SIZES } from '../constants'

const NFTDate = ({date}) => {
  return (
    <View>
      <Text style={styles.textDate}>
        {date}
      </Text>
    </View>
  )
}

export default NFTDate

const styles = StyleSheet.create({
  textDate: {
    fontFamily: FONTS.semiBold,
    fontSize: SIZES.large - 1,
    color: COLORS.gray,
  },
})