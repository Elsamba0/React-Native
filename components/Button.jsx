import {TouchableOpacity ,Text } from 'react-native'
import React from 'react'

const Button = ({pressHandler, Icon, styleText, title, styleButton}) => {
  const RenderContentIconOrText = () => {
    if(!Icon){
      return <Text style={styleText}>{title && title}</Text>;
    }else{
      return Icon
    }
  };
  return (
    <TouchableOpacity 
      style={styleButton} 
      onPress={pressHandler && pressHandler}
    >
      < RenderContentIconOrText/>
    </TouchableOpacity>
  )
}

export default Button