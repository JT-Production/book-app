import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import React, { useState } from "react";
import AntDesign from "@expo/vector-icons/AntDesign";
import AppTextInput from "./AppTextInput";
import SaveButton from "./SaveButton";
import { createBook, updateBook } from "../api/NetworkInstance";
const AddBookScreen = ({ onClose, onCreateSuccess, selectedItem }) => {
  const [bookName, setBookName] = useState(selectedItem?.name_of_book ?? "");
  const [authorName, setAuthorName] = useState(selectedItem?.name_of_author ?? "");
  const [coverURL, setCoverURL] = useState(selectedItem?.cover ?? "");
  const [price, setPrice] = useState(selectedItem?.price_of_book ?? "");

  const handleCreateBook = () => {
    createBook ({
      onSuccess: () => {
        onClose();
        onCreateSuccess();
      },
      onError: (err) => console.log("Error creating book: ", err),
      body: {
        name_of_book: bookName,
        name_of_author: authorName,
        cover: coverURL,
        price_of_book: price,
      }
      
    })
  }
  const handleEditBook = () => {
    updateBook ({
      onSuccess: () => {
        onClose();
        onCreateSuccess();
      },
      onError: (err) => console.log("Error creating book: ", err),
      body: {
        name_of_book: bookName,
        name_of_author: authorName,
        cover: coverURL,
        price_of_book: price,
      },
      itemID: selectedItem.id
      
    })
  }
  return (
    <SafeAreaView style={{ marginTop: 50 }}>
      <TouchableOpacity style={styles.closeButton} onPress={onClose}>
        <AntDesign name="close" size={20} color="white" />
      </TouchableOpacity>

      <View>
        <Text style={styles.title}>Book Details</Text>
        <AppTextInput
          onChangeText={setBookName}
          placeholder="Book Title"
          value={bookName}
        />
        <AppTextInput
          onChangeText={setAuthorName}
          placeholder="Book Author"
          value={authorName}
        />
        <AppTextInput
          onChangeText={setCoverURL}
          placeholder="Cover Image URL"
          value={coverURL}
        />
        <AppTextInput
          onChangeText={setPrice}
          placeholder="Book Price"
          value={price}
          keyboardType={"numeric"}
        />
        <SaveButton onPress={selectedItem ? handleEditBook :handleCreateBook}/>
      </View>
    </SafeAreaView>
  );
};

export default AddBookScreen;

const styles = StyleSheet.create({
  closeButton: {
    backgroundColor: "red",
    padding: 5,
    borderRadius: 50,
    alignSelf: "flex-end",
    marginHorizontal: 20,
  },
  title: {
    fontSize: 24,
    fontWeight: "bold",
    textAlign: "center",
    marginBottom: 20,
  },
});
