import { PICO } from "@tsci/seveibar.PICO"
// import { KeyMatrix } from "@tsci/seveibar.keyboard-utils"
import { Board } from "tscircuit"
import { layouts } from "lib/layouts"
import { KeyMatrix } from "lib/KeyMatrix"
// import { ESP32_S3R8 } from "@tsci/iX315.C2913194"
// import { ESP32_S3R8 } from "lib/ESP32_S3R8"
import { ESP32_S3_WROOM_1_N16R8 } from "imports/ESP32_S3_WROOM_1_N16R8"

import { sel } from "@tscircuit/core"

import { TYPE_C_16PIN_2MD_073_ } from "./imports/TYPE_C_16PIN_2MD_073_"
import { SY8088AAC } from "./imports/SY8088AAC"
import { FXL0630_3R3_M } from "./imports/FXL0630_3R3_M"

export default () => (
	<board
	// 325x186
	pcbWidth={325}
	pcbHeight={160}
	>
		
		  <ESP32_S3_WROOM_1_N16R8 name="U1"
		  layer="bottom"
		  pcbX={100}
		  pcbY={60}
		 connections={{
 
	pin1:   "net.GND",
	pin2:   "net.VCC",
  pin39: "net.COL1", //"GPIO1",
  pin38: "net.COL2", //"GPIO2",
  pin15: "net.COL3", //"GPIO3",
  pin4:  "net.COL4", //"GPIO4",
  pin5:  "net.COL5", //"GPIO5",
  pin6:  "net.COL6", //"GPIO6",
  pin7:  "net.COL7", //"GPIO7",
  pin12: "net.COL8", //"GPIO8",
  pin17: "net.COL9", //"GPIO9",
  pin18: "net.COL10", //"GPIO10",
  pin19: "net.COL11", //"GPIO11",
  pin20: "net.COL12", //"GPIO12",
  pin21: "net.COL13", //"GPIO13",
  pin22: "net.COL14", //"GPIO14",
  pin8:  "net.COL15", //"GPIO15",
  pin9:  "net.COL16", //"GPIO16",
  pin10: "net.COL17", //"GPIO17",
  pin11: "net.COL18", //"GPIO18", 
  pin28: "net.ROW0", //"GPIO35",
  pin29: "net.ROW1", //"GPIO36",
  pin30: "net.ROW2", //"GPIO37",
  pin31: "net.ROW3", //"GPIO38",
  pin24: "net.ROW4", //"GPIO47",
  pin25: "net.ROW5", //"GPIO48"
  pin23: "net.COL6" //"GPIO21",
  
		}} 
		  />
    
    {/* Example connections */}
    <trace from={sel.U1.pin2} to="net.VCC" />
    <trace from={sel.U1.pin1} to="net.GND" />
		<KeyMatrix
			layout={layouts.oranboard}
			colToMicroPin={[
				"net.COL0",
				"net.COL1",
				"net.COL2",
				"net.COL3",
				"net.COL4",
				"net.COL5",
				"net.COL6",
				"net.COL7",
				"net.COL8",
				"net.COL9",
				"net.COL10",
				"net.COL11",
				"net.COL12",
				"net.COL13",
				"net.COL14",
				"net.COL15",
				"net.COL16",
				"net.COL17",
				"net.COL18",
			]}
			rowToMicroPin={[
				"net.ROW0",
				"net.ROW1",
				"net.ROW2",
				"net.ROW3",
				"net.ROW4",
				"net.ROW5",
				"net.ROW6",
				"net.ROW7"
			]}
		/>
	<TYPE_C_16PIN_2MD_073_
      name="USBPWR"
	  layer="top"
      pcbX={0}
      pcbY={80}
      pcbRotation="180deg"
    />
    <resistor
      name="R_CC1"
      resistance="5.1k"
      footprint="0603"
      supplierPartNumbers={{ jlcpcb: ["C125891"] }}
      pcbX={-48}
      pcbY={-10}
    />
    <resistor
      name="R_CC2"
      resistance="5.1k"
      footprint="0603"
      supplierPartNumbers={{ jlcpcb: ["C125891"] }}
      pcbX={-44.5}
      pcbY={-17}
    />

    {/* ================================================================ */}
    {/* 5V -> 3.3V BUCK (SY8088AAC, 3.3uH, 100k/22k feedback)            */}
    {/* ================================================================ */}
    <SY8088AAC name="U_BUCK" pcbX={-36.5} pcbY={-4} />
    <FXL0630_3R3_M name="L1" pcbX={-29} pcbY={-6} />
    <capacitor
      name="C_IN"
      capacitance="10uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C15850"] }}
      pcbX={-41}
      pcbY={-11}
    />
    <capacitor
      name="C_OUT"
      capacitance="22uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C45783"] }}
      pcbX={-27}
      pcbY={-13}
    />
    <capacitor
      name="C_OUT_HF"
      capacitance="100nF"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C1525"] }}
      pcbX={-31}
      pcbY={-13}
    />
    <resistor
      name="R_FB_TOP"
      resistance="100k"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25741"] }}
      pcbX={-36}
      pcbY={-13}
    />
    <resistor
      name="R_FB_BOT"
      resistance="22k"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25768"] }}
      pcbX={-36}
      pcbY={-10}
    />
    <resistor
      name="R_EN_BUCK"
      resistance="100k"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25741"] }}
      pcbX={-34.5}
      pcbY={-8}
    />
		<hole pcbX={-180} pcbY={-56} diameter="2.2mm" />
		<hole pcbX={115} pcbY={-32} diameter="2.2mm" />
		<hole pcbX={119} pcbY={26} diameter="2.2mm" />
	</board>
)
// export default () => (
// 	<board 
// 	// minTraceToPadEdgeClearance="0.5mm"
// 	// autorouterEffortLevel='100x'
// 	layers={2}
// 	// routingDisabled 
// 	minTraceWidth="0.5mm"
// 	>
		
// <testpoint name="pad1_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-61}pcbY={-10}layer="bottom"/>
// <testpoint name="pad1_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-58}pcbY={-10}layer="bottom"/>
// <testpoint name="pad2_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-42}pcbY={-10}layer="bottom"/>
// <testpoint name="pad2_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-39}pcbY={-10}layer="bottom"/>
// <testpoint name="pad3_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-23}pcbY={-10}layer="bottom"/>
// <testpoint name="pad3_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-20}pcbY={-10}layer="bottom"/>
// <testpoint name="pad4_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={20}pcbY={-10}layer="bottom"/>
// <testpoint name="pad4_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={22.5}pcbY={-10}layer="bottom"/>
// <testpoint name="pad5_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={39}pcbY={-10}layer="bottom"/>
// <testpoint name="pad5_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={42}pcbY={-10}layer="bottom"/>
// <testpoint name="pad6_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={58}pcbY={-10}layer="bottom"/>
// <testpoint name="pad6_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={60}pcbY={-10}layer="bottom"/>


// 	<trace name="trace_pad1_l" from=".K_N1_DIO > .pin2" to=".pad1_l > .pin1"/>
// 	<trace name="trace_pad1_r" from=".K_N1_DIO > .pin1" to=".pad1_r > .pin1"/>
// 	<trace name="trace_pad2_l" from=".K_N2_DIO > .pin2" to=".pad2_l > .pin1"/>
// 	<trace name="trace_pad2_r" from=".K_N2_DIO > .pin1" to=".pad2_r > .pin1"/>
// 	<trace name="trace_pad3_l" from=".K_N3_DIO > .pin2" to=".pad3_l > .pin1"/>
// 	<trace name="trace_pad3_r" from=".K_N3_DIO > .pin1" to=".pad3_r > .pin1"/>
// 	<trace name="trace_pad4_l" from=".K_N4_DIO > .pin2" to=".pad4_l > .pin1"/>
// 	<trace name="trace_pad4_r" from=".K_N4_DIO > .pin1" to=".pad4_r > .pin1"/>
// 	<trace name="trace_pad5_l" from=".K_N5_DIO > .pin2" to=".pad5_l > .pin1"/>
// 	<trace name="trace_pad5_r" from=".K_N5_DIO > .pin1" to=".pad5_r > .pin1"/>
// 	<trace name="trace_pad6_l" from=".K_N6_DIO > .pin2" to=".pad6_l > .pin1"/>
// 	<trace name="trace_pad6_r" from=".K_N6_DIO > .pin1" to=".pad6_r > .pin1"/>
// {/* -58,-10   -42,-10   -39,-10   -23, -10,       -20, -10,    20,-10,        22.5,-10,  39, -10,   42,-10,   58,-10,      60,-10 */}
// 	  <silkscreentext
//       pcbX={-30}
//       pcbY={20}
	
//       text="orans autocomplete keyboard v1 20260825"
//       fontSize={4}
//       anchorAlignment="center"
	  
//     />

// 		<pinheader 
//     name="J1"
//     pinCount={8}
//     pcbX={0}
// 	pcbY={-20}	
// 	pcbRotation="0deg"

//     gender="male"
//     pitch="2.54mm"
//     footprint="pinrow8_rows1"
//     doubleRow={true}
//     showSilkscreenPinLabels={true}
//     pinLabels={["VCC", "GND", "BTN1", "BTN2",  "BTN3", "BTN4","BTN5","BTN6"]}
//     doNotPlace 
//   />
 

// 	<trace from=".U1 > .3V3_OUT" to=".J1 > .VCC"/>
// 	<trace from=".U1 > .GND1" to=".J1 > .GND"/>
// 	<trace from=".U1 > .GP1" to=".J1 > .BTN1"/>
// 	<trace from=".U1 > .GP2" to=".J1 > .BTN2"/>
// 	<trace from=".U1 > .GP3" to=".J1 > .BTN3"/>
// 	<trace from=".U1 > .GP4" to=".J1 > .BTN4"/>
// 	<trace from=".U1 > .GP5" to=".J1 > .BTN5"/>
// 	<trace from=".U1 > .GP6" to=".J1 > .BTN6"/>



// 		<KeyMatrix
// 			pcbX={8.9}
// 			pcbY={15}
// 			layout={[[{"y":-1},"1","2","3",{"x":1.25},"4","5","6"]]}
// 			colToMicroPin={[
// 				"net.COL0",
// 				"net.COL1",
// 				"net.COL2",
// 				"net.COL3",
// 				"net.COL4",
// 				"net.COL5",
// 				"net.COL6"
// 			]}
// 			rowToMicroPin={[
// 				"net.ROW1"
// 			]}
      
// 		/>
// 		<PICO
// 			name="U1"
// 			pcbRotation="180deg"
// 			layer="bottom"
// 			pcbX={-100}
// 			pcbY={0}
// 			connections={{
// 				GP0: "net.COL0",
// 				GP1: "net.COL1",
// 				GP2: "net.COL2",
// 				GP3: "net.COL3",
// 				GP4: "net.COL4",
// 				GP5: "net.COL5",
// 				GP6: "net.COL6",
// 				GP15: "net.ROW1"
// 			}}
// 			// doNotPlace
       
// 		/>
// 		<hole pcbX={-120}  pcbY={20} diameter="3mm" />
// 		<hole pcbX={70}  pcbY={20} diameter="3mm" />
// 		<hole pcbX={70} pcbY={-14} diameter="3mm" />
// 		<hole pcbX={ -120} pcbY={-15} diameter="3mm" />
// 	</board>
// )
// // -120,20, 70,20,  70,-14,  -120,-15


// // <hole pcbX={-60} pcbY={-3} diameter="3.5mm" />
// // <hole pcbX={-40} pcbY={-3} diameter="3.5mm" />
// // <hole pcbX={-21} pcbY={-3} diameter="3.5mm" />
// //  <hole pcbX={22}  pcbY={-3} diameter="3.5mm" />
// // <hole pcbX={41}  pcbY={-3} diameter="3.5mm" />
// // <hole pcbX={60}  pcbY={-3} diameter="3.5mm" />


// // -60,-3  -40,-3   -21,-3  21, -3,   40,-3,  60,-3