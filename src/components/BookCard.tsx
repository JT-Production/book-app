import { Image, StyleSheet, Text, TouchableOpacity, View } from 'react-native'
import React from 'react'
import MaterialIcons from '@expo/vector-icons/MaterialIcons';
import AntDesign from '@expo/vector-icons/AntDesign';

interface BookCardProps {
  title: string;
  price: string;
  authorName: string;
  imageURL: string;
  onDeleteItem?: () => void;
  onEditItem?: () => void;

}
const BookCard = ({title, price, authorName, imageURL, onDeleteItem, onEditItem}: BookCardProps) => {
  return (
    <View style={styles.container}>
      {/* Image section */}
      <Image style={styles.coverImage} source={{uri: imageURL}} />
      {/* Book Details */}
      <View style={styles.details}>
        <Text style={styles.head}>{title}</Text>
        <Text style={styles.author}>{authorName}</Text>
        <Text style={styles.price}>{price}</Text>
      </View>
      {/* Delete Book */}
      <View style={styles.deleteContainer}>
          <TouchableOpacity onPress={onDeleteItem} style={styles.circleButton} ><MaterialIcons name="delete-outline" size={20} color="red" /></TouchableOpacity>
          <TouchableOpacity style={styles.circleButton} onPress={onEditItem}>
          <AntDesign name="edit" size={18} color="blue" /></TouchableOpacity>
      </View>
    </View>
  )
}

export default BookCard

const styles = StyleSheet.create({
  container:{
    flexDirection:"row",
    backgroundColor:"#fff",
    borderRadius:10,
    padding:10,
    shadowColor:"#000",
    shadowOffset: {width:0, height:2},
    shadowOpacity: .1,
    shadowRadius:4,
    elevation:3,
    margin:10,
    
  },
  coverImage: {
    height:100,
    width:"25%",
    resizeMode: "stretch"
  },
  details: {
    flex:1,
    marginHorizontal:10,
    marginTop:10,
  },
  head: {
    fontSize:16,
    fontWeight:'bold',
  },
  author:{
    fontSize:14,
    color:"#888",
    marginVertical: 3

  },
  price: {
    fontSize:16,
    fontWeight:"bold",
    color:"#24a"
  },
  deleteContainer: {
    flexDirection:"row",
    alignItems: "center"
  },
  circleButton: {
    height:30,
    width:30,
    borderRadius:15,
    backgroundColor:'#eee',
    justifyContent:"center",
    alignItems:"center",
    marginStart:10
  }
})