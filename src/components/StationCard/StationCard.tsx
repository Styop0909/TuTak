import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import {
  colors,
  spacing,
  radius,
} from '../../theme';

import SvgIcon from '../../assets/icons/SvgIcon';


interface StationCardProps {

  name:string;

  distance:string;

  chargers:string;

  onPress?:()=>void;

}


const StationCard = ({
  name,
  distance,
  chargers,
  onPress,
}:StationCardProps)=>{


return (

<TouchableOpacity
activeOpacity={0.85}
onPress={onPress}
style={styles.container}
>


<View style={styles.iconBox}>

<SvgIcon
name="zap"
size={24}
color={colors.primaryLight}
/>

</View>



<View style={styles.content}>


<Text style={styles.name}>
{name}
</Text>


<Text style={styles.info}>
{distance} • {chargers}
</Text>


</View>



<View style={styles.arrow}>

<SvgIcon
name="map"
size={20}
color={colors.text.secondary}
/>

</View>



</TouchableOpacity>

);

};


export default StationCard;



const styles = StyleSheet.create({

container:{


flexDirection:'row',

alignItems:'center',

padding:spacing.lg,

borderRadius:radius.xl,

backgroundColor:colors.card.background,

borderWidth:1,

borderColor:colors.card.border,

marginBottom:spacing.md,


},



iconBox:{


width:52,

height:52,

borderRadius:16,

alignItems:'center',

justifyContent:'center',

backgroundColor:'rgba(91,140,255,0.15)',


},



content:{


flex:1,

marginLeft:spacing.md,


},



name:{


fontSize:16,

fontWeight:'700',

color:colors.text.primary,


},



info:{


marginTop:6,

fontSize:13,

color:colors.text.secondary,


},



arrow:{


width:40,

height:40,

borderRadius:20,

backgroundColor:colors.glass.light,

alignItems:'center',

justifyContent:'center',


},


});