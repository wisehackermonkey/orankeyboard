import { KeyMatrix } from "lib/KeyMatrix"
import { TYPE_C_16PIN_2MD_073_ } from "./imports/TYPE_C_16PIN_2MD_073_"
import { RP2350AEssentialKiCadReference } from "./RP2350A_Essential_KiCad_Reference.circuit"

const oranboard = [["F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","screenshot",{"x":0.25},"mute",{"n":true},"volumeup","volumedown",{"x":0.25},"⏪",{"n":true},"⏯️","⏩"],
[{"y":0.25,"w":2},"insert","1","2","3","4","5","6","7","8","9","0","interrobang",{"x":0.25},"7","8","9",{"x":0.25},"\n(","\n)",{"h":2},"delete"],
[{"w":2},"delete","~","`","{",{"a":5},"}",{"a":4},"<",">","[","]","-","+","underscore",{"x":0.25},"4",{"n":true},"5","6",{"x":0.25},"*","/"],
[{"w":2},"backspace","!","@","#","$","%","^","&","*","(",")","|",{"x":0.25},"1","2","3",{"x":0.25,"h":2},"+","-",{"h":2},"enter"],
[{"w":2},"tab","Q","W","E","R","T","Y","U","I","O","P",":",{"x":0.25,"w":2},"0","period",{"x":1.25},"equals"],
[{"w":2},"shift","A","S","D",{"n":true},"F","G","H",{"n":true},"J","K","L","?",";"],
[{"w":2,"n":true},"Ctrl","Z","X","C","V","B","N","M","comma","","slash","backslash",{"x":0.25,"h":2},"arrowleft","arrowup",{"h":2},"arrowright",{"x":0.25,"h":2},"start",{"a":5},"scrollup",{"a":4,"h":2},"end"],
["Esc","Win","Alt",{"w":6.25},"space","'","\"",{"w":1.75},"enter",{"x":1.25,"n":true},"arrowdown",{"x":2.25,"a":5,"n":true},"scrolldown"]]

const NUM_ROWS = 8
const NUM_COLS = 19

// Pin assignment (RP2350A has GPIO0-29):
//   rows    -> GPIO0  .. GPIO7
//   columns -> GPIO8  .. GPIO26
//   GPIO27-29 (ADC1-3) are left free on the headers.
// To target the RP2350B instead, just swap the component and (optionally)
// spread these over its extra GPIO30-47.
const rowGpios = Array.from({ length: NUM_ROWS }, (_, i) => i)
const colGpios = Array.from({ length: NUM_COLS }, (_, i) => NUM_ROWS + i)

// The reference circuit names the chip "U1" (unique on the board) and
// names GPIO26-29 with their ADC suffix.
const MCU = ".U1"
const adcSuffix: Record<number, string> = { 26: "_ADC0", 27: "_ADC1", 28: "_ADC2", 29: "_ADC3" }
const gpioPin = (n: number) => `${MCU} > .GPIO${n}${adcSuffix[n] ?? ""}`

// ---- Power section --------------------------------------------------------
// Pin names of the imported USB-C part. Adjust if your import labels differ.
const USBC = { vbus: "VBUS", gnd: "GND", cc1: "CC1", cc2: "CC2", shell: "SHELL" } as const

// Adjustable buck (TPS563201, 0.768 V feedback reference):
//   Vout = 0.768 * (1 + R_TOP / R_BOT)   ->  33k / 10k = 3.30 V
// Change R_TOP (or R_BOT) to change the output voltage.
const R_TOP = "33kohm"
const R_BOT = "10kohm"

const powerTrace = { thickness: "0.5mm" } as const
const sigTrace = { thickness: "0.2mm" } as const

const matrixTraceProps = { thickness: "0.15mm" } as const
const width = 400;
const height = 230;
export const RP2350Keyboard = () => (
  <board
    title="RP2350A Keyboard"
 	width={`${width}mm`}
    height={`${height}mm`}
    layers={2}
    thickness="1.6mm"
    minTraceWidth="0.1mm"
    defaultTraceWidth="0.15mm"
    minViaHoleDiameter="0.3mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.25mm"
    minViaPadDiameter="0.6mm"
    autorouterVersion="beta_pipeline9"
    schAutoLayoutEnabled
    placementDrcChecksDisabled
  >
    <net name="GND" isGroundNet />
    <net name="VBUS" isPowerNet nominalTraceWidth="0.3mm" />
    <net name="V3V3" isPowerNet />

    <autoroutingphase minTraceWidth="0.12mm" />

    {/* ---------------- USB-C, power only ---------------- */}
    <TYPE_C_16PIN_2MD_073_ name="J1" pcbX={-274} pcbY={60} pcbRotation={90} />
    <resistor name="R23" resistance="5.1kohm" footprint="0402" pcbX={-266} pcbY={66} />
    <resistor name="R24" resistance="5.1kohm" footprint="0402" pcbX={-266} pcbY={54} />
    <trace from={`.J1 > .${USBC.vbus}`} to="net.VBUS" {...powerTrace} />
    <trace from={`.J1 > .${USBC.gnd}`} to="net.GND" {...powerTrace} />
    <trace from={`.J1 > .${USBC.shell}`} to="net.GND" {...sigTrace} />
    {/* 5.1k pull-downs on CC1/CC2 make the board a sink that requests 5 V */}
    <trace from={`.J1 > .${USBC.cc1}`} to=".R23 > .pin1" {...sigTrace} />
    <trace from=".R23 > .pin2" to="net.GND" {...sigTrace} />
    <trace from={`.J1 > .${USBC.cc2}`} to=".R24 > .pin1" {...sigTrace} />
    <trace from=".R24 > .pin2" to="net.GND" {...sigTrace} />

    {/* ---------------- Adjustable buck: VBUS -> V3V3 ---------------- */}
    <chip
      name="U2"
      manufacturerPartNumber="TPS563201DDCR"
      footprint="sot23_6"
      pinLabels={{
        pin1: "GND",
        pin2: "SW",
        pin3: "VIN",
        pin4: "VFB",
        pin5: "EN",
        pin6: "VBST",
      }}
      pcbX={-255}
      pcbY={60}
    />
    <capacitor name="C20" capacitance="10uF" footprint="0805" pcbX={-261} pcbY={67} />
    <capacitor name="C21" capacitance="100nF" footprint="0402" pcbX={-250} pcbY={67} />
    <inductor name="L2" inductance="2.2uH" footprint="1210" pcbX={-245} pcbY={60} />
    <capacitor name="C22" capacitance="22uF" footprint="0805" pcbX={-238} pcbY={66} />
    <resistor name="R20" resistance={R_TOP} footprint="0402" pcbX={-255} pcbY={52} />
    <resistor name="R21" resistance={R_BOT} footprint="0402" pcbX={-249} pcbY={52} />
    <resistor name="R22" resistance="100kohm" footprint="0402" pcbX={-261} pcbY={54} />

    <trace from=".U2 > .VIN" to="net.VBUS" {...powerTrace} />
    <trace from=".C20 > .pin1" to="net.VBUS" {...powerTrace} />
    <trace from=".C20 > .pin2" to="net.GND" {...powerTrace} />
    <trace from=".U2 > .GND" to="net.GND" {...powerTrace} />
    <trace from=".R22 > .pin1" to="net.VBUS" {...sigTrace} />
    <trace from=".R22 > .pin2" to=".U2 > .EN" {...sigTrace} />
    <trace from=".U2 > .VBST" to=".C21 > .pin1" {...sigTrace} />
    <trace from=".C21 > .pin2" to=".U2 > .SW" {...sigTrace} />
    <trace from=".U2 > .SW" to=".L2 > .pin1" {...powerTrace} />
    <trace from=".L2 > .pin2" to="net.V3V3" {...powerTrace} />
    <trace from=".C22 > .pin1" to="net.V3V3" {...powerTrace} />
    <trace from=".C22 > .pin2" to="net.GND" {...powerTrace} />
    <trace from=".R20 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".R20 > .pin2" to=".U2 > .VFB" {...sigTrace} />
    <trace from=".R21 > .pin1" to=".U2 > .VFB" {...sigTrace} />
    <trace from=".R21 > .pin2" to="net.GND" {...sigTrace} />

    {/* MCU on the left edge, clear of the keyboard */}
    <RP2350AEssentialKiCadReference
      name="MCU_CORE"
      pcbX={-(width/2)+20}
      pcbY={height/2-20}
      pcbRotation={180}
      noConnectUnusedPins={false}
    />

    {/* Keyboard to the right of the MCU */}
    <KeyMatrix
      pcbX={19}
      pcbY={0}
      layout={oranboard}
      colToMicroPin={Array.from({ length: NUM_COLS }, (_, i) => `net.COL${i}`)}
      rowToMicroPin={Array.from({ length: NUM_ROWS }, (_, i) => `net.ROW${i}`)}
    />

    {/* Rows -> MCU */}
    {rowGpios.map((gpio, r) => (
      <trace
        key={`row${r}`}
        from={gpioPin(gpio)}
        to={`net.ROW${r}`}
        {...matrixTraceProps}
      />
    ))}

    {/* Columns -> MCU */}
    {colGpios.map((gpio, c) => (
      <trace
        key={`col${c}`}
        from={gpioPin(gpio)}
        to={`net.COL${c}`}
        {...matrixTraceProps}
      />
    ))}
  </board>
)

export default RP2350Keyboard