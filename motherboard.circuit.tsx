//motherboard.circuit.tsx
// has
// sd card
// usb c data
// usb c power
// rp2450B
    // make module of the design 

// power switch
//MSK12C02.tsx
// display connector
// led power led (red)
// led 1,2,3 


//size
//95x57s



//board in middle
// c15 to he left + 


//raspberry pi brain chip, no need for flash because it has 2mb of onboard flash
import { RP2354B } from "imports/RP2354B";

//12mghz christal ossilator
import { ABM8_272_T3 } from "imports/ABM8_272_T3";

//button
import {SKRPACE010} from "imports/SKRPACE010"

//sd card
import {TYPE_C_16PIN_2MD_073} from "imports/TYPE_C_16PIN_2MD_073";

// sd card push twice and click kind the good ones
import {TF_01A} from "imports/TF_01A"

// 3.3V regulator
//https://jlcpcb.com/partdetail/C23380830
//0.11 usd as of 20261113
import { AP2112K_3_3TRG1 } from "imports/AP2112K_3_3TRG1";

//slide type power switch 
import {MSK12C02} from "imports/MSK12C02"

//display connector for eink display JST GH 1.25mm pitch 
//https://jlcpcb.com/partdetail/XUNPU-WAFER_GH1_259PWB/C3029384
import { WAFER_GH1_25_9PWB } from "imports/WAFER_GH1_25_9PWB";

//led power 
// https://jlcpcb.com/partdetail/C965799
import { XL_1608SURC_06 } from "imports/XL_1608SURC_06";

const OFFSET_X_LEFT = -2; //mm left
const OFFSET_X_RIGHT = 1; //mm right

const OFFSET_Y_UP = 1; //mm  
const OFFSET_Y_DOWN = -1; //mm  


const VOLT_REG_OFFSET_X = 2.9;//mm as a group L1,C7,C6
const VOLT_REG_OFFSET_Y = 6;//mm


const OSILATOR_OFFSET_X = 0;//mm as a group X1, r2,c3,c4,c10,c18
const OSILATOR_OFFSET_Y = -9;//mm


const MCU_OFFSET_X = 0;//mm
const MCU_OFFSET_Y = 0;//mm

const USB_GROUP_OFFSET_X = 2;//mm
const USB_GROUP_OFFSET_Y = 7.5;//mm

const USB_C_WALLTHICKNESS_STICKOUT_OFFSET = 1;//mm

const WIDTH = 57;//mm
const HIGHT = 95;//mm
const HORIZONTAL_EDGE = WIDTH/2;
const VIRTICAL_EDGE = HIGHT/2;

const PWR_R_PITCH = 1;//mm
const PWR_R_Y_OFFSET = -3;//mm
const PWR_R_HORIZONTAL_OFFSET = 0;//mm


const PWR_LED_PITCH = 3;//mm

const BTN_PITCH = 10;//mm
const BTN_X_OFFSET = -3;//mm 
const BTN_Y_OFFSET = 10;//mm
const HOLE_OFFSET = 3;//mm
export const Motherboard = () => (
  <board
    width={`${WIDTH}mm`}
    height={`${HIGHT}mm`}
    minTraceWidth="0.1mm"
    defaultTraceWidth="0.15mm"
    //   routingDisabled
    thickness={"1.6mm"}
    minViaHoleDiameter={"0.4mm"}
    preflightRoutingCheckPolicy="conservative"
  >

    <group
    name="mcu_core"
    >

        
    {/* setup  */}
    <copperpour
        // shared ground layer
        layer="bottom" 
        connectsTo="net.GND"
        clearance="0.2mm"
        boardEdgeMargin="0.3mm"
        padMargin="0.45mm"      

        useThermalReliefs
    />
    <net name="V1V1" isPowerNet />
    <net name="GND" isGroundNet />
    <net name="VBUS" isPowerNet nominalTraceWidth="0.3mm" />
    <net name="V3V3" isPowerNet />
    <net name="SD_CS" />
    <net name="SD_CD" />
    <net name="SD_MOSI" />
    <net name="SD_MISO" />
    <net name="SD_SCLK" />
    <net name="USB_DP_OUT" />
    <net name="USB_DM_OUT" />

    {/* mcu */}
    <RP2354B
    name="U1"
    pcbX={0+MCU_OFFSET_X}
    pcbY={-1.1+MCU_OFFSET_Y}
    //need to add boot select and reset buttons correct diagram
    />
    <group>
        
        <group
            //voltage regulator group
            pcbX={VOLT_REG_OFFSET_X}
            pcbY={VOLT_REG_OFFSET_Y}
        >
            {/* RP2350 datasheet 6.3.8.1: clear copper immediately below LX and the
        inductor on layer 2; retain the other layers for return connectivity. */}
            <keepout
                shape="rect"
                pcbX={0}
                pcbY={1.7}
                width="3.2mm"
                height="5mm"
                layers={["bottom"]}
            />
            
            <inductor
            //voltage regulator group
            name="L1"
            inductance="3.3uH"
            maxCurrentRating="2.1A"
            footprint="res_p1.999996mm_pw0.999998mm_ph1.5999968mm"
            supplierPartNumbers={{ jlcpcb: ["C42411119"] }}
            manufacturerPartNumber="AOTA-B201610S3R3-101-T"
            pcbX={0}
            pcbY={1.4+1.4+.5}
            />
            <capacitor
                name="C6"
                capacitance="4.7uF"
                // Murata GRM15 reflow lands: a=0.5, b=0.4, c=0.54 mm (spec p27).
                footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C723999"] }}
                maxVoltageRating="6.3V"
                maxDecouplingTraceLength={15}
                pcbX={0}
                pcbY={0}
            />
            <capacitor
                name="C7"
                capacitance="4.7uF"
                footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C723999"] }}
                maxVoltageRating="6.3V"
                maxDecouplingTraceLength={15}
                pcbX={0}
                pcbY={0+1.4}
            />

            
		<resistor
			name="R3"
			resistance="33ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138002"] }}
			tolerance="1%"
			pcbX={1.8*2}
			pcbY={1.8*0}
			pcbRotation={270}
		/>
        

		<capacitor
			name="C9"
			capacitance="4.7uF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C723999"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
			pcbX={1.8*2}
			pcbY={1.8*1}
			pcbRotation={270}
		/>
	
        </group>    
        <keepout
                shape="rect"
                pcbX={-3}
                pcbY={3.3}
                width=".3mm"
                height=".3mm"
                layers={["top"]}
            />

        <keepout
        shape="rect"
        pcbX={-3.41}
        pcbY={-5.6}
        width=".3mm"
        height=".3mm"
        layers={["top"]}
    />
        <group //12MHz crystal ossilator for the raspbery pi 2350B 0,-12.4+
            pcbX={OSILATOR_OFFSET_X}
            pcbY={OSILATOR_OFFSET_Y}
        >
            <ABM8_272_T3 name="X1" pcbX={0} pcbY={-6} />
            
            <resistor
                name="R2"
                resistance="1kohm"
                footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C106235"] }}
                tolerance="1%"
                pcbX={0}
                pcbY={0}
                pcbRotation={270}
            />

            <capacitor
                name="C3"
                capacitance="15pF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C76950"] }}
                maxVoltageRating="50V"
                pcbX={-1.8}
                pcbY={-2}
                pcbRotation={0}
            />
            
            <capacitor
                name="C4"
                capacitance="15pF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C76950"] }}
                maxVoltageRating="50V"
                pcbX={1.8}
                pcbY={-2}
                pcbRotation={0}
            />
            
            <capacitor
                name="C10"
                capacitance="100nF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C77014"] }}
                maxVoltageRating="25V"
                maxDecouplingTraceLength={15}
                pcbX={2}
                pcbY={0}
                pcbRotation={270}
            />
            <capacitor
                name="C13"
                capacitance="100nF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C77014"] }}
                maxVoltageRating="25V"
                maxDecouplingTraceLength={15}
                pcbX={-3 }
                pcbY={0}
                pcbRotation={270}
            />
            
        </group>
        <group //usb cap/resistors c12,r7,r8, c14(not 100% sure related to usb but is close on the board so its in the club 😎)
        
            pcbX={USB_GROUP_OFFSET_X}
            pcbY={USB_GROUP_OFFSET_Y}
        >
            <resistor
                name="R8"
                resistance="27ohm"
                footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C138021"] }}
                tolerance="1%"
                pcbX={-1.6*2}
                pcbY={0}
                pcbRotation={90}
            />
            <resistor
            //USB RESISTOR
                name="R7"
                resistance="27ohm"
                footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C138021"] }}
                tolerance="1%"
                pcbX={-1.6*3}
                pcbY={0}
                pcbRotation={90}
            />
            
            <capacitor
                name="C12"
                capacitance="100nF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C77014"] }}
                maxVoltageRating="25V"
                maxDecouplingTraceLength={15}
                pcbX={-1.6*4}
                pcbY={0}

                pcbRotation={90}
            />
            <capacitor
                name="C14"
                capacitance="100nF"
                footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
                supplierPartNumbers={{ jlcpcb: ["C77014"] }}
                maxVoltageRating="25V"
                maxDecouplingTraceLength={15}
                pcbX={-1.6*7}
                pcbY={0}
                pcbRotation={0}
            />

        </group>
 
        <group //3v3 mcu voltage sag protection caps C12-C21
        //C12,C13 was left in usb group for easer placement
        >

        
        <capacitor
            name="C15"
            capacitance="100nF"
            footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C77014"] }}
            maxVoltageRating="25V"
            maxDecouplingTraceLength={15}
            pcbX={-5.8+OFFSET_X_LEFT}
            pcbY={-2.3+OFFSET_Y_DOWN}
            pcbRotation={0}
        />

        
        <capacitor
            name="C16"
            capacitance="100nF"
            footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C77014"] }}
            maxVoltageRating="25V"
            maxDecouplingTraceLength={15}
            pcbX={5.9+OFFSET_X_RIGHT}
            pcbY={-3}
        />
        
        <capacitor
            name="C18"
            capacitance="100nF"
            footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C77014"] }}
            maxVoltageRating="25V"
            maxDecouplingTraceLength={15}
            pcbX={10}
            pcbY={-10}
            pcbRotation={90}
        />  
		  <capacitor
			name="C21"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-7.5}
			pcbY={-9}
		/>

        <trace name="c18_connect_pos_to_V1V1_net" from={"C22.pos"} to="net.V1V1"/>
        </group>

        
            
		<capacitor
			name="C8"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={-5.9+OFFSET_X_LEFT}
			pcbY={1+OFFSET_Y_DOWN}
			pcbRotation={0}
		/>

        {/* i left C10 in the crystal ossilator group because it made more sense for placement */}
        <capacitor
			name="C11"
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
			pcbX={5.9+OFFSET_X_RIGHT}
			pcbY={OFFSET_Y_DOWN}
		/>
	 
		
		 
        <capacitor
        name="C20"
        capacitance="100nF"
        footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
        supplierPartNumbers={{ jlcpcb: ["C77014"] }}
        maxVoltageRating="25V"
        maxDecouplingTraceLength={15}
        pcbX={9}
        pcbY={4}
        />
        <capacitor
            name="C17"
            capacitance="100nF"
            footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C77014"] }}
            maxVoltageRating="25V"
            maxDecouplingTraceLength={15}
            pcbX={-5.9+OFFSET_X_LEFT}
            pcbY={3+OFFSET_Y_UP}
        />


        <trace name="U1_IOVDD1" from=".U1 > .IOVDD1" to="net.V3V3" />
        <trace name="U1_IOVDD2" from=".U1 > .IOVDD2" to="net.V3V3" />
        <trace name="U1_IOVDD3" from=".U1 > .IOVDD3" to="net.V3V3" />
        <trace name="U1_IOVDD4" from=".U1 > .IOVDD4" to="net.V3V3" />
        <trace name="U1_IOVDD5" from=".U1 > .IOVDD5" to="net.V3V3" />
        <trace name="U1_IOVDD6" from=".U1 > .IOVDD6" to="net.V3V3" />
        <trace name="U1_IOVDD7" from=".U1 > .IOVDD7" to="net.V3V3" />
        <trace name="U1_IOVDD8" from=".U1 > .IOVDD8" to="net.V3V3" />
        {/* Complete core-voltage distribution after local decoupling routes. */}
        <trace name="U1_DVDD1" from=".C11 > .pin1" to="net.V1V1" />
        <trace name="U1_DVDD2" from=".C10 > .pin1" to="net.V1V1" />
        <trace name="U1_DVDD3" from=".C8 > .pin1" to="net.V1V1" />

        <trace name="U1_VREG_FB" from=".U1 > .VREG_FB" to=".C7 > .pin1" maxViaCount={0} thickness="0.1mm" />
        <trace name="VREG_LX" from=".U1 > .VREG_LX" to=".L1 > .pin2" maxViaCount={0} thickness="0.1mm" />

        <trace name="XIN" from=".U1 > .XIN" to=".X1 > .pin1" thickness="0.1mm" />
        <trace name="XOUT_MCU" from=".U1 > .XOUT" to=".R2 > .pin1" thickness="0.1mm" />
        <trace name="XOUT_CRYSTAL" from=".R2 > .pin2" to=".X1 > .pin3" thickness="0.1mm" />
        <trace name="C3_XIN" from=".C3 > .pin1" to=".U1 > .XIN" thickness="0.1mm" />
        <trace name="C3_GND" from=".C3 > .pin2" to=".X1 > .pin4" thickness="0.1mm" />
        <trace name="C4_XOUT" from=".C4 > .pin1" to=".X1 > .pin3" thickness="0.1mm" />
        <trace name="C4_GND" from=".C4 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="X1_GND1" from=".X1 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="X1_GND2" from=".X1 > .pin4" to="net.GND" thickness="0.1mm" />



        <trace name="C6_V3V3" from=".C6 > .pin1" to=".U1 > .VREG_VIN" maxViaCount={0} thickness="0.1mm" />
        <trace name="C6_GND" from=".C6 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C7_V1V1" from=".C7 > .pin1" to=".L1 > .pin1" maxViaCount={0} thickness="0.1mm" />
        <trace name="C7_GND" from=".C7 > .pin2" to=".C6 > .pin2" maxViaCount={0} thickness="0.1mm" />
        <trace name="C8_V1V1" from=".C8 > .pin1" to=".U1 > .DVDD3" thickness="0.1mm" />
        <trace name="C8_GND" from=".C8 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C10_V1V1" from=".C10 > .pin1" to=".U1 > .DVDD2" thickness="0.1mm" />
        <trace name="C10_GND" from=".C10 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C11_V1V1" from=".C11 > .pin1" to=".U1 > .DVDD1" thickness="0.1mm" />
        <trace name="C11_GND" from=".C11 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C12_V3V3" from=".C12 > .pin1" to=".U1 > .USB_OTP_VDD" thickness="0.1mm" />
        <trace name="C12_GND" from=".C12 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C13_V3V3" from=".C13 > .pin1" to=".U1 > .IOVDD6" thickness="0.1mm" />
        <trace name="C13_GND" from=".C13 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C14_V3V3" from=".C14 > .pin1" to=".U1 > .IOVDD2" thickness="0.1mm" />
        <trace name="C14_GND" from=".C14 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C15_V3V3" from=".C15 > .pin1" to=".U1 > .IOVDD5" thickness="0.1mm" />
        <trace name="C15_GND" from=".C15 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C16_V3V3" from=".C16 > .pin1" to=".U1 > .IOVDD3" thickness="0.1mm" />
        <trace name="C16_GND" from=".C16 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C17_V3V3" from=".C17 > .pin1" to=".U1 > .ADC_AVDD" thickness="0.1mm" />
        <trace name="C17_GND" from=".C17 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C18_V3V3" from=".C18 > .pin1" to=".U1 > .IOVDD4" thickness="0.1mm" />
        <trace name="C18_GND" from=".C18 > .pin2" to="net.GND" thickness="0.1mm" />

        <trace name="C20_V3V3" from=".C20 > .pin1" to=".U1 > .IOVDD6" thickness="0.1mm" />
        <trace name="C20_GND" from=".C20 > .pin2" to="net.GND" thickness="0.1mm" />

        <trace name="C21_V3V3" from=".C21 > .pin1" to=".U1 > .IOVDD2" thickness="0.1mm" />
        <trace name="C21_GND" from=".C21 > .pin2" to="net.GND" thickness="0.1mm" />

        <trace name="U1_VREG_PGND" from=".U1 > .VREG_PGND" to="net.GND" maxViaCount={0} thickness="0.1mm" />

        <trace name="U1_GND" from=".U1 > .GND" to="net.GND" thickness="0.1mm" />

        <trace name="VREG_CORE" from=".L1 > .pin1" to="net.V1V1" />
        <trace name="U1_VREG_VIN" from=".U1 > .VREG_VIN" to=".C6 > .pin1" maxViaCount={0} thickness="0.1mm" />
        <trace name="U1_VREG_AVDD" from=".U1 > .VREG_AVDD" to=".C9 > .pin1"/>
        <trace name="VREG_AVDD_R_IN" from=".R3 > .pin1" to="net.V3V3" />
        <trace name="VREG_AVDD_R_OUT" from=".R3 > .pin2" to=".U1 > .VREG_AVDD" maxViaCount={0} thickness="0.1mm" />

        <trace name="VREG_AVDD_C_GND" from=".C9 > .pin2" to="net.GND" thickness="0.1mm" />

        <trace name="VREG_AVDD_C_GND" from=".C9 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="U1_QSPI_IOVDD" from=".U1 > .QSPI_IOVDD" to="net.V3V3" />

        <trace name="U1_IOVDD7" from=".U1 > .IOVDD7" to="net.V3V3" />
        <trace name="U1_IOVDD8" from=".U1 > .IOVDD8" to="net.V3V3" />
        <trace name="C20_V3V3" from=".C20 > .pin1" to=".U1 > .IOVDD6" thickness="0.1mm" />
        <trace name="C20_GND" from=".C20 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="C21_V3V3" from=".C21 > .pin1" to=".U1 > .IOVDD2" thickness="0.1mm" />
        <trace name="C21_GND" from=".C21 > .pin2" to="net.GND" thickness="0.1mm" />
        <trace name="U1_VREG_AVDD" from=".U1 > .VREG_AVDD" to=".C9 > .pin1"/>



                
        <trace name="USB_DP_MCU" from=".U1 > .USB_DP" to=".R7 > .pin1" />
        <trace name="USB_DP_OUTPUT" from=".R7 > .pin2" to="net.USB_DP_OUT" />
        <trace name="USB_DM_MCU" from=".U1 > .USB_DM" to=".R8 > .pin1" />
        <trace name="USB_DM_OUTPUT" from=".R8 > .pin2" to="net.USB_DM_OUT" />
        </group>

    </group>
    {/* end of core mcu stuff */}

    

  
    {/* Power supply 5v to 3.3v */}
    <group
    pcbX={HORIZONTAL_EDGE-10}
    pcbY={VIRTICAL_EDGE-13-2}
    >
        <AP2112K_3_3TRG1
        name="U_3v3"
        pcbX={0} 
        pcbY={0}
        pcbRotation={90}
        />
            <capacitor name="C_LDO_IN" capacitance="4.7uF" maxDecouplingTraceLength={5} footprint="0402" supplierPartNumbers={{ jlcpcb: ["C23733"] }}
          pcbX={1} 
          pcbY={3} 
          pcbRotation={270} />
        <resistor name="R_LDO_EN" resistance="100k" footprint="0402" supplierPartNumbers={{ jlcpcb: ["C25741"] }}
        pcbX={PWR_R_PITCH*-2-PWR_R_HORIZONTAL_OFFSET} 
        pcbY={PWR_R_Y_OFFSET} 
        pcbRotation={90} />
        {/* Explicit local limits include the short pad escape and ground-plane via.
            The original net-only regulator capacitors had no decoupling limit. */}
        
        <capacitor name="C_LDO_OUT" capacitance="4.7uF" maxDecouplingTraceLength={5} footprint="0402" supplierPartNumbers={{ jlcpcb: ["C23733"] }}  
         pcbX={PWR_R_PITCH*2-PWR_R_HORIZONTAL_OFFSET} 
         pcbY={PWR_R_Y_OFFSET} 
         pcbRotation={90} />

         
        <trace name="U_3v3_TO_GND" from={"U_3v3.GND"} to={"net.GND"} />
        
        
    </group>

    {/* <capacitor name="C19" 
        capacitance="10uF" footprint="0603" 
        supplierPartNumbers={{ jlcpcb: ["C19702"] }}
        
        pcbX={-6.8}
        pcbY={-25.5} />
    

        <trace name="C19_V3V3" from=".C19 > .pin1" to=".U1 > .IOVDD2" thickness="0.1mm" />
        <trace name="C19_GND" from=".C19 > .pin2" to="net.GND" thickness="0.1mm" /> */}


    {/* SD CARD  */}
    <group

        pcbX={-20+6}
        pcbY={VIRTICAL_EDGE-(15.6)+(15.6/2)-2+.5+.30+USB_C_WALLTHICKNESS_STICKOUT_OFFSET}
        pcbRotation={0}
    >
        <TF_01A
            name="J_SD"
            pcbX={0}
            pcbY={0}
            pcbRotation={180}
        />
        <resistor
            name="R_SD_CD"
            resistance="10k"
            footprint="0603"
            supplierPartNumbers={{ jlcpcb: ["C25804"] }}
            pcbX={-5}
            pcbY={-8-2}
            pcbRotation={0}

            />
            <capacitor
            name="C_SD"
            capacitance="100nF"
            footprint="0402"
            supplierPartNumbers={{ jlcpcb: ["C1525"] }}
            pcbX={-5}
            pcbY={-8}
            pcbRotation={0}

            />
    
    </group>
    <trace from="J_SD.VDD" to="net.V3V3" />
    <trace from="J_SD.VSS" to="net.GND" />
    <trace from="J_SD.GND1" to="net.GND" />
    <trace from="J_SD.GND2" to="net.GND" />
    <trace from="J_SD.GND3" to="net.GND" />
    <trace from="J_SD.GND4" to="net.GND" />
    <trace from="J_SD.CDDAT3_CS" to="net.SD_CS" />
    <trace from="J_SD.CMD_DI" to="net.SD_MOSI" />
    <trace from="J_SD.CLK_SCLK" to="net.SD_SCLK" />
    <trace from="J_SD.DAT0_D0" to="net.SD_MISO" />
    <trace from="U1.GPIO17" to="net.SD_CS" />
    <trace from="U1.GPIO19" to="net.SD_MOSI" />
    <trace from="U1.GPIO18" to="net.SD_SCLK" />
    <trace from="U1.GPIO16" to="net.SD_MISO" />
    {/* card detect (CD) with 10k pull-up */}
    <trace from="J_SD.CD" to="net.SD_CD" />
    <trace from="R_SD_CD.pin1" to="net.V3V3" />
    <trace from="R_SD_CD.pin2" to="net.SD_CD" />
    <trace from="U1.GPIO20" to="net.SD_CD" />
    <trace from="C_SD.pin1" to="net.V3V3" />
    <trace from="C_SD.pin2" to="net.GND" />
   
  






 



    {/* USB C power */}
    <group
        pcbX={3.5} 
        pcbY={VIRTICAL_EDGE-5+USB_C_WALLTHICKNESS_STICKOUT_OFFSET}
        pcbRotation={0}
    >

        <TYPE_C_16PIN_2MD_073
            name="J_USB_C_PWR"
            pcbX={0}
            pcbY={0}
            pcbRotation={180}
        />

        <resistor
            name="R_CC1_PWR"
            resistance="5.1k"
            footprint="0402"
            pcbX={-3} 
            pcbY={-5} 
            pcbRotation={90} 
        />

        <resistor
            name="R_CC2_PWR"
            resistance="5.1k"
            footprint="0402"
            pcbX={3} 
            pcbY={-5} 
            pcbRotation={90}
         />
  </group>
 

{/* USB-C POWER */}



<trace name="USB_PWR_GND1"
  from="J_USB_C_PWR.GND1"
  to="net.GND"
/>

<trace name="USB_PWR_GND2"
  from="J_USB_C_PWR.GND2"
  to="net.GND"
/>

<trace name="USB_PWR_CC1"
  from="J_USB_C_PWR.CC1"
  to="R_CC1_PWR.pin1"
/>

<trace name="USB_PWR_CC1_GND"
  from="R_CC1_PWR.pin2"
  to="net.GND"
/>

<trace name="USB_PWR_CC2"
  from="J_USB_C_PWR.CC2"
  to="R_CC2_PWR.pin1"
/>

<trace name="USB_PWR_CC2_GND"
  from="R_CC2_PWR.pin2"
  to="net.GND"
/>

{/* USB-C POWER connector data lines */}

<trace
  name="USB_PWR_DP1"
  from="J_USB_C_PWR.Dp1"
  to="net.USB_DP_OUT"
/>

<trace
  name="USB_PWR_DP2"
  from="J_USB_C_PWR.Dp2"
  to="net.USB_DP_OUT"
/>

<trace
  name="USB_PWR_DM1"
  from="J_USB_C_PWR.Dn1"
  to="net.USB_DM_OUT"
/>

<trace
  name="USB_PWR_DM2"
  from="J_USB_C_PWR.Dn2"
  to="net.USB_DM_OUT"
/>  

{/* LDO POWER CONNECTIONS */}

<trace name="LDO_VOUT"
  from="U_3v3.VOUT"
  to="net.V3V3"
/>

<trace name="LDO_GND"
  from="U_3v3.GND"
  to="net.GND"
/>

{/* Enable pull-up */}
<trace name="LDO_EN_PULLUP"
  from="R_LDO_EN.pin1"
  to="U_3v3.VIN"
/>

<trace name="LDO_EN"
  from="R_LDO_EN.pin2"
  to="U_3v3.EN"
/>

{/* Input capacitor */}
<trace name="LDO_INPUT_CAP_VBUS"
  from="C_LDO_IN.pin1"
  to="U_3v3.VIN"
/>

<trace name="LDO_INPUT_CAP_GND"
  from="C_LDO_IN.pin2"
  to="net.GND"
/>

{/* Output capacitor */}
<trace name="LDO_OUTPUT_CAP_V3V3"
  from="C_LDO_OUT.pin1"
  to="U_3v3.VOUT"
/>

<trace name="LDO_OUTPUT_CAP_GND"
  from="C_LDO_OUT.pin2"
  to="net.GND"
/>
    {/* Buttons */}
    <group
        name="SW_BTNS"
        pcbX={HORIZONTAL_EDGE+BTN_X_OFFSET}
        pcbY={BTN_Y_OFFSET} 
        pcbRotation={0}
    >
        <SKRPACE010 //button RUN
            name="SW_BOOTSEL"
            pcbX={0}
            pcbY={BTN_PITCH*1}
            pcbRotation={0}
        />
        <resistor
            name="R_BOOTSEL"
            resistance="1kohm"
            footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C106235"] }}
            tolerance="1%"
            pcbX={BTN_PITCH * -0.5}
            pcbY={BTN_PITCH * 1}
            pcbRotation={0}
        />
        <hole 
            diameter={"1mm"}
            pcbX={0}
            pcbY={BTN_PITCH*.5}
        />
        <SKRPACE010 //button RUN
            name="SW_RUN" 
            pcbX={0}
            pcbY={BTN_PITCH*0} 
            pcbRotation={0}
        />
        <resistor
            name="R_RUN"
            resistance="1kohm"
            footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C106235"] }}
            tolerance="1%"
            pcbX={BTN_PITCH * -0.5}
            pcbY={BTN_PITCH * 0}
            pcbRotation={0}
        />
        <hole 
            diameter={"1mm"}
            pcbX={0}
            pcbY={BTN_PITCH*-.5}
        />
        <SKRPACE010 //button 1 unprogrammed button
            name="SW_BTN1"
            pcbX={0}
            pcbY={BTN_PITCH*-1}
            pcbRotation={0}
        />
        <resistor
            name="R_SW_BTN1"
            resistance="1kohm"
            footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
            supplierPartNumbers={{ jlcpcb: ["C106235"] }}
            tolerance="1%"
            pcbX={BTN_PITCH * -0.5}
            pcbY={BTN_PITCH * -1}
            pcbRotation={180}
        />

        {/* SW_BTN1 button: GPIO28  -> button -> 1k -> GND */}

        <trace
        name="BTN1_GPIO39"
        from="U1.GPIO39"
        to="SW_BTN1.pin1"
        />

        <trace
        name="BTN1_TO_RESISTOR"
        from="SW_BTN1.pin2"
        to="R_SW_BTN1.pin1"
        />

        <trace
        name="BTN1_RESISTOR_GND"
        from="R_SW_BTN1.pin2"
        to="net.GND"
        />

        {/* RUN button: RUN -> button -> 1k -> GND */}
        <trace
        name="RUN_TO_BUTTON"
        from="U1.RUN"
        to="SW_RUN.pin1"
        />

        <trace
        name="RUN_BUTTON_TO_RESISTOR"
        from="SW_RUN.pin2"
        to="R_RUN.pin1"
        />

        <trace
        name="RUN_RESISTOR_TO_GND"
        from="R_RUN.pin2"
        to="net.GND"
        />

        {/* BOOTSEL: QSPI_SS -> 1k -> button -> GND */}
        <trace
        name="BOOTSEL_QSPI_SS"
        from="U1.QSPI_SS"
        to="R_BOOTSEL.pin1"
        />

        <trace
        name="BOOTSEL_RESISTOR_TO_BUTTON"
        from="R_BOOTSEL.pin2"
        to="SW_BOOTSEL.pin1"
        />

        <trace
        name="BOOTSEL_BUTTON_TO_GND"
        from="SW_BOOTSEL.pin2"
        to="net.GND"
        />
    </group>
    {/* <trace from={".U_RUN > .pin1"} to={".U1 > .RUN"}/>  */}

    
    {/* powerswitch */}
    <group
        pcbX={HORIZONTAL_EDGE-2.8-1.3}
        pcbY={VIRTICAL_EDGE-8-5}
        pcbRotation={90}
    >
        <MSK12C02 
            name="SW_PWR"
            pcbX={0}
            pcbY={0}
            pcbRotation={0}
        />

        {/* Power switch */}
        <trace
        name="USB_VBUS_TO_POWER_SWITCH"
        from="J_USB_C_PWR.VBUS1"
        to="SW_PWR.pin2"
        />

        <trace
        name="USB_VBUS2_TO_POWER_SWITCH"
        from="J_USB_C_PWR.VBUS2"
        to="SW_PWR.pin2"
        />

        <trace
        name="POWER_SWITCH_TO_LDO"
        from="SW_PWR.pin3"
        to="U_3v3.VIN"
        />
    </group>
    
    {/* LEDs */}
    <group
        pcbX={HORIZONTAL_EDGE-3}
        pcbY={VIRTICAL_EDGE-22}
        pcbRotation={0}
    > 

        <XL_1608SURC_06 //power LED
            name="LED_PWR"
            pcbX={0}
            pcbY={PWR_LED_PITCH*0}
            pcbRotation={0}
        />

        <resistor name="R_PWR_LED" 
            resistance="1k" footprint="0402" supplierPartNumbers={{ jlcpcb: ["C11702"] }} 
            pcbX={PWR_LED_PITCH*-1} 
            pcbY={PWR_LED_PITCH*0} 
            pcbRotation={0} 
        />

    </group>

    <trace name="led_power_to_resistor_GND" from="LED_PWR.neg" to="net.GND" />
    <trace name="led_power_to_voltage_reg" from="LED_PWR.pos" to="R_PWR_LED.pos" />
    <trace name="led_1k_resistor_to_3v3_supply_from_reg" from="R_PWR_LED.neg" to="net.V3V3" />


    {/* EINK display connector */}

    <group
        pcbX={0}
        pcbY={-VIRTICAL_EDGE+5.4}
        pcbRotation={0}
    >
        <WAFER_GH1_25_9PWB 
            name="J_DISP"
            pcbX={0}
            pcbY={0}
            pcbRotation={0}
        />
        <capacitor name="C22" 
            //power smoothing cap between vcc and ground
            capacitance="10uF" 
            footprint="0603" 
            supplierPartNumbers={{ jlcpcb: ["C19702"] }}
            
            pcbX={4.5}
            pcbY={4} 
            pcbRotation={180}

        />
        <keepout
                shape="rect"
                pcbX={-2}
                pcbY={-1}
                width=".3mm"
                height="3mm"
                layers={["top"]}
            />
        <trace name="C_DISPLAY_POWER_SPIKE_TO_VCC" from={"C22.pin1"} to={"J_DISP.VCC"}/>
        <trace name="C_DISPLAY_POWER_SPIKE_TO_GND" from={"C22.pin2"} to={"J_DISP.GND"}/>
    </group>
    
  
    
    {/* connecting display to MCU microcontroller 
    https://www.waveshare.com/wiki/5.79inch_e-Paper_Module_Manual
    | e-Paper | ## SPI                | example      | notes                                                    |
    | ------- | --------------------- | ------------ | -------------------------------------------------------- |
    | Board   | RP2354B               | Raspberry Pi |                                                          |
    | PWR     | U1.GPIO27             | 18           | GPIO24            unused spi gpio only                 |
    | BUSY    | U1.GPIO26 (SPI1 SCK	) | 24           | GPIO26  unused spi gpio only                             |
    | RST     | U1.GPIO25 (SPI1 CSn)  | 17           | GPIO25 unused spi gpio only                              |
    | DC      | U1.GPIO24 (SPI1 RX)   | 25           | GPIO24unused spi gpio only                               |
    | CS      | U1.GPIO21 (SPI0 CSn)  | CE0          | spi                                                      |
    | CLK     | U1.GPIO22 (SPI0 SCK)  | SCLK         | spi                                                      |
    | DIN     | U1.GPIO23 (SPI0 TX)   | MOSI         | spi |
    | GND     | net.GND               | GND          |                                                          |
    | VCC     | IOVDD4 3.3V PIN29     | 3.3V         | att bottom of board, wait this can just go to net.3V3    |
    */}
    <trace name="J_DISPLAY_PWR_TO_U1"  from={"J_DISP.PWR"}  to={"U1.GPIO27"}/>
    <trace name="J_DISPLAY_BUSY_TO_U1" from={"J_DISP.BUSY"} to={"U1.GPIO26"}/>
    <trace name="J_DISPLAY_RST_TO_U1"  from={"J_DISP.RST"}  to={"U1.GPIO25"}/>
    <trace name="J_DISPLAY_DC_TO_U1"   from={"J_DISP.DC"}   to={"U1.GPIO24"}/>
    <trace name="J_DISPLAY_CS_TO_U1"   from={"J_DISP.CS"}   to={"U1.GPIO21"}/>
    <trace name="J_DISPLAY_CLK_TO_U1"  from={"J_DISP.CLK"}  to={"U1.GPIO22"}/>
    <trace name="J_DISPLAY_DIN_TO_U1"  from={"J_DISP.DIN"}  to={"U1.GPIO23"}/>
    <trace name="J_DISPLAY_TO_GND"     from={"J_DISP.GND"}  to={"net.GND"}/>
    <trace name="J_DISPLAY_TO_VCC_V3V3"from={"J_DISP.VCC"} to={"U1.IOVDD4"} //3v3
    />

























    {/* board holes 3mm*/}
     
    <hole
        //top right
        diameter={"3mm"}
        pcbX={HORIZONTAL_EDGE-HOLE_OFFSET}
        pcbY={VIRTICAL_EDGE-HOLE_OFFSET}
    />
    <hole
        //top left
        diameter={"3mm"}
        pcbX={-HORIZONTAL_EDGE+HOLE_OFFSET}
        pcbY={VIRTICAL_EDGE-HOLE_OFFSET}
    />
    <hole
        //bottom left
        diameter={"3mm"}
        pcbX={-HORIZONTAL_EDGE+HOLE_OFFSET}
        pcbY={-VIRTICAL_EDGE+HOLE_OFFSET}
    />
    <hole
        // bottom right  
        diameter={"3mm"}
        pcbX={HORIZONTAL_EDGE-HOLE_OFFSET}
        pcbY={-VIRTICAL_EDGE+HOLE_OFFSET}
    />
    {/* locating holes not for screws */}
    <hole 
     diameter={"1mm"}
        pcbX={HORIZONTAL_EDGE-HOLE_OFFSET}
        pcbY={VIRTICAL_EDGE-2*HOLE_OFFSET}
    />
    <hole 
     diameter={"1mm"}
        pcbX={-HORIZONTAL_EDGE+HOLE_OFFSET}
        pcbY={VIRTICAL_EDGE-2*HOLE_OFFSET}
    />


    <hole 
     diameter={"1mm"}
        pcbX={-HORIZONTAL_EDGE+HOLE_OFFSET}
        pcbY={-VIRTICAL_EDGE+2*HOLE_OFFSET}
    />
    <hole 
     diameter={"1mm"}
        pcbX={HORIZONTAL_EDGE-HOLE_OFFSET}
        pcbY={-VIRTICAL_EDGE+2*HOLE_OFFSET}
    />
    {/* keyboard mounting holes  */}
    <hole pcbX={9.5} pcbY={-28} diameter="3mm" />
    <hole pcbX={-9.5} pcbY={-28} diameter="3mm" />
    <hole pcbX={9.5} pcbY={29} diameter="3mm" />
    <hole pcbX={-9.5} pcbY={29} diameter="3mm" />
  </board>
)

  
export default Motherboard;
