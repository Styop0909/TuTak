import React from 'react';

import {
  View,
  StyleSheet,
  ViewProps,
} from 'react-native';

import {
  useSafeAreaInsets,
} from 'react-native-safe-area-context';

import {
  colors,
  spacing,
} from '../../theme';



interface ScreenContainerProps extends ViewProps {

  children: React.ReactNode;

  safeTop?: boolean;

}



const ScreenContainer = ({
  children,
  style,
  safeTop = false,
  ...props
}: ScreenContainerProps)=>{


const insets = useSafeAreaInsets();



return (

<View

style={[

styles.container,


{
paddingTop: safeTop ? insets.top : 0,
},


style

]}

{...props}

>

{children}

</View>

);

};



export default ScreenContainer;




const styles = StyleSheet.create({

container:{

flex:1,

backgroundColor:colors.background,

paddingHorizontal:spacing.lg,

},

});