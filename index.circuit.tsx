import { PICO } from "@tsci/seveibar.PICO"
import { KeyMatrix } from "@tsci/seveibar.keyboard-utils"
import { Board } from "tscircuit"


export default () => (
	<board 
	// minTraceToPadEdgeClearance="0.5mm"
	// autorouterEffortLevel='100x'
	layers={2}
	// routingDisabled 
	defaultTraceWidth="0.5m"
	>
<testpoint name="pad1_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-61}pcbY={-10}layer="bottom"/>
<testpoint name="pad1_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-58}pcbY={-10}layer="bottom"/>
<testpoint name="pad2_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-42}pcbY={-10}layer="bottom"/>
<testpoint name="pad2_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-39}pcbY={-10}layer="bottom"/>
<testpoint name="pad3_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-23}pcbY={-10}layer="bottom"/>
<testpoint name="pad3_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={-20}pcbY={-10}layer="bottom"/>
<testpoint name="pad4_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={20}pcbY={-10}layer="bottom"/>
<testpoint name="pad4_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={22.5}pcbY={-10}layer="bottom"/>
<testpoint name="pad5_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={39}pcbY={-10}layer="bottom"/>
<testpoint name="pad5_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={42}pcbY={-10}layer="bottom"/>
<testpoint name="pad6_l"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={58}pcbY={-10}layer="bottom"/>
<testpoint name="pad6_r"footprintVariant="pad"padShape="rect"width="1.5mm"height="0.8mm"pcbX={60}pcbY={-10}layer="bottom"/>

{/* -58,-10   -42,-10   -39,-10   -23, -10,       -20, -10,    20,-10,        22.5,-10,  39, -10,   42,-10,   58,-10,      60,-10 */}
	  <silkscreentext
      pcbX={0}
      pcbY={15}
	
      text="orans autocomplete keyboard v1 20260816"
      fontSize={1.5}
      anchorAlignment="center"
    />

		<pinheader 
    name="J1"
    pinCount={8}
    pcbX={0}
	pcbY={-15}	
	pcbRotation="0deg"

    gender="male"
    pitch="2.54mm"
    footprint="pinrow8_rows1"
    doubleRow={true}
    showSilkscreenPinLabels={true}
    pinLabels={["VCC", "GND", "BTN1", "BTN2",  "BTN3", "BTN4","BTN5","BTN6"]}
    doNotPlace 
  />
 

	<trace from=".U1 > .3V3_OUT" to=".J1 > .VCC"/>
	<trace from=".U1 > .GND1" to=".J1 > .GND"/>
	<trace from=".U1 > .GP1" to=".J1 > .BTN1"/>
	<trace from=".U1 > .GP2" to=".J1 > .BTN2"/>
	<trace from=".U1 > .GP3" to=".J1 > .BTN3"/>
	<trace from=".U1 > .GP4" to=".J1 > .BTN4"/>
	<trace from=".U1 > .GP5" to=".J1 > .BTN5"/>
	<trace from=".U1 > .GP6" to=".J1 > .BTN6"/>



		<KeyMatrix
			pcbX={8.9}
			pcbY={15}
			layout={[[{"y":-1},"1","2","3",{"x":1.25},"4","5","6"]]}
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
				"net.COL10"
			]}
			rowToMicroPin={[
				"net.ROW1",
				"net.ROW2"
			]}
      
		/>
		<PICO
			name="U1"
			pcbRotation="180deg"
			layer="bottom"
			pcbX={-100}
			pcbY={0}
			connections={{
				GP0: "net.COL0",
				GP1: "net.COL1",
				GP2: "net.COL2",
				GP3: "net.COL3",
				GP4: "net.COL4",
				GP5: "net.COL5",
				GP6: "net.COL6",
				GP7: "net.COL7",
				GP8: "net.COL8",
				GP9: "net.COL9",
				GP10: "net.COL10",
				GP15: "net.ROW1",
				GP16: "net.ROW2"
			}}
			// doNotPlace
       
		/>
		<hole pcbX={-120}  pcbY={20} diameter="3mm" />
		<hole pcbX={70}  pcbY={20} diameter="3mm" />
		<hole pcbX={70} pcbY={-14} diameter="3mm" />
		<hole pcbX={ -120} pcbY={-15} diameter="3mm" />

	</board>
)
// -120,20, 70,20,  70,-14,  -120,-15
