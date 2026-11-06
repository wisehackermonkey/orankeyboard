import { KeyMatrix } from "lib/KeyMatrix"
import { TYPE_C_16PIN_2MD_073_ } from "./imports/TYPE_C_16PIN_2MD_073_"
import { TF_01A } from "./imports/TF_01A"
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
//   columns -> GPIO8  .. GPIO25, plus GPIO29
//   SD card -> GPIO26 (SCK), GPIO27 (MOSI), GPIO28 (MISO)  [SPI1]
// To target the RP2350B instead, just swap the component and (optionally)
// spread these over its extra GPIO30-47.
const rowGpios = Array.from({ length: NUM_ROWS }, (_, i) => i)
const colGpios = [...Array.from({ length: NUM_COLS - 1 }, (_, i) => NUM_ROWS + i), 29]

// The reference circuit names the chip "U1" (unique on the board) and
// names GPIO26-29 with their ADC suffix.
const MCU = ".U1"
const adcSuffix: Record<number, string> = { 26: "_ADC0", 27: "_ADC1", 28: "_ADC2", 29: "_ADC3" }
const gpioPin = (n: number) => `${MCU} > .GPIO${n}${adcSuffix[n] ?? ""}`

const BOARD_W = 400
const BOARD_H = 230

const mcu_x = -(BOARD_W/2)+20+60
const mcu_y = BOARD_H/2-30
// SD card: top-left corner, slot  opening toward the top edge.
// Rotate in 90-degree steps if the TF_01A footprint opens the wrong way.
const SD_ROT = 180
const SD_X = -BOARD_W / 2 +60 
const SD_Y = BOARD_H / 2 - 10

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

export const RP2350Keyboard = () => (
  <board
    title="RP2350A Keyboard"
    width={`${BOARD_W}mm`}
    height={`${BOARD_H}mm`}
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
    // routingDisabled={false} 
  >
    <net name="GND" isGroundNet />
    <net name="VBUS" isPowerNet nominalTraceWidth="0.3mm" />
    <net name="V3V3" isPowerNet />

    <autoroutingphase minTraceWidth="0.12mm" />

    {/* ---------------- USB-C, power only ---------------- */}
    <TYPE_C_16PIN_2MD_073_ 
    layer="bottom"
    name="J1" pcbX={-BOARD_W/2+5.5} pcbY={75} pcbRotation={270} />
    <resistor layer="bottom" name="R23" resistance="5.1kohm" footprint="0402" pcbX={-157.83} pcbY={97.6} />
    <resistor layer="bottom" name="R24" resistance="5.1kohm" footprint="0402" pcbX={-184.23} pcbY={90.8} />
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
      layer="bottom"
      pinLabels={{
        pin1: "GND",
        pin2: "SW",
        pin3: "VIN",
        pin4: "VFB",
        pin5: "EN",
        pin6: "VBST",
      }}
      pcbX={-175.53}
      pcbY={82.9}
    />
    <capacitor layer="bottom" name="C20" capacitance="10uF" footprint="0805" pcbX={-184.23} pcbY={105.4} />
    <capacitor layer="bottom" name="C21" capacitance="100nF" footprint="0402" pcbX={-175.53} pcbY={105.4} />
    <inductor layer="bottom" name="L2" inductance="2.2uH" footprint="1210" pcbX={-157.83} pcbY={105.4} />
    <capacitor layer="bottom" name="C22" capacitance="22uF" footprint="0805" pcbX={-166.83} pcbY={105.4} />
    <resistor layer="bottom" name="R20" resistance={R_TOP} footprint="0402" pcbX={-184.23} pcbY={97.6} />
    <resistor layer="bottom" name="R21" resistance={R_BOT} footprint="0402" pcbX={-175.53} pcbY={97.6} />
    <resistor layer="bottom" name="R22" resistance="100kohm" footprint="0402" pcbX={-166.83} pcbY={97.6} />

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

    {/* ---------------- microSD (SPI mode) ---------------- */}
    <TF_01A name="J2" layer="bottom" pcbX={SD_X} pcbY={SD_Y} pcbRotation={SD_ROT} />
    <capacitor layer="bottom" name="C30" capacitance="10uF" footprint="0805" pcbX={-143} pcbY={94} />
    <capacitor layer="bottom" name="C31" capacitance="100nF" footprint="0402" pcbX={-138} pcbY={94} />
    <resistor layer="bottom" name="R30" resistance="10kohm" footprint="0402" pcbX={-175.53} pcbY={90.8} />
    <resistor layer="bottom" name="R31" resistance="10kohm" footprint="0402" pcbX={-166.83} pcbY={90.8} />
    <resistor layer="bottom" name="R32" resistance="10kohm" footprint="0402" pcbX={-157.83} pcbY={90.8} />
    <resistor layer="bottom" name="R33" resistance="10kohm" footprint="0402" pcbX={-184.23} pcbY={82.9} />

    <trace from=".J2 > .VDD" to="net.V3V3" {...sigTrace} />
    <trace from=".C30 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".C30 > .pin2" to="net.GND" {...sigTrace} />
    <trace from=".C31 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".C31 > .pin2" to="net.GND" {...sigTrace} />
    <trace from=".J2 > .VSS" to="net.GND" {...sigTrace} />
    <trace from=".J2 > .GND1" to="net.GND" {...sigTrace} />
    <trace from=".J2 > .GND2" to="net.GND" {...sigTrace} />
    <trace from=".J2 > .GND3" to="net.GND" {...sigTrace} />
    <trace from=".J2 > .GND4" to="net.GND" {...sigTrace} />
    {/* SPI mode: chip-select (DAT3/CS) is tied low, see note in the reply */}
    <trace from=".J2 > .CDDAT3_CS" to="net.GND" {...sigTrace} />
    {/* SPI1: SCK=GPIO26, MOSI=GPIO27, MISO=GPIO28 */}
    <trace from={gpioPin(26)} to=".J2 > .CLK_SCLK" {...matrixTraceProps} />
    <trace from={gpioPin(27)} to=".J2 > .CMD_DI" {...matrixTraceProps} />
    <trace from={gpioPin(28)} to=".J2 > .DAT0_D0" {...matrixTraceProps} />
    {/* Pull-ups on DI, DO, DAT1, DAT2 */}
    <trace from=".R30 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".R30 > .pin2" to=".J2 > .CMD_DI" {...sigTrace} />
    <trace from=".R31 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".R31 > .pin2" to=".J2 > .DAT0_D0" {...sigTrace} />
    <trace from=".R32 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".R32 > .pin2" to=".J2 > .DAT1_RSV" {...sigTrace} />
    <trace from=".R33 > .pin1" to="net.V3V3" {...sigTrace} />
    <trace from=".R33 > .pin2" to=".J2 > .DAT2_RSV" {...sigTrace} />

    {/* MCU on the left edge, clear of the keyboard */}
    <RP2350AEssentialKiCadReference
      name="MCU_CORE"
    	pcbX={mcu_x}
      pcbY={mcu_y}
      pcbRotation={180}
      noConnectUnusedPins={false}
    />

    {/* Keyboard to the right of the MCU */}
    <KeyMatrix
      pcbX={0}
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