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

const OFFSET_X_LEFT = -1; //mm left
const OFFSET_X_RIGHT = 1; //mm right

const OFFSET_Y_UP = 1; //mm  
const OFFSET_Y_DOWN = -1; //mm  


const OSSILATOR_OFFSET_X = -2.25;//mm as a group L1,C7,C6
const OSSILATOR_OFFSET_Y = 0;

const MCU_OFFSET_X = 0;
const MCU_OFFSET_Y = 0;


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
    pcbX={0+MCU_OFFSET_X}
    pcbY={-1.1+MCU_OFFSET_Y}
    />
        <group>

            {/* 12MHz crystal ossilator for the raspbery pi 2350B    */}
            <inductor
			name="L1"
			inductance="3.3uH"
			maxCurrentRating="2.1A"
			footprint="res_p1.999996mm_pw0.999998mm_ph1.5999968mm"
			supplierPartNumbers={{ jlcpcb: ["C42411119"] }}
			manufacturerPartNumber="AOTA-B201610S3R3-101-T"
			pcbX={2+OFFSET_X_RIGHT+OSSILATOR_OFFSET_X}
			pcbY={6.5+OFFSET_Y_UP+OSSILATOR_OFFSET_Y}
		/>


		<ABM8_272_T3 name="X1" pcbX={0} pcbY={-12.4+OFFSET_Y_DOWN} />

		<resistor
			name="R2"
			resistance="1kohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C106235"] }}
			tolerance="1%"
			pcbX={0}
			pcbY={-8+OFFSET_Y_DOWN}
			pcbRotation={270}
		/>
		<resistor
			name="R3"
			resistance="33ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138002"] }}
			tolerance="1%"
			pcbX={4.8+OFFSET_X_RIGHT}
			pcbY={6.2+OFFSET_Y_UP}
			pcbRotation={270}
		/>
		<resistor
			name="R7"
			resistance="27ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138021"] }}
			tolerance="1%"
			pcbX={-1.6+OFFSET_X_LEFT}
			pcbY={8.3+OFFSET_Y_UP}
			pcbRotation={90}
		/>
		<resistor
			name="R8"
			resistance="27ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138021"] }}
			tolerance="1%"
			pcbX={-0.5+OFFSET_X_LEFT}
			pcbY={8.3+OFFSET_Y_UP}
			pcbRotation={90}
		/>

		<capacitor
			name="C3"
			capacitance="15pF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C76950"] }}
			maxVoltageRating="50V"
			pcbX={-1.4+OFFSET_X_LEFT}
			pcbY={-9+OFFSET_Y_DOWN}
			pcbRotation={180}
		/>
		<capacitor
			name="C4"
			capacitance="15pF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C76950"] }}
			maxVoltageRating="50V"
			pcbX={1.58+OFFSET_X_RIGHT}
			pcbY={-9+OFFSET_Y_DOWN}
		/>
		<capacitor
			name="C6"
			capacitance="4.7uF"
			// Murata GRM15 reflow lands: a=0.5, b=0.4, c=0.54 mm (spec p27).
			footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
			pcbX={2+1+OFFSET_X_RIGHT+OSSILATOR_OFFSET_X}
			pcbY={3.7+.4+OFFSET_Y_UP+OSSILATOR_OFFSET_Y}
		/>
		<capacitor
			name="C7"
			capacitance="4.7uF"
			footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
			pcbX={2-1+OFFSET_X_RIGHT+OSSILATOR_OFFSET_X}
			pcbY={3.7+.4+OFFSET_Y_UP+OSSILATOR_OFFSET_Y}
		/>
		<capacitor
			name="C8"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-5.9+OFFSET_X_LEFT}
			pcbY={-0.3+OFFSET_Y_DOWN}
			pcbRotation={180}
		/>
		<capacitor
			name="C9"
			capacitance="4.7uF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
			pcbX={4.8+OFFSET_X_RIGHT}
			pcbY={4.4+OFFSET_Y_UP}
			pcbRotation={270}
		/>
		<capacitor
			name="C10"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={2+OFFSET_X_RIGHT}
			pcbY={-6.2-.5+OFFSET_Y_DOWN}
			pcbRotation={270}
		/>
		<capacitor
			name="C11"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={5.8+OFFSET_X_RIGHT}
			pcbY={-0.7+OFFSET_Y_DOWN}
		/>
		<capacitor
			name="C12"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-1.8+OFFSET_X_LEFT}
			pcbY={4.3+OFFSET_Y_UP}
			pcbRotation={180}
		/>
		<capacitor
			name="C13"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-5.8+OFFSET_X_LEFT}
			pcbY={1.7+OFFSET_Y_UP}
			pcbRotation={-180}
		/>
		<capacitor
			name="C14"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={5.8+OFFSET_X_RIGHT}
			pcbY={-2.2+OFFSET_Y_DOWN}
		/>
		<capacitor
			name="C15"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-5.8+OFFSET_X_LEFT}
			pcbY={-2.3+OFFSET_Y_DOWN}
			pcbRotation={180}
		/>
		<capacitor
			name="C16"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={4.8+OFFSET_X_RIGHT}
			pcbY={-5.9+OFFSET_Y_DOWN}
		/>
		<capacitor
			name="C17"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={6.485+OFFSET_X_RIGHT}
			pcbY={3+OFFSET_Y_UP}
		/>
		<capacitor
			name="C18"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-1.2+OFFSET_X_LEFT}
			pcbY={-6.2-.2+OFFSET_Y_DOWN}
			pcbRotation={270}
		/>

		<capacitor
			name="C_IOVDD1"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={4.9+.35+OFFSET_X_RIGHT}
			pcbY={1.7-.2+OFFSET_Y_UP}
		/>
		<trace name="VREG_LX" from=".U1 > .VREG_LX" to=".L1 > .pin2" maxViaCount={0} thickness="0.1mm" />
        <trace name="U1_VREG_FB" from=".U1 > .VREG_FB" to=".C7 > .pin1" maxViaCount={0} thickness="0.1mm" />

            {/* just c3 */}
            {/*
             <trace from={"C3.pin1"} to={"X1.pin1"}
            //todo add length constraint
            />
            <trace from={"C3.pin1"} to={"net.GND"}
            //todo add length constraint
            />
            <trace from={"X1.pin1"} to={"U1.XIN"}
            //todo add length constraint
            />
            <trace from={"X1.pin2"} to={"net.GND"}
            //todo add length constraint
            />
            
            <trace from={"X1.pin4"} to={"net.GND"}
            //todo add length constraint
            />

            {/* <trace from={"X1.pin3"} to={"C4"}
            //todo add length constraint
            /> */}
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
