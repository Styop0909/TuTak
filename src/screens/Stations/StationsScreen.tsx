import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
} from 'react-native';


import MapView, {
  Marker,
} from 'react-native-maps';



import {
  colors,
  spacing,
  radius,
} from '../../theme';


import ScreenContainer from '../../components/ScreenContainer/ScreenContainer';

import PremiumHeader from '../../components/PremiumHeader/PremiumHeader';

import StationCard from '../../components/StationCard/StationCard';

import SvgIcon from '../../assets/icons/SvgIcon';




const StationsScreen = ()=>{


return (

<ScreenContainer>


<ScrollView

showsVerticalScrollIndicator={false}

contentContainerStyle={styles.content}

>



<PremiumHeader/>





<View style={styles.mapCard}>


<MapView


style={styles.map}



initialRegion={{

latitude:40.1772,

longitude:44.5035,

latitudeDelta:0.05,

longitudeDelta:0.05,

}}



showsUserLocation



showsMyLocationButton={false}



>



<Marker


coordinate={{

latitude:40.1805,

longitude:44.5146,

}}



>



<View style={styles.marker}>


<SvgIcon

name="zap"

size={20}

color={colors.text.primary}

/>


</View>



</Marker>






<Marker


coordinate={{

latitude:40.1745,

longitude:44.4950,

}}



>



<View style={styles.marker}>


<SvgIcon

name="zap"

size={20}

color={colors.text.primary}

/>


</View>



</Marker>





</MapView>



<View style={styles.mapBadge}>


<SvgIcon

name="map"

size={18}

color={colors.primaryLight}

/>



<Text style={styles.mapBadgeText}>

3 Stations Nearby

</Text>



</View>



</View>







<Text style={styles.sectionTitle}>

Nearby Stations

</Text>







<StationCard

name="Downtown Charging Hub"

distance="2.4 km away"

chargers="12 Fast Chargers"

/>





<StationCard

name="Northern EV Station"

distance="4.8 km away"

chargers="8 Chargers"

/>





<StationCard

name="City Mall Charging"

distance="6.1 km away"

chargers="16 Chargers"

/>





</ScrollView>


</ScreenContainer>


);

};



export default StationsScreen;






const styles = StyleSheet.create({
content:{
paddingBottom:140,
},

mapCard:{
  height:260,

  borderRadius:radius.xl,

  overflow:'hidden',

  marginBottom:spacing.xl,

  marginTop:spacing.lg,

  borderWidth:1,

  borderColor:'rgba(123,166,255,0.15)',
},

map:{
flex:1,

},

marker:{


width:44,


height:44,


borderRadius:22,


backgroundColor:colors.primary,


alignItems:'center',


justifyContent:'center',



borderWidth:3,


borderColor:'#FFFFFF',



shadowColor:colors.primary,


shadowOpacity:0.7,


shadowRadius:15,


elevation:10,


},






mapBadge:{


position:'absolute',


top:16,


left:16,


right:16,


height:45,


borderRadius:22,


backgroundColor:'rgba(10,10,15,0.75)',


borderWidth:1,


borderColor:'rgba(255,255,255,0.1)',


flexDirection:'row',


alignItems:'center',


justifyContent:'center',


gap:8,


},






mapBadgeText:{


fontSize:14,


fontWeight:'700',


color:colors.text.primary,


},






sectionTitle:{


fontSize:20,


fontWeight:'800',


color:colors.text.primary,


marginBottom:spacing.md,


},



});