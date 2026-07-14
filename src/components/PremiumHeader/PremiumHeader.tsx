import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  TouchableOpacity,
} from 'react-native';

import { BlurView } from 'expo-blur';

import {
  LinearGradient,
} from 'expo-linear-gradient';

import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  colors,
  spacing,
  radius,
} from '../../theme';

import SvgIcon from '../../assets/icons/SvgIcon';



const PremiumHeader = () => {


  const insets = useSafeAreaInsets();


  return (

    <View
      style={[
        styles.wrapper,
        {
          paddingTop: insets.top + 10,
        }
      ]}
    >


      <BlurView

        intensity={70}

        tint="dark"

        style={styles.container}

      >



        <View style={styles.left}>


          <LinearGradient

            colors={[
              colors.gradient.start,
              colors.gradient.end,
            ]}

            style={styles.avatar}

          >


            <SvgIcon

              name="user"

              size={24}

              color="#FFFFFF"

            />


          </LinearGradient>



          <View>


            <Text style={styles.title}>

              Hello, Styop

            </Text>



            <Text style={styles.subtitle}>

              Welcome back to TuTak

            </Text>


          </View>


        </View>




        <TouchableOpacity

          activeOpacity={0.8}

          style={styles.iconButton}

        >


          <SvgIcon

            name="bell"

            size={22}

            color="#FFFFFF"

          />


        </TouchableOpacity>



      </BlurView>


    </View>


  );

};



export default PremiumHeader;



const styles = StyleSheet.create({


wrapper:{
  width:'100%',
},
container:{

  width:'100%',

  height:82,

  borderRadius:radius.xl,

  overflow:'hidden',

  backgroundColor:'rgba(20,20,26,0.75)',

  borderWidth:1,

  borderColor:'rgba(255,255,255,0.08)',


  flexDirection:'row',

  alignItems:'center',

  justifyContent:'space-between',


  paddingHorizontal:20,

},




left:{


  flexDirection:'row',


  alignItems:'center',


},




avatar:{


  width:52,


  height:52,


  borderRadius:26,


  alignItems:'center',


  justifyContent:'center',


  marginRight:14,


},




title:{


  color:colors.text.primary,


  fontSize:21,


  fontWeight:'700',


  letterSpacing:-0.4,


},




subtitle:{


  marginTop:4,


  color:colors.text.secondary,


  fontSize:13,


},




iconButton:{


  width:46,


  height:46,


  borderRadius:23,


  backgroundColor:'rgba(255,255,255,0.08)',


  alignItems:'center',


  justifyContent:'center',



  borderWidth:1,


  borderColor:'rgba(255,255,255,0.08)',


},



});