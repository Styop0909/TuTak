import React from 'react';

import {
  ScrollView,
  StyleSheet,
  View,
} from 'react-native';

import { colors, spacing } from '../../theme';

import PremiumHeader from '../../components/PremiumHeader/PremiumHeader';
import BonusCard from '../../components/BonusCard/BonusCard';
import MenuCard from '../../components/MenuCard/MenuCard';
import ProductCard from '../../components/ProductCard/ProductCard';
import StatCard from '../../components/StatCard/StatCard';
import SvgIcon from '../../assets/icons/SvgIcon';

const HomeScreen = () => {

  return (

    <View style={styles.container}>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={styles.content}
      >


        <PremiumHeader/>

<BonusCard

value="1,250"

icon={
  <SvgIcon
    name="gift"
    size={22}
    color="#FFFFFF"
  />
}

/>
        <View style={styles.section}>
              <MenuCard
              title="Charging Stations"
              description="Find nearest charging stations"
              icon="map"
              />
              <MenuCard
              title="Building Materials"
              description="Premium construction products"
              icon="cart"
              />
        </View>
        <View style={styles.section}>
          <ProductCard
            title="Cement 50kg"
            description="Premium construction material"
            price="2500 ֏"
          />
        </View>
        <View style={styles.statsRow}>
          <StatCard
            title="Total Orders"
            value="24"
            subtitle="Completed orders"
          />
        </View>
      </ScrollView>
    </View>

  );
};


export default HomeScreen;



const styles = StyleSheet.create({

  container:{
    flex:1,
    backgroundColor:colors.background,
  },


  content:{
    paddingHorizontal:spacing.lg,
    paddingBottom:120,
  },


  section:{
    marginTop:spacing.lg,
    gap:spacing.md,
  },


statsRow:{
  flexDirection:'row',
  gap:spacing.md,
},


});