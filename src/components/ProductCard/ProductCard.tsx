import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
  Image,
} from 'react-native';


import {
  colors,
  spacing,
  radius,
} from '../../theme';


import SvgIcon from '../../assets/icons/SvgIcon';



interface ProductCardProps {

  title:string;

  price:string;

  description?:string;

  image?:string;

  onPress?:()=>void;

}




const ProductCard = ({
  title,
  price,
  description,
  image,
  onPress,

}:ProductCardProps)=>{


return (

<TouchableOpacity

activeOpacity={0.85}

onPress={onPress}

style={styles.wrapper}

>


<View style={styles.card}>


<View style={styles.imageContainer}>


{
image ? (

<Image

source={{
 uri:image
}}

style={styles.image}

/>

)

:

(

<View style={styles.placeholder}>


<SvgIcon

name="cart"

size={34}

color="#7BA6FF"

/>


</View>

)

}



<View style={styles.badge}>


<Text style={styles.badgeText}>

Premium

</Text>


</View>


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




<View style={styles.bottom}>


<Text style={styles.price}>

{price}

</Text>



<View style={styles.addButton}>


<SvgIcon

name="cart"

size={18}

color="#FFFFFF"

/>


</View>



</View>



</View>


</View>


</TouchableOpacity>

);

};



export default ProductCard;



const styles = StyleSheet.create({


wrapper:{

marginBottom:spacing.lg,

},



card:{


backgroundColor:'rgba(20,20,30,0.78)',


borderRadius:radius.xl,


borderWidth:1,


borderColor:'rgba(123,166,255,0.12)',


overflow:'hidden',


shadowColor:'#5B8CFF',

shadowOpacity:0.15,

shadowRadius:20,

elevation:8,


},




imageContainer:{


height:170,


backgroundColor:'rgba(255,255,255,0.03)',


position:'relative',


},



image:{


width:'100%',

height:'100%',


},



placeholder:{


flex:1,


alignItems:'center',


justifyContent:'center',


},



badge:{


position:'absolute',


top:12,


left:12,


paddingHorizontal:12,


paddingVertical:6,


borderRadius:20,


backgroundColor:'rgba(91,140,255,0.18)',


borderWidth:1,


borderColor:'rgba(123,166,255,0.3)',


},



badgeText:{


fontSize:12,


fontWeight:'700',


color:'#7BA6FF',


},




content:{


padding:spacing.lg,


},



title:{


fontSize:18,


fontWeight:'700',


color:colors.text.primary,


},




description:{


marginTop:6,


fontSize:13,


color:colors.text.secondary,


},




bottom:{


marginTop:spacing.lg,


flexDirection:'row',


alignItems:'center',


justifyContent:'space-between',


},




price:{


fontSize:22,


fontWeight:'800',


color:'#7BA6FF',


},




addButton:{


width:40,


height:40,


borderRadius:20,


backgroundColor:'#5B8CFF',


alignItems:'center',


justifyContent:'center',


},


});