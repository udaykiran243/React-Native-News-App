import { StyleSheet, Text, View, SafeAreaView,FlatList } from 'react-native'
import React from 'react'
import Listitem from '@/components/Listitem';
import generateFakeNews from '@/data/fake-news';

const AllNews = ({navigation}:any) => {
    const news = generateFakeNews(5);
  return (
    <SafeAreaView>
      <FlatList
        data={news}
        keyExtractor={(item)=>item.id}
        renderItem={(iter)=><Listitem {...iter.item} navigation={navigation}/>}
      />
    </SafeAreaView>
  )
}

export default AllNews

const styles = StyleSheet.create({})