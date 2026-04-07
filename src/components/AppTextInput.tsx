import { StyleSheet, Text, TextInput, View } from 'react-native'
import React from 'react'

const AppTextInput = ({value,onChangeText,placeholder,keyboardType,otherProps}) => {
  return (
    <View>

      <TextInput 
        style={styles.textInput}
        value={value}
        onChangeText={onChangeText}
        placeholder={placeholder}
        keyboardType={keyboardType}
        {...otherProps}
      />
    </View>
  )
}

export default AppTextInput

const styles = StyleSheet.create({
    textInput:{
        borderWidth:1,
        borderColor:"#dcdcdc",
        backgroundColor:"#f4f4f4",
         padding:10,
        height:50,
        marginHorizontal:20,
        borderRadius:10,
        marginBottom:20
        }
})