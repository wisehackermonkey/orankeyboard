// export default () => (
//   <board>
//     <resistor resistance="1k" footprint="0402" name="R1" />
//     <capacitor capacitance="1000pF" footprint="0402" name="C1" />
//     <trace from=".R1 > .pin1" to=".C1 > .pin1" />
//   </board>
// )

// import { default60 } from "./keyboard-layouts/default60"
import { PICO } from "@tsci/seveibar.PICO"
import { KeyMatrix } from "@tsci/seveibar.keyboard-utils"
// import { SmdUsbC } from "@tsci/seveibar.smd-usb-c"


export default () => (
	<board 
	// minTraceToPadEdgeClearance="0.5mm"
	autorouterEffortLevel='100x'
	layers={2}
	// routingDisabled
	>
	  <pcbnotetext
      pcbX={0}
      pcbY={-17}
	
      text="orans autocomplete keyboard v1 20260816"
      fontSize={1.5}
      anchorAlignment="center"
    />

		<pinheader 
    name="J1"
    pinCount={8}
    pcbX={30}
	pcbY={-40}	
			pcbRotation="90deg"

    gender="male"
    pitch="2.54mm"
    footprint="pinrow8_rows1"
    doubleRow={true}
    showSilkscreenPinLabels={true}
    pinLabels={["VCC", "GND", "BTN1", "BTN2",  "BTN3", "BTN3", "BTN4","BTN5"]}
    doNotPlace 
  />
  <pinheader
    name="J2"
    pinCount={8}
    pcbX={-30}
		pcbY={-40}	
		  pcbRotation="90deg"
    gender="male"
    pitch="2.54mm"
    // footprint="jlcpcb:C19711766" //:pinrow8_rows1
    footprint="pinrow8_rows1"

    doubleRow={true}
    showSilkscreenPinLabels={true}
    pinLabels={["BTN6","BTN7","BTN8","BTN9", "BTN0","ROW1","ROW2","UNUSED"]}
    doNotPlace 
  />

	<trace from=".U1 > .3V3_OUT" to=".J1 > .VCC"/>
	<trace from=".U1 > .GND1" to=".J1 > .GND"/>
	<trace from=".U1 > .GP1" to=".J1 > .BTN1"/>
	<trace from=".U1 > .GP2" to=".J1 > .BTN2"/>
	<trace from=".U1 > .GP3" to=".J1 > .BTN3"/>
	<trace from=".U1 > .GP4" to=".J1 > .BTN4"/>
	<trace from=".U1 > .GP5" to=".J1 > .BTN5"/>

	<trace from=".U1 > .GP6" to=".J2 > .BTN6"/>

	<trace from=".U1 > .GP7" to=".J2 > .BTN7"/>
	<trace from=".U1 > .GP8" to=".J2 > .BTN8"/>
	<trace from=".U1 > .GP9" to=".J2 > .BTN9"/>

	<trace from=".U1 > .GP10" to=".J2 > .BTN0"/>
	<trace from=".U1 > .GP15" to=".J2 > .ROW1"/>
	<trace from=".U1 > .GP16" to=".J2 > .ROW2"/>
	<trace from=".U1 > .GP17" to=".J2 > .UNUSED"/>

	<keepout 
	
		shape="circle"
		// width="3mm"
		radius= "3mm"
		// height="3mm"
		pcbX={-12} pcbY={14}
		layers={["top", "bottom"]}
	/>

		<KeyMatrix
			pcbX={8.9}
			pcbY={15}
			layout={[[{"y":-1,"a":7},"1","2","3","4","5","6"],
["7","8",{"x":2},"9","0"]]}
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
			pcbRotation="270deg"
			layer="bottom"
			pcbX={0}
			pcbY={-40}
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
			doNotPlace
       
		/>
		<hole pcbX={60} pcbY={30} diameter="3mm" />
		<hole pcbX={60} pcbY={-60} diameter="3mm" />
		<hole pcbX={-50} pcbY={30} diameter="3mm" />
		<hole pcbX={-50} pcbY={-60} diameter="3mm" />

	</board>
)
