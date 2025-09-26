import { NavigationProp, useNavigation } from '@react-navigation/native';
import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Header from '../components/Header';
import VerticalFoodCard from '../components/VerticalFoodCard';
import { COLORS } from '../constants';
import { discountFoods } from '../data';
import { useTheme } from '../theme/ThemeProvider';

const DiscountFoods = () => {
  const { colors, dark } = useTheme();
  const navigation = useNavigation<NavigationProp<any>>();

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="Discount guaranteed!👌" />
        <ScrollView
          showsVerticalScrollIndicator={false}
          style={styles.scrollView}>
          <FlatList
            data={discountFoods}
            keyExtractor={item => item.id}
            numColumns={2}
            columnWrapperStyle={{ gap: 16 }}
            showsVerticalScrollIndicator={false}
            renderItem={({ item }) => {
              return (
                <VerticalFoodCard
                  name={item.name}
                  image={item.image}
                  distance={item.distance}
                  price={item.price}
                  fee={item.fee}
                  rating={item.rating}
                  numReviews={item.numReviews}
                  onPress={() => navigation.navigate("fooddetails")}
                />
              )
            }}
          />
        </ScrollView>
      </View>
    </SafeAreaView>
  )
};

const styles = StyleSheet.create({
  area: {
    flex: 1,
    backgroundColor: COLORS.white
  },
  container: {
    flex: 1,
    backgroundColor: COLORS.white,
    padding: 16
  },
  scrollView: {
    marginVertical: 16
  }
})

export default DiscountFoods