import React from 'react';

import Svg, {
  Path,
  Circle,
  Rect,
} from 'react-native-svg';



interface SvgIconProps {

  name:
  | 'user'
  | 'bell'
  | 'zap'
  | 'gift'
  | 'chart'
  | 'map'
  | 'cart'
  | 'star'
  | 'wallet'
  | 'building'
  | 'location'
  | 'package'
  | 'check'
  | 'arrow'
  | 'home';


  size?: number;

  color?: string;

}



const SvgIcon = ({
  name,
  size = 24,
  color = '#FFFFFF',
}:SvgIconProps)=>{


const icons = {


user:(

<>
<Circle
cx="12"
cy="8"
r="4"
stroke={color}
strokeWidth="2"
/>

<Path
d="M4 20c0-4 3.5-6 8-6s8 2 8 6"
stroke={color}
strokeWidth="2"
strokeLinecap="round"
/>
</>

),



bell:(

<Path
d="
M18 8
a6 6 0 0 0-12 0
c0 7-3 7-3 9h18
c0-2-3-2-3-9
M10 21h4
"
stroke={color}
strokeWidth="2"
strokeLinecap="round"
strokeLinejoin="round"
/>

),



zap:(

<Path
d="
M13 2L3 14h9l-1 8 10-12h-9z
"
fill={color}
/>

),



gift:(

<Path
d="
M20 12v10H4V12
M2 7h20v5H2
M12 22V7
M12 7H8a2 2 0 1 1 0-4c2 0 4 4 4 4
M12 7h4a2 2 0 1 0 0-4c-2 0-4 4-4 4
"
stroke={color}
strokeWidth="2"
strokeLinejoin="round"
/>

),



star:(

<Path
d="
M12 2l3.09 6.26L22 9.27l-5 4.87
1.18 6.88L12 17.77
5.82 21
7 14.14
2 9.27
8.91 8.26z
"
fill={color}
/>

),



wallet:(

<Path

d="
M20 7H5
a2 2 0 0 0-2 2v10
a2 2 0 0 0 2 2h15
v-14z
M16 13h5
"

stroke={color}

strokeWidth="2"

strokeLinecap="round"

/>

),



building:(

<Path

d="
M4 21V4
h10v17
M14 9h6v12
M8 8h2
M8 12h2
M8 16h2
"

stroke={color}

strokeWidth="2"

strokeLinecap="round"

/>

),



location:(

<>

<Path

d="
M12 21s7-6 7-12a7 7 0 1 0-14 0c0 6 7 12 7 12
"

stroke={color}

strokeWidth="2"

/>


<Circle

cx="12"

cy="9"

r="2"

stroke={color}

strokeWidth="2"

/>

</>

),



package:(

<>

<Path

d="
M21 16V8
l-9-5-9 5v8l9 5 9-5z
"

stroke={color}

strokeWidth="2"

/>

<Path

d="
M3 8l9 5 9-5
M12 13v10
"

stroke={color}

strokeWidth="2"

/>

</>

),



chart:(

<Path

d="
M4 19V5
M10 19V10
M16 19V3
M22 19H2
"

stroke={color}

strokeWidth="2"
strokeLinecap="round"

/>

),



map:(

<Path

d="
M3 6l6-3 6 3 6-3v15l-6 3-6-3-6 3z
M9 3v15
M15 6v15
"

stroke={color}

strokeWidth="2"

/>

),



cart:(

<Path

d="
M3 3h2l2 12h12l2-8H7
M9 21a1 1 0 1 0 0-2
M17 21a1 1 0 1 0 0-2
"

stroke={color}

strokeWidth="2"

strokeLinecap="round"

/>

),



check:(

<Path

d="
M20 6L9 17l-5-5
"

stroke={color}

strokeWidth="2"

strokeLinecap="round"

strokeLinejoin="round"

/>

),



arrow:(

<Path

d="
M5 12h14
M13 6l6 6-6 6
"

stroke={color}

strokeWidth="2"

strokeLinecap="round"

strokeLinejoin="round"

/>

),



home:(

<>

<Path

d="
M3 11l9-8 9 8
v10H3z
"

stroke={color}

strokeWidth="2"

/>

</>

),


};



return (

<Svg

width={size}

height={size}

viewBox="0 0 24 24"

fill="none"

>

{icons[name]}

</Svg>

);

};



export default SvgIcon;