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
    {/* setup  */}
    <copperpour
    // shared ground layer
    layer={"bottom"}
    connectsTo="net.GND"
    />
    {/* mcu */}
    <RP2350B
    name="U1"
    />
        <group>

            {/* 12MHz crystal ossilator for the raspbery pi 2350B    */}
            <ABM8_272_T3
            name="X1"

            pcbX={0} 
            pcbY={-12.4}
            />

        <capacitor
                name="C3"
                capacitance="15pF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C76950"] }}
                maxVoltageRating="50V"
                pcbX={-1.4}
                pcbY={-9}
                pcbRotation={180}
            />
            <capacitor
                name="C4"
                capacitance="15pF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C76950"] }}
                maxVoltageRating="50V"
                pcbX={1.58}
                pcbY={-9}
            />

            {/* just c4 */}
            <trace from={"C3.pin1"} to={"X1.pin1"}/>
            <trace from={"C3.pin1"} to={"net.GND"}/>
            <trace from={"X1.pin1"} to={"U1.XIN"}/>
            <trace from={"X1.pin2"} to={"net.GND"}/>
            
            <trace from={"X1.pin4"} to={"net.GND"}/>

            <trace from={"X1.pin3"} to={"C4"}/>

        </group>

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
