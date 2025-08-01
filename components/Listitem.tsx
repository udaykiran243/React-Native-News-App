import { StyleSheet, Text, View, Button} from 'react-native'
import {Card} from 'react-native-paper'
import React from 'react'
import { AppScreens } from '@/utils/constants'

const Listitem = (props: any) => {
  const { navigation } = props;
  const onPressScreen = () => {
      navigation.navigate(AppScreens.NewsList, {
        id: props.id,
        title: props.title,
        image: props.image,
        content: props.content,
        author: props.author,
        date: props.date
      });
  }

  return (
    <Card onPress={onPressScreen} style={styles.card}>
    <Card.Cover source={{ uri: props.image }} />
    <Card.Title title={props.title}/>
    <Card.Content>
        <Text>{new Date(props.date).toLocaleDateString()}</Text>
        <Text>{props.author}</Text>
        <Text>{props.content}</Text>
    </Card.Content>
  </Card>
  )
}

export default Listitem

const styles = StyleSheet.create({
    card:{
        margin: 5,
        padding:5,
    }
})