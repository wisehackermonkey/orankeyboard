import { KeyMatrix } from "lib/KeyMatrix"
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
    // allowBlindAndBuriedVias={false}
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