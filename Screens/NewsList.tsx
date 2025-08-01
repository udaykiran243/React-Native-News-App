import { Image, SafeAreaView, StyleSheet, Text, View,  } from 'react-native'
import React, { useEffect } from 'react'
import { Card } from 'react-native-paper'
import { HeaderTitle } from '@react-navigation/elements';

const NewsList = ({navigation,route}:any) => {
  const { image, author, title, content, date } = route.params || {};

  useEffect(() => {
    navigation.setOptions({ title: title });
  }, [title]);

  return (
    <SafeAreaView>
      <Card style={styles.card}>
          <Card.Cover source={{ uri:image }} />
          <Card.Title title={title}/>
          <Card.Content>
              <Text>{new Date(date).toLocaleDateString()}</Text>
              <Text>{author}</Text>
              <Text>{content}</Text>
          </Card.Content>
        </Card>
    </SafeAreaView>
  )
}

export default NewsList

const styles = StyleSheet.create({
  card:{
        margin: 5,
        padding:5,
    },
  image:{
    width:'auto',
    height:200,
    borderColor:'red',
    boxShadow: '0 4px 8px rgba(0,0,0,0.2)',
    borderWidth: 1,
    borderRadius: 10,
    margin: 10,
  },
})