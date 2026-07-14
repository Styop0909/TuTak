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



interface StatCardProps {

  title:string;

  value:string;

  subtitle?:string;

  icon?:
  | 'chart'
  | 'zap'
  | 'gift'
  | 'map';

  onPress?:()=>void;

}



const StatCard = ({
  title,
  value,
  subtitle,
  icon='chart',
  onPress,

}:StatCardProps)=>{


return (


<TouchableOpacity

activeOpacity={0.85}

onPress={onPress}

style={styles.wrapper}

>


<View style={styles.card}>


<View style={styles.iconBox}>


<SvgIcon

name={icon}

size={22}

color="#7BA6FF"

/>


</View>




<Text style={styles.value}>

{value}

</Text>




<Text style={styles.title}>

{title}

</Text>



{
subtitle && (

<Text style={styles.subtitle}>

{subtitle}

</Text>

)

}



</View>


</TouchableOpacity>


);

};



export default StatCard;



const styles = StyleSheet.create({



wrapper:{


flex:1,


},




card:{


backgroundColor:'rgba(20,20,30,0.78)',


borderRadius:radius.xl,


padding:spacing.lg,


borderWidth:1,


borderColor:'rgba(123,166,255,0.12)',


shadowColor:'#5B8CFF',


shadowOpacity:0.15,


shadowRadius:18,


elevation:8,



minHeight:150,


},




iconBox:{


width:42,


height:42,


borderRadius:15,


backgroundColor:'rgba(91,140,255,0.15)',


alignItems:'center',


justifyContent:'center',


marginBottom:spacing.md,


},





value:{


fontSize:34,


fontWeight:'800',


letterSpacing:-1,


color:colors.text.primary,


},




title:{


marginTop:6,


fontSize:15,


fontWeight:'700',


color:colors.text.primary,


},




subtitle:{


marginTop:4,


fontSize:12,


color:colors.text.secondary,


},



});