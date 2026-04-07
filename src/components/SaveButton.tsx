import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import React from "react";

const SaveButton = ({onPress}) => {
  return (
    <TouchableOpacity style={styles.saveButton} onPress={onPress}>
      <Text style={{ fontSize: 16, color: "white", fontWeight: "bold" }}>
        Save
      </Text>
    </TouchableOpacity>
  );
};

export default SaveButton;

const styles = StyleSheet.create({
  saveButton: {
    backgroundColor: "blue",
    padding: 15,
    borderRadius: 10,
    alignItems: "center",
    marginHorizontal: 20,
  },
});
