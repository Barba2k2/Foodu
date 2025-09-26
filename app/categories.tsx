import React from 'react';
import { FlatList, StyleSheet, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { ScrollView } from 'react-native-virtualized-view';
import Category from '../components/Category';
import Header from '../components/Header';
import { COLORS } from '../constants';
import { categories } from '../data';
import { useTheme } from '../theme/ThemeProvider';

const Categories = () => {
  const { colors, dark } = useTheme();

  return (
    <SafeAreaView style={[styles.area, { backgroundColor: colors.background }]}>
      <View style={[styles.container, { backgroundColor: colors.background }]}>
        <Header title="More Category" />
        <ScrollView style={styles.scrollView}>
          <FlatList
            data={categories}
            keyExtractor={(item, index) => index.toString()}
            horizontal={false}
            numColumns={4} // Render two items per row
            renderItem={({ item, index }) => (
              <Category
                name={item.name}
                icon={item.icon}
                backgroundColor={dark ? COLORS.dark2 : COLORS.white}
              />
            )}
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
    marginVertical: 22
  }
})

export default Categories