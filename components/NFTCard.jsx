import { StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import { COLORS, SIZES } from '../constants'
import { SafeAreaView } from 'react-native-safe-area-context'
import { NFTImage,  NFTAvatar, NFTTitle, NFTInfo} from "./index"
const NFTCard = ({ NFTData }) => {

  return (
    <SafeAreaView style={styles.container}>
      <TouchableOpacity >
        <NFTImage 
          image={NFTData.image} 
          imageStyle={styles.imageStyle}
        />
      </TouchableOpacity>
      <View style={styles.cardTop}>
        <NFTAvatar 
          avatars={NFTData.avatars}
        />
      </View>
      <View style={styles.cardButtom}>
        <NFTTitle
          _name={NFTData.name}
          creator={NFTData.creator}
          date={NFTData.date}
        />
        <View style={{marginTop: SIZES.small + 5}}>
          <NFTInfo
            comments={NFTData.comments}
            views={NFTData.views}
            price={NFTData.price}
            love
          />
        </View>
      </View>
    </SafeAreaView>
  )
}

export default NFTCard

const styles = StyleSheet.create({
  container: {
    backgroundColor: COLORS.cardBg,
    borderRadius: SIZES.small,
    marginBottom: SIZES.xLarge,
    marginVertical: SIZES.small - 5,
    margin: 14,
    padding: 15
  },
  cardTop: {
    width: "100%",
    paddingHorizontal: SIZES.medium,
    marginTop: -30,
    flexDirection: "row",
    justifyContent: "space-between"
  },
  cardButtom: {
    width: '100%',
    padding: SIZES.medium,
  },
  imageStyle: {
    width: "100%",
    height: 300,
    borderRadius: 30,
  }
})