import { FlatList, Modal, StyleSheet, Text, View } from "react-native";
import React, { useEffect, useState } from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import BookCard from "../components/BookCard";
import {
  getListOfBooks,
  deletListByID,
  updateBook,
} from "../api/NetworkInstance";
import AddButton from "../components/AddButton";
import AddBookScreen from "../components/AddBookScreen";

interface Book {
  id: string;
  name_of_book: string;
  name_of_author: string;
  price_of_book: string;
  cover: string;
}
const HomeScreen = () => {
  const [bookList, setBookList] = useState<Book[]>([]);
  const [isModalVisible, setIsModalVisible] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const getListOfBooksFN = () => {
    getListOfBooks({
      onSuccess: (data) => setBookList(data),
      onError: (err) => console.log("Error fetching books: ", err),
    });
  };
  useEffect(() => {
    getListOfBooksFN();
  }, []);

  const handleDeleteItem = (id: string) => {
    deletListByID({
      onSuccess: () => {
        getListOfBooksFN();
      },
      onError: (err) => console.log("Error deleting book: ", err),
      itemID: id,
    });
  };

  const handleEditItem = (item) => {
    setIsModalVisible(true);
    setSelectedItem(item);
  };

  return (
    <SafeAreaView style={styles.container}>
      <FlatList
        data={bookList}
        renderItem={({ item }) => (
          <BookCard
            title={item.name_of_book}
            price={item.price_of_book}
            authorName={item.name_of_author}
            onDeleteItem={() => handleDeleteItem(item.id)}
            imageURL={item.cover}
            onEditItem={() => handleEditItem(item)}
          />
        )}
        keyExtractor={(item) => item.id}
      />

      <AddButton
        onPress={() => {
          (setIsModalVisible(true), setSelectedItem(null));
        }}
      />
      <Modal visible={isModalVisible} animationType="slide">
        <AddBookScreen
          onClose={() => setIsModalVisible(false)}
          selectedItem={selectedItem}
          onCreateSuccess={getListOfBooksFN}
        />
      </Modal>
    </SafeAreaView>
  );
};

export default HomeScreen;

const styles = StyleSheet.create({
  container: {
    backgroundColor: "white",
    flex: 1,
  },
});
