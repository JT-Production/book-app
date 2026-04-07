import axios from "axios";
import { Alert } from "react-native";

 const endpointURL = "https://69c4edf78a5b6e2dec2b6a24.mockapi.io/books";

  //FETCH DATA CONSTANT
  export const getListOfBooks = async ({onSuccess, onError}) => {
    try {
      const response = await axios.get(endpointURL);
      console.log(JSON.stringify(response.data, null, 3));
    //   setBookList(response.data);
    onSuccess && onSuccess(response.data)
    } catch (err) {
      onError && onError(err)
      console.log("An error occured: ", err);
    }
  };

  export const getListByID = async ({onSuccess, onError}) => {
    try {
      const response = await axios.get(`${endpointURL}/8`);
      console.log(JSON.stringify(response.data, null, 3))
      onSuccess && onSuccess(response.data);
    } catch (err) {
      onError && onError(err)
      console.log("An err occured: ", err);
    }
  };

  export const deletListByID = async ({onSuccess, onError, itemID}) => {
    try{
      const response = await axios.delete(`${endpointURL}/${itemID}`)
      console.log(JSON.stringify(response.data,null,3));
      Alert.alert("Book Successfully deleted")
      onSuccess && onSuccess(response.data)

    } catch(err) {
      onError && onError(err)
      console.log("Error:", err);
      
    }
    
  }

  // const body = {
  //     name_of_author: "Joey",
  //     cover: "https://d1csarkz8obe9u.cloudfront.net/posterpreviews/contemporary-fiction-night-time-book-cover-design-template-1be47835c3058eb42211574e0c4ed8bf_screen.jpg?ts=1734004864",
  //     price_of_book: '2500.00',
  //     email_of_seller:"any@example.com"
  //   }

  export const createBook = async ({onSuccess, onError, body}) =>{
    try {
      const response = await axios.post(endpointURL, body)
      Alert.alert("Book Created Successfully")
      // getListOfBooks()
      onSuccess && onSuccess(response.data)
      
    } catch (error) {
      onError && onError(err)
      console.log(error);
      
    }
  }

  export const updateBook = async({onSuccess, onError,body, itemID})=> {
    try {
      const response = await axios.put(`${endpointURL}/${itemID}`, body)
      Alert.alert("Book Updated Successfully")
      // getListOfBooks()
      onSuccess && onSuccess(response.data)
    } catch (error) {
      onError && onError(err)
      console.log(error);
      
    }
  }