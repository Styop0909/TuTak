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



interface MenuCardProps {

  title:string;

  description?:string;

  icon?:
  | 'zap'
  | 'map'
  | 'cart';

  onPress?:()=>void;

}




const MenuCard = ({
  title,
  description,
  icon='zap',
  onPress,
}:MenuCardProps)=>{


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

size={24}

color="#7BA6FF"

/>


</View>




<View style={styles.content}>


<Text style={styles.title}>

{title}

</Text>



{
description && (

<Text style={styles.description}>

{description}

</Text>

)

}


</View>




<View style={styles.arrow}>


<SvgIcon

name="arrow"

size={18}

color="#8E8E93"

/>


</View>



</View>


</TouchableOpacity>


);

};



export default MenuCard;



const styles = StyleSheet.create({


wrapper:{

marginBottom:spacing.md,

},



card:{


height:90,


flexDirection:'row',


alignItems:'center',


paddingHorizontal:spacing.lg,


backgroundColor:'rgba(20,20,30,0.75)',


borderRadius:radius.xl,


borderWidth:1,


borderColor:'rgba(123,166,255,0.12)',


shadowColor:'#5B8CFF',

shadowOpacity:0.15,

shadowRadius:20,

elevation:8,


},



iconBox:{


width:52,

height:52,


borderRadius:18,


backgroundColor:'rgba(91,140,255,0.14)',


borderWidth:1,


borderColor:'rgba(123,166,255,0.25)',


alignItems:'center',


justifyContent:'center',


},




content:{


flex:1,


marginLeft:spacing.md,


},



title:{


fontSize:16,


fontWeight:'700',


color:colors.text.primary,


},



description:{


marginTop:5,


fontSize:13,


color:colors.text.secondary,


},




arrow:{


opacity:0.8,


},



});