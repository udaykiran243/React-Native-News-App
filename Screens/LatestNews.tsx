import { SafeAreaView, StyleSheet, Text, View } from 'react-native'
import React from 'react'
import generateFakeNews from '@/data/fake-news'
import { FlatList } from 'react-native-gesture-handler'
import Listitem from '@/components/Listitem'

const LatestNews = ({navigation}:any) => {
  const news = generateFakeNews(5)
  console.log(news);
  
  return (
    <SafeAreaView>
      <FlatList
        data={news}
        keyExtractor={(item)=>item.id}
        renderItem={(iter)=><Listitem {...iter.item} navigation = {navigation}/>}
      />
    </SafeAreaView>
  )
}

export default LatestNews

const styles = StyleSheet.create({})