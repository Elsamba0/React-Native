import { StyleSheet, Text, View } from 'react-native'
import React from 'react'

const NotFoundNFT = ({notFoundContainerStyle, notFoundTextStyle}) => {
  return (
    <View style={notFoundContainerStyle}>
      <Text style={notFoundTextStyle}>
        Opps ...!
      </Text>
      <Text style={notFoundTextStyle}>
        Not found the NFT
      </Text>
    </View>
  )
}

export default NotFoundNFT

const styles = StyleSheet.create({})