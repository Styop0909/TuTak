import React from 'react';

import {
  View,
  StyleSheet,
} from 'react-native';


import {
  createBottomTabNavigator
} from '@react-navigation/bottom-tabs';


import {
  BlurView
} from 'expo-blur';


import SvgIcon from '../assets/icons/SvgIcon';


import HomeScreen from '../screens/Home/HomeScreen';
import StationsScreen from '../screens/Stations/StationsScreen';
import CartScreen from '../screens/Cart/CartScreen';
import ProfileScreen from '../screens/Profile/ProfileScreen';


const Tab = createBottomTabNavigator();



const BottomTabs = () => {


return (

<Tab.Navigator


screenOptions={({route}) => ({


headerShown:false,


tabBarShowLabel:true,



tabBarStyle:{


position:'absolute',


bottom:20,


left:20,


right:20,


height:72,


borderRadius:28,


backgroundColor:'transparent',


borderTopWidth:0,


elevation:0,


paddingBottom:8,


},




tabBarBackground:()=>(
<View style={styles.blurWrapper}>

<BlurView

intensity={80}

tint="dark"

style={styles.blur}

/>

</View>
),





tabBarActiveTintColor:'#7BA6FF',


tabBarInactiveTintColor:'#636366',




tabBarLabelStyle:{


fontSize:11,


fontWeight:'600',


marginBottom:4,


},





tabBarIcon:({focused,color})=>{


let icon:
'user'
|'map'
|'cart'
|'chart';



switch(route.name){


case 'Home':

icon='chart';

break;



case 'Stations':

icon='map';

break;



case 'Cart':

icon='cart';

break;



case 'Profile':

icon='user';

break;



default:

icon='chart';

}




return (

<View

style={[

styles.iconBox,


focused && styles.activeIcon

]}

>


<SvgIcon

name={icon}

size={22}

color={color}

/>


</View>


);


},



})}


>




<Tab.Screen

name="Home"

component={HomeScreen}

/>



<Tab.Screen

name="Stations"

component={StationsScreen}

/>



<Tab.Screen

name="Cart"

component={CartScreen}

/>



<Tab.Screen

name="Profile"

component={ProfileScreen}

/>



</Tab.Navigator>


);

};



export default BottomTabs;





const styles = StyleSheet.create({



blurWrapper:{


flex:1,


borderRadius:28,


overflow:'hidden',


borderWidth:1,


borderColor:'rgba(255,255,255,0.12)',


},




blur:{


flex:1,


backgroundColor:'rgba(15,15,25,0.75)',


},





iconBox:{


width:40,


height:40,


borderRadius:20,


alignItems:'center',


justifyContent:'center',


},





activeIcon:{


backgroundColor:'rgba(91,140,255,0.18)',



shadowColor:'#5B8CFF',


shadowOpacity:0.7,


shadowRadius:16,


elevation:10,


},


});