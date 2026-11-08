// need sd card
// usb c data
// usb c power
// rp2450B
    // make module of the design 

// power switch
// display connector
// led power led (red)
// led 1,2,3 


//size
//95x57s



//board in middle
// c15 to he left + 


import { RP2350B } from "imports/RP2350B";
import { ABM8_272_T3 } from "imports/ABM8_272_T3";


export const Motherboard = () => (
  <board
  width="95mm"
  height="57mm"
  >

    {/* mcu */}
    <RP2350B
    name="U1"
    />
        {/* 12MHz crystal ossilator for the raspbery pi 2350B    */}
    {/* SD CARD  */}
    {/* USB C data only */}
    {/* USB C power */}
    {/* Buttons */}
    {/* powerswitch */}
    {/* LEDs */}
    {/* EINK display connector */}

  </board>
)

  
export default Motherboard;
