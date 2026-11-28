import { RP2350A } from "./imports/RP2350A";
import { ABM8_272_T3 } from "./imports/ABM8_272_T3";
import type { ReactNode } from "react";

const unusedRp2350Pins = [
	"GPIO0",
	"GPIO1",
	"GPIO2",
	"GPIO3",
	"GPIO4",
	"GPIO5",
	"GPIO6",
	"GPIO7",
	"GPIO8",
	"GPIO9",
	"GPIO10",
	"GPIO11",
	"GPIO12",
	"GPIO13",
	"GPIO14",
	"GPIO15",
	"GPIO16",
	"GPIO17",
	"GPIO18",
	"GPIO19",
	"GPIO20",
	"GPIO21",
	"GPIO22",
	"GPIO23",
	"GPIO24",
	"GPIO25",
	"GPIO26_ADC0",
	"GPIO27_ADC1",
	"GPIO28_ADC2",
	"GPIO29_ADC3",
	"RUN",
	"SWCLK",
	"SWDIO",
	"QSPI_SD0",
	"QSPI_SD1",
	"QSPI_SD2",
	"QSPI_SD3",
	"QSPI_SCLK",
	"QSPI_SS",
] as const;

/** Center of the RP2350A (U1) inside the placement group, in mm. */
const MCU_CENTER = { x: 0, y: -1.1 } as const;

/** Distance every capacitor/resistor is pushed away from the MCU center, in mm. */
const SPREAD = 5;

/**
 * Radial spread: take the original position (x, y), find the unit vector
 * pointing from the MCU center to that position, and move the part
 * SPREAD mm further along it:
 *
 *   d   = (x - cx, y - cy)
 *   r   = sqrt(dx^2 + dy^2)
 *   new = (x, y) + SPREAD * d / r
 *
 * Every part moves by exactly SPREAD mm, so the layout expands evenly.
 */
const at = (x: number, y: number) => {
	const dx = x - MCU_CENTER.x;
	const dy = y - MCU_CENTER.y;
	const r = Math.hypot(dx, dy) || 1;
	return {
		pcbX: Number((x + (SPREAD * dx) / r).toFixed(3)),
		pcbY: Number((y + (SPREAD * dy) / r).toFixed(3)),
	};
};

// Passives are placed in one evenly spaced vertical line, LINE_HEIGHT mm tall,
// offset LINE_X mm to the right of the group origin.
const LINE_X = 10;
const LINE_HEIGHT = 70;
const linePartNames = ["R2", "R3", "R7", "R8", "C3", "C4", "C6", "C7", "C8", "C9", "C10", "C11", "C12", "C13", "C14", "C15", "C16", "C17", "C18", "C_IOVDD1"] as const;
const linePos = (name: (typeof linePartNames)[number]) => {
	const i = linePartNames.indexOf(name);
	const step = LINE_HEIGHT / (linePartNames.length - 1);
	return { pcbX:LINE_HEIGHT / 2 - i * step , pcbY: LINE_X };
};

export interface RP2350AEssentialKiCadReferenceProps {
	name?: string;
	pcbX?: number;
	pcbY?: number;
	pcbRotation?: number;
	noConnectUnusedPins?: boolean;
	children?: ReactNode;
}


/**
 * RP2350A essentials rebuilt as native tscircuit JSX.
 * Placement starts from the official Raspberry Pi KiCad reference, with local
 * spacing adjusted for the complete board. This is an ordinary placement group,
 * not a separately routed subcircuit. No manual copper paths or vias are used.
 */
export const RP2350AEssentialKiCadReference = ({
	name = "RP2350A_ESSENTIAL_REFERENCE",
	noConnectUnusedPins = true,
	children,
	...props
}: RP2350AEssentialKiCadReferenceProps = {}) => (
	<group
		name={name}
		{...props}
	>
		<net name="V1V1" isPowerNet />
		{/* RP2350 datasheet 6.3.8.1: clear copper immediately below LX and the
		    inductor on layer 2; retain the other layers for return connectivity. */}
		<keepout
			shape="rect"
			pcbX={2}
			pcbY={4.9}
			width="3.2mm"
			height="5mm"
			layers={["top"]}
		/>
		{/* Keep placement grouping, but route the MCU with the complete board.
		    There is no separate breakout route to freeze before local signals. */}
		<group
			name="U1_FANOUT"
			pcbX={0}
			pcbY={0}
		>
			<RP2350A
			layer="bottom"
				name="U1"
				pcbX={MCU_CENTER.x}
				pcbY={MCU_CENTER.y}
				pcbRotation={0}
				noConnect={noConnectUnusedPins ? [...unusedRp2350Pins] : undefined}
			/>
		<inductor
		layer="bottom"
			name="L1"
			inductance="3.3uH"
			maxCurrentRating="2.1A"
			footprint="res_p1.999996mm_pw0.999998mm_ph1.5999968mm"
			supplierPartNumbers={{ jlcpcb: ["C42411119"] }}
			manufacturerPartNumber="AOTA-B201610S3R3-101-T"
			pcbX={2}
			pcbY={6.5}
		/>
		<ABM8_272_T3 
		layer="bottom"
		name="X1" pcbX={0} pcbY={-12.4} />

		<resistor
			name="R2"
			layer="bottom"
			{...linePos("R2")}
			resistance="1kohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C106235"] }}
			tolerance="1%"
		/>
		<resistor
			name="R3"
			layer="bottom"
			{...linePos("R3")}
			resistance="33ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138002"] }}
			tolerance="1%"
		/>
		<resistor
			name="R7"
			layer="bottom"
			{...linePos("R7")}
			resistance="27ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138021"] }}
			tolerance="1%"
		/>
		<resistor
			name="R8"
			layer="bottom"
			{...linePos("R8")}
			resistance="27ohm"
			footprint="res_p0.8656mm_pw0.5657mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C138021"] }}
			tolerance="1%"
		/>

		<capacitor
			name="C3"
			layer="bottom"
			{...linePos("C3")}
			capacitance="15pF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C76950"] }}
			maxVoltageRating="50V"
		/>
		<capacitor
		layer="bottom"
			name="C4"
			{...linePos("C4")}
			capacitance="15pF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C76950"] }}
			maxVoltageRating="50V"
		/>
		<capacitor
		layer="bottom"
			name="C6"
			{...linePos("C6")}
			capacitance="4.7uF"
			// Murata GRM15 reflow lands: a=0.5, b=0.4, c=0.54 mm (spec p27).
			footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C7"
			{...linePos("C7")}
			capacitance="4.7uF"
			footprint="res_p0.9mm_pw0.4mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C8"
			{...linePos("C8")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C9"
			{...linePos("C9")}
			capacitance="4.7uF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C82453"] }}
			maxVoltageRating="6.3V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C10"
			{...linePos("C10")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C11"
			{...linePos("C11")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C12"
			{...linePos("C12")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C13"
			{...linePos("C13")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C14"
			{...linePos("C14")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C15"
			{...linePos("C15")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C16"
			{...linePos("C16")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C17"
			{...linePos("C17")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
		<capacitor
		layer="bottom"
			name="C18"
			{...linePos("C18")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>

		<capacitor
		layer="bottom"
			name="C_IOVDD1"
			{...linePos("C_IOVDD1")}
			capacitance="100nF"
			footprint="res_p0.8402mm_pw0.5mm_ph0.54mm"
			supplierPartNumbers={{ jlcpcb: ["C77014"] }}
			maxVoltageRating="25V"
			maxDecouplingTraceLength={15}
		/>
			{/* Route the dense MCU rails with the pad escapes so pipeline9 can
			    solve their shared channels instead of freezing the escapes first. */}
			<trace name="C_IOVDD1_V3V3" from=".C_IOVDD1 > .pin1" to=".U1 > .IOVDD1" thickness="0.1mm" />
			<trace name="C_IOVDD1_GND" from=".C_IOVDD1 > .pin2" to="net.GND" thickness="0.1mm" />
			<trace name="U1_GND" from=".U1 > .GND" to="net.GND" thickness="0.1mm" />
			<trace name="U1_VREG_PGND" from=".U1 > .VREG_PGND" to=".C6 > .pin2" maxViaCount={2} thickness="0.1mm" />

			<trace name="U1_IOVDD1" from=".U1 > .IOVDD1" to="net.V3V3" />
			<trace name="U1_IOVDD2" from=".U1 > .IOVDD2" to="net.V3V3" />
			<trace name="U1_IOVDD3" from=".U1 > .IOVDD3" to="net.V3V3" />
			<trace name="U1_IOVDD4" from=".U1 > .IOVDD4" to="net.V3V3" />
			<trace name="U1_IOVDD5" from=".U1 > .IOVDD5" to="net.V3V3" />
			<trace name="U1_IOVDD6" from=".U1 > .IOVDD6" to="net.V3V3" />
			<trace name="U1_ADC_AVDD" from=".U1 > .ADC_AVDD" to="net.V3V3" />
			<trace name="U1_VREG_VIN" from=".U1 > .VREG_VIN" to="net.V3V3" />
			<trace name="U1_USB_OTP_VDD" from=".U1 > .USB_OTP_VDD" to="net.V3V3" />
			<trace name="U1_QSPI_IOVDD" from=".U1 > .QSPI_IOVDD" to="net.V3V3" />

			{/* Complete core-voltage distribution after local decoupling routes. */}
			<trace name="U1_DVDD1" from=".C11 > .pin1" to="net.V1V1" />
			<trace name="U1_DVDD2" from=".C10 > .pin1" to="net.V1V1" />
			<trace name="U1_DVDD3" from=".C8 > .pin1" to="net.V1V1" />
			<trace name="U1_VREG_FB" from=".U1 > .VREG_FB" to=".C7 > .pin1" maxViaCount={8} thickness="0.1mm" />

			<trace name="VREG_CORE" from=".L1 > .pin1" to="net.V1V1" />
			<trace name="VREG_AVDD_R_IN" from=".R3 > .pin1" to="net.V3V3" />
			<trace name="VREG_AVDD_C_GND" from=".C9 > .pin2" to="net.GND" thickness="0.1mm" />

			<trace name="C6_V3V3" from=".C6 > .pin1" to=".U1 > .VREG_VIN" maxViaCount={8} thickness="0.1mm" />
			<trace name="C6_GND" from=".C6 > .pin2" to="net.GND" thickness="0.1mm" />
			<trace name="C7_V1V1" from=".C7 > .pin1" to=".L1 > .pin1" maxViaCount={8} thickness="0.1mm" />
			<trace name="C7_GND" from=".C7 > .pin2" to=".C6 > .pin2" maxViaCount={8} thickness="0.1mm" />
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

		</group>

		<trace name="VREG_LX" from=".U1 > .VREG_LX" to=".L1 > .pin2" maxViaCount={8} thickness="0.1mm" />
		<trace name="VREG_AVDD_R_OUT" from=".R3 > .pin2" to=".U1 > .VREG_AVDD" maxViaCount={8} thickness="0.1mm" />
		<trace name="VREG_AVDD_C" from=".C9 > .pin1" to=".U1 > .VREG_AVDD" maxViaCount={8} thickness="0.1mm" />

		<trace name="XIN" from=".U1 > .XIN" to=".X1 > .pin1" thickness="0.1mm" />
		<trace name="XOUT_MCU" from=".U1 > .XOUT" to=".R2 > .pin1" thickness="0.1mm" />
		<trace name="XOUT_CRYSTAL" from=".R2 > .pin2" to=".X1 > .pin3" thickness="0.1mm" />
		<trace name="C3_XIN" from=".C3 > .pin1" to=".U1 > .XIN" thickness="0.1mm" />
		<trace name="C3_GND" from=".C3 > .pin2" to=".X1 > .pin4" thickness="0.1mm" />
		<trace name="C4_XOUT" from=".C4 > .pin1" to=".X1 > .pin3" thickness="0.1mm" />
		<trace name="C4_GND" from=".C4 > .pin2" to="net.GND" thickness="0.1mm" />
		<trace name="X1_GND1" from=".X1 > .pin2" to="net.GND" thickness="0.1mm" />
		<trace name="X1_GND2" from=".X1 > .pin4" to="net.GND" thickness="0.1mm" />

		<trace name="USB_DP_MCU" from=".U1 > .USB_DP" to=".R7 > .pin1" />
		<trace name="USB_DP_OUTPUT" from=".R7 > .pin2" to="net.USB_DP_OUT" />
		<trace name="USB_DM_MCU" from=".U1 > .USB_DM" to=".R8 > .pin1" />
		<trace name="USB_DM_OUTPUT" from=".R8 > .pin2" to="net.USB_DM_OUT" />

		{children}
	</group>
);

export default () => (
	<board
		title="RP2350A Essential Native TSX Reference"
		// Outline widened so the passive line at x=+15mm sits on the board.
		width="50mm"
		height="70mm"
		layers={2}
		
		minTraceWidth="0.1mm"
		defaultTraceWidth="0.15mm"
		// autorouterVersion="beta_pipeline9"
	>
		<net name="GND" isGroundNet />
		<net name="V3V3" isPowerNet />
		<net name="USB_DP_OUT" />
		<net name="USB_DM_OUT" />
		<RP2350AEssentialKiCadReference pcbY={3} />
	</board>
);