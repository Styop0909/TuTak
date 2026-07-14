import React from 'react';

import {
  View,
  Text,
  StyleSheet,
} from 'react-native';

import { BlurView } from 'expo-blur';

import {
  colors,
  spacing,
  radius,
} from '../../theme';



interface BonusCardProps {

  value:string;

  icon?:React.ReactNode;

}



const BonusCard = ({
  value,
  icon,
}:BonusCardProps)=>{


return (

<View style={styles.wrapper}>


<BlurView

intensity={40}

tint="dark"

style={styles.card}

>


<View style={styles.header}>


<View style={styles.iconBox}>

{icon}

</View>


<Text style={styles.title}>
TOTAL BONUS BALANCE
</Text>


</View>




<Text style={styles.value}>
{value}
</Text>




<View style={styles.stats}>


<View style={styles.statItem}>


<Text style={styles.percent}>
2%
</Text>


<Text style={styles.label}>
Immediate
</Text>


</View>



<View style={styles.divider}/>



<View style={styles.statItem}>


<Text style={styles.percent}>
3%
</Text>


<Text style={styles.label}>
Frozen (6 months)
</Text>


</View>



</View>



</BlurView>


</View>

);


};


export default BonusCard;



const styles = StyleSheet.create({


wrapper:{


borderRadius:radius.xl,


overflow:'hidden',


marginTop:spacing.md,


},



card:{
  padding:spacing.lg,

  backgroundColor:'rgba(20,20,35,0.75)',

  borderRadius:radius.xl,

  borderWidth:1,

  borderColor:'rgba(123,166,255,0.18)',

  shadowColor:'#5B8CFF',

  shadowOpacity:0.25,

  shadowRadius:25,

  elevation:10,
},




header:{


flexDirection:'row',


alignItems:'center',


},




iconBox:{

  width:44,
  height:44,

  borderRadius:22,

  backgroundColor:'rgba(91,140,255,0.18)',

  borderWidth:1,

  borderColor:'rgba(123,166,255,0.35)',

  alignItems:'center',

  justifyContent:'center',

  marginRight:spacing.md,

},




title:{

fontSize:13,

fontWeight:'700',

letterSpacing:1.2,

color:'#A8BFFF',

},




value:{


marginTop:spacing.lg,


fontSize:44,


fontWeight:'800',


letterSpacing:-1.5,


color:colors.text.primary,


},




stats:{


marginTop:spacing.lg,


flexDirection:'row',


alignItems:'center',


},




statItem:{


flex:1,


},




percent:{


fontSize:20,


fontWeight:'700',


color:colors.text.primary,


},




label:{


marginTop:4,


fontSize:13,


color:colors.text.secondary,


},




divider:{


height:35,


width:1,


backgroundColor:'rgba(255,255,255,0.15)',


marginHorizontal:spacing.md,


},



});