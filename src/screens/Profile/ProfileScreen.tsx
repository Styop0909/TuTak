import React from 'react';

import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
} from 'react-native';


import {
  colors,
  spacing,
  radius,
} from '../../theme';


import SvgIcon from '../../assets/icons/SvgIcon';

import ScreenContainer from '../../components/ScreenContainer/ScreenContainer';



const ProfileScreen = ()=>{


return (

<ScreenContainer safeTop>

<ScrollView

showsVerticalScrollIndicator={false}

contentContainerStyle={styles.content}

>



<ProfileHeader />



<StatsSection />





<Text style={styles.sectionTitle}>

Settings

</Text>





<SettingItem

icon="user"

title="Account"

/>



<SettingItem

icon="bell"

title="Notifications"

/>



<SettingItem

icon="chart"

title="Statistics"

/>






<TouchableOpacity

style={styles.logout}

>


<SvgIcon

name="zap"

size={20}

color="#FF6B6B"

/>



<Text style={styles.logoutText}>

Logout

</Text>


</TouchableOpacity>





</ScrollView>


</ScreenContainer>

);

};







const ProfileHeader = ()=>{


return (

<View style={styles.profileCard}>


<View style={styles.avatar}>


<SvgIcon

name="user"

size={32}

color={colors.text.primary}

/>


</View>



<View style={styles.userInfo}>


<Text style={styles.name}>

Styop Grigoryan

</Text>



<View style={styles.badge}>


<Text style={styles.badgeText}>

PREMIUM

</Text>


</View>



<Text style={styles.email}>

styop@example.com

</Text>



</View>


</View>


);

};







const StatsSection = ()=>{


return (

<View style={styles.statsRow}>


<Stat

title="Orders"

value="24"

/>


<Stat

title="Bonus"

value="850"

/>


<Stat

title="Charging"

value="12"

/>


</View>


);

};








const Stat = ({
title,
value,
}:{
title:string;
value:string;
})=>(


<View style={styles.stat}>


<Text style={styles.statValue}>

{value}

</Text>



<Text style={styles.statTitle}>

{title}

</Text>


</View>


);









const SettingItem = ({
icon,
title,
}:{
icon:any;
title:string;
})=>(


<TouchableOpacity

style={styles.setting}

>


<View style={styles.settingIcon}>


<SvgIcon

name={icon}

size={20}

color={colors.primaryLight}

/>


</View>




<Text style={styles.settingTitle}>

{title}

</Text>





<SvgIcon

name="arrow"

size={18}

color={colors.text.tertiary}

/>


</TouchableOpacity>


);






export default ProfileScreen;







const styles = StyleSheet.create({



content:{


paddingBottom:140,


},




profileCard:{


flexDirection:'row',

alignItems:'center',


padding:spacing.lg,


borderRadius:radius.xl,


backgroundColor:'rgba(20,20,30,0.78)',


borderWidth:1,


borderColor:'rgba(123,166,255,0.15)',


},





avatar:{


width:72,


height:72,


borderRadius:36,


backgroundColor:colors.primary,


alignItems:'center',


justifyContent:'center',



shadowColor:colors.primary,


shadowOpacity:0.5,


shadowRadius:20,


elevation:10,


},





userInfo:{


marginLeft:spacing.md,


},





name:{


fontSize:20,


fontWeight:'800',


color:colors.text.primary,


},





email:{


marginTop:6,


fontSize:13,


color:colors.text.secondary,


},





badge:{


marginTop:8,


paddingHorizontal:12,


paddingVertical:5,


borderRadius:20,


backgroundColor:'rgba(91,140,255,0.15)',


alignSelf:'flex-start',


},





badgeText:{


fontSize:11,


fontWeight:'800',


color:colors.primaryLight,


},






statsRow:{


flexDirection:'row',


gap:spacing.md,


marginTop:spacing.lg,


marginBottom:spacing.xl,


},





stat:{


flex:1,


height:110,


padding:spacing.md,


borderRadius:radius.xl,


backgroundColor:'rgba(20,20,30,0.75)',


borderWidth:1,


borderColor:'rgba(123,166,255,0.12)',


justifyContent:'center',


},






statValue:{


fontSize:28,


fontWeight:'800',


color:colors.text.primary,


},





statTitle:{


marginTop:5,


fontSize:12,


color:colors.text.secondary,


},






sectionTitle:{


fontSize:18,


fontWeight:'700',


color:colors.text.primary,


marginBottom:spacing.md,


},








setting:{


height:65,


flexDirection:'row',


alignItems:'center',


paddingHorizontal:spacing.md,


marginBottom:spacing.md,


borderRadius:radius.xl,


backgroundColor:'rgba(20,20,30,0.75)',


borderWidth:1,


borderColor:'rgba(123,166,255,0.12)',


},






settingIcon:{


width:42,


height:42,


borderRadius:14,


backgroundColor:'rgba(91,140,255,0.15)',


alignItems:'center',


justifyContent:'center',


},







settingTitle:{


flex:1,


marginLeft:spacing.md,


fontSize:15,


fontWeight:'600',


color:colors.text.primary,


},






logout:{


height:60,


marginTop:spacing.lg,


borderRadius:radius.xl,


backgroundColor:'rgba(255,107,107,0.1)',


borderWidth:1,


borderColor:'rgba(255,107,107,0.25)',


flexDirection:'row',


alignItems:'center',


justifyContent:'center',


gap:10,


},






logoutText:{


color: colors.status.error,


fontSize:16,


fontWeight:'700',


},



});