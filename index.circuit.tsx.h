import { parseKLELayout } from "./lib/keyboard"
import { TYPE_C_16PIN_2MD_073_ } from "./imports/TYPE_C_16PIN_2MD_073_"
import { TF_01A } from "./imports/TF_01A"
import { W25Q128JVSIQ } from "./imports/W25Q128JVSIQ"
import { AP2112K_3_3 } from "./imports/AP2112K_3_3"
import { SKRPACE010 } from "./imports/SKRPACE010"
import { RP2350BEssential } from "./RP2350B_Essential.circuit"
import { writerdeckLayout88 } from "./lib/writerdeckLayout88"
import { WriterdeckKeyboard } from "./WriterdeckKeyboard"

/**
 * WRITERDECK â€” a single-board writing deck
 * ========================================
 *
 * One 400 x 230 mm, 2-layer board that is the whole device:
 *
 *   centre/top   e-paper panel header (SPI) and the electronics bay
 *   centre/bottom 88-key keyboard (hot-swap sockets, per-key diode)
 *
 * Blocks
 * ------
 *   power      USB-C (#1, power only) -> Schottky OR -> AP2112K 3.3 V LDO
 *              USB-C (#2, data)         carries the RP2350 USB pair
 *   mcu        RP2350B QFN-80 + 1.1 V core buck, 12 MHz crystal, decoupling
 *   flash      W25Q128 128 Mbit QSPI boot flash
 *   storage    microSD socket, SPI mode
 *   display    8-pin 2.54 mm header for a 3.3 V SPI e-paper module
 *   keyboard   88 keys, 6 rows x 20 columns, COL2ROW diodes
 *
 * Physical layout (board coords are mm, origin at the board centre)
 * ----------------------------------------------------------------
 *   y = +115  ......... top edge .........
 *   y = +107..30   e-paper panel outline (mechanical), header at y = 24
 *   y = +85..65    MCU bay (x = 108..129), flash at x = 142
 *   y = +12..-107  keyboard deck: 18.25u x 6u = 352 x 114 mm
 *   y = -115  ........ bottom edge ........
 */

// ---------------------------------------------------------------------------
// mechanical
// ---------------------------------------------------------------------------
const BOARD_W = 400
const BOARD_H = 230
const MOUNT_HOLE_DIA = 3.2
const MOUNT_INSET = 8

// ---------------------------------------------------------------------------
// keyboard matrix
// ---------------------------------------------------------------------------
const LAYOUT = writerdeckLayout88
const KEYS = parseKLELayout(LAYOUT)

/** Deck is 6 rows x 20 columns; both numbers come from the layout itself. */
const NUM_ROWS = Math.max(...KEYS.map((k) => k.row)) + 1
const NUM_COLS = Math.max(...KEYS.map((k) => k.col)) + 1

// A matrix needs every key on a unique (row, column) intersection - otherwise
// two keys are indistinguishable when scanned. Fail the build loudly instead of
// shipping a board with a dead key.
{
  const seen = new Set<string>()
  for (const key of KEYS) {
    const id = `${key.row},${key.col}`
    if (seen.has(id)) {
      throw new Error(
        `Writerdeck matrix collision: ${key.name} and another key both sit on row ${key.row} / column ${key.col}. ` +
          `Adjust the KLE layout in lib/writerdeckLayout88.ts (see the "Grid alignment" note there).`,
      )
    }
    seen.add(id)
  }
}

/**
 * Deck position on the board.
 *
 * `KeyMatrix` centres the deck on the midpoint of its outermost key *centres*,
 * which is not the midpoint of the deck outline, so the group origin ends up
 * offset by half a key unit. The offsets below are calibrated against the
 * rendered board (build output, measurement): they put the 352.4 x 114.3 mm
 * deck outline dead centre in x and leave 9 mm below the bottom row's diodes.
 */
const KEY_X = 9.5
const KEY_Y = -35

// ---------------------------------------------------------------------------
// GPIO map â€” the single source of truth for what is wired where
// ---------------------------------------------------------------------------
const GPIO = {
  /** row drives, scanned low one at a time */
  rows: Array.from({ length: NUM_ROWS }, (_, i) => i), // GPIO0..GPIO5
  /** column reads, pull-ups enabled internally */
  cols: Array.from({ length: NUM_COLS }, (_, i) => NUM_ROWS + i), // GPIO6..GPIO25
  // microSD, SPI0
  sdSck: 26,
  sdMosi: 27,
  sdMiso: 28,
  sdCs: 29,
  sdCd: 30,
  // e-paper, SPI1
  einkSck: 31,
  einkMosi: 32,
  einkCs: 33,
  einkDc: 34,
  einkRst: 35,
  einkBusy: 36,
} as const

/**
 * RP2350B pin label for a GPIO. GPIO40-47 also expose the ADC channels, but
 * those are *separate aliases* on the same pin ("ADC0".."ADC7"), not part of
 * the pin name, so `.U1 > .GPIO40` is the selector to use.
 */
const gpio = (n: number) => `GPIO${n}`

/** Every GPIO the deck does not use â€” keeps the netlist clean. */
const UNUSED_GPIO = [37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47].map(gpio)

// ---------------------------------------------------------------------------
// keyboard harness header
// ---------------------------------------------------------------------------
/**
 * `J_EXP` - the 27-pin 2.54 mm header in the middle of the board, next to the
 * e-paper connector, that carries the whole key matrix:
 *
 *     pin 1        GND
 *     pins 2-7     ROW0..ROW5
 *     pins 8-27    COL0..COL19
 *
 * Nothing in the matrix runs straight to the MCU. Each row/column line ends on
 * this header, and a second trace picks it up from the header pin and runs to
 * the matching RP2350B GPIO - so the deck is one connector away from the logic,
 * can be buzzed out with a meter, or driven from a ribbon cable.
 *
 * `net` is the matrix net the deck wire terminates on, `gpio` the RP2350B pin
 * the header pin is tied to (undefined for the ground pin).
 */
const EXP_PINS: { label: string; net: string; gpio?: number }[] = [
  { label: "GND", net: "GND" },
  ...GPIO.rows.map((gpio, r) => ({ label: `ROW${r}`, net: `ROW${r}`, gpio })),
  ...GPIO.cols.map((gpio, c) => ({ label: `COL${c}`, net: `COL${c}`, gpio })),
]

// ---------------------------------------------------------------------------
// trace styles
// ---------------------------------------------------------------------------
const powerTrace = { thickness: "0.5mm" } as const
const sigTrace = { thickness: "0.2mm" } as const

// ---------------------------------------------------------------------------
// positions
// ---------------------------------------------------------------------------
const POS = {
  usbPower: { x: -192, y: 82, rot: 270 },
  usbData: { x: 192, y: 82, rot: 90 },
  ldo: { x: -160, y: 84 },
  sd: { x: -186, y: 55, rot: 270 },
  mcu: { x: 120, y: 74 },
  flash: { x: 142, y: 90 },
  display: { x: 0, y: 24 },
  expansion: { x: 0, y: 17 },
  run: { x: 168, y: 100 },
  bootsel: { x: 178, y: 100 },
} as const

export const Writerdeck = () => (
  <board
    title="Writerdeck"
    width={`${BOARD_W}mm`}
    height={`${BOARD_H}mm`}
    layers={2}
    thickness="1.6mm"
    minTraceWidth="0.1mm"
    defaultTraceWidth="0.15mm"
    minViaHoleDiameter="0.3mm"
    minViaPadDiameter="0.6mm"
    minViaHoleEdgeToViaHoleEdgeClearance="0.25mm"
    // autorouterVersion="beta_pipeline1"
    schAutoLayoutEnabled
  >
    {/* ------------------------------------------------------------------ */}
    {/* rails                                                              */}
    {/* ------------------------------------------------------------------ */}
    <net name="GND" isGroundNet />
    <net name="VBUS_A" isPowerNet nominalTraceWidth="0.5mm" />
    <net name="VBUS_B" isPowerNet nominalTraceWidth="0.5mm" />
    <net name="VBUS" isPowerNet nominalTraceWidth="0.5mm" />
    <net name="V3V3" isPowerNet nominalTraceWidth="0.4mm" />
    <net name="USB_DP_OUT" />
    <net name="USB_DM_OUT" />
    <net name="QSPI_SS" />
    <net name="SD_SCK" />
    <net name="SD_MOSI" />
    <net name="SD_MISO" />
    <net name="SD_CS" />
    <net name="SD_CD" />
    <net name="EINK_SCK" />
    <net name="EINK_MOSI" />
    <net name="EINK_CS" />
    <net name="EINK_DC" />
    <net name="EINK_RST" />
    <net name="EINK_BUSY" />
        {/* The 26 matrix nets are routed in their own autorouting phase (1), so
        the deck's ~200 connections never compete with the rest of the board
        for the router's capacity. See WriterdeckKeyboard.tsx. */}
    {Array.from({ length: NUM_ROWS }, (_, r) => (
      <net key={`ROW${r}`} name={`ROW${r}`} routingPhaseIndex={1} />
    ))}
    {Array.from({ length: NUM_COLS }, (_, c) => (
      <net key={`COL${c}`} name={`COL${c}`} routingPhaseIndex={1} />
    ))}

    {/* Phase 1 = the keyboard deck: routed first, as its own problem, with
        tolerances tuned for a 19.05 mm key grid. Everything else is left
        unphased and routed afterwards against the finished matrix. */}
    <autoroutingphase
      phaseIndex={1}
      minTraceWidth="0.2mm"
      minTraceToPadEdgeClearance="0.10mm"
      minPadEdgeToPadEdgeClearance="0.10mm"
      minViaEdgeToPadEdgeClearance="0.10mm"
    />

    <schematicsection name="Power" displayName="Power" />
    <schematicsection name="MCU" displayName="RP2350B core" />
    <schematicsection name="Flash" displayName="QSPI flash" />
    <schematicsection name="Storage" displayName="microSD" />
    <schematicsection name="Display" displayName="e-paper" />
    <schematicsection name="System" displayName="Run / boot" />
    <schematicsection name="Expansion" displayName="Expansion header" />

    {/* ------------------------------------------------------------------ */}
    {/* mechanical                                                         */}
    {/* ------------------------------------------------------------------ */}
    {[
      [-BOARD_W / 2 + MOUNT_INSET, BOARD_H / 2 - MOUNT_INSET],
      [BOARD_W / 2 - MOUNT_INSET, BOARD_H / 2 - MOUNT_INSET],
      [-BOARD_W / 2 + MOUNT_INSET, -BOARD_H / 2 + MOUNT_INSET],
      [BOARD_W / 2 - MOUNT_INSET, -BOARD_H / 2 + MOUNT_INSET],
    ].map(([x, y], i) => (
      <hole
        key={`MH${i + 1}`}
        name={`MH${i + 1}`}
        diameter={`${MOUNT_HOLE_DIA}mm`}
        pcbX={x}
        pcbY={y}
      />
    ))}

    {/* ================================================================== */}
    {/* POWER                                                              */}
    {/* ================================================================== */}
    {/* USB-C #1 â€” power only. Both CC pins get their own 5.1 k pull-down,
        which is what tells a USB-C charger to supply 5 V. */}
    <TYPE_C_16PIN_2MD_073_
      name="J_USB"
      layer="bottom"
      pcbX={POS.usbPower.x}
      pcbY={POS.usbPower.y}
      pcbRotation={POS.usbPower.rot}
      schSectionName="Power"
    />
    <trace name="J_USB_VBUS1" from=".J_USB > .VBUS1" to="net.VBUS_A" {...powerTrace} />
    <trace name="J_USB_VBUS2" from=".J_USB > .VBUS2" to="net.VBUS_A" {...powerTrace} />
    <trace name="J_USB_GND1" from=".J_USB > .GND1" to="net.GND" {...powerTrace} />
    <trace name="J_USB_GND2" from=".J_USB > .GND2" to="net.GND" {...powerTrace} />
    <trace name="J_USB_EH1" from=".J_USB > .EH1" to="net.GND" />
    <trace name="J_USB_EH2" from=".J_USB > .EH2" to="net.GND" />

    <resistor
      name="R5"
      layer="bottom"
      resistance="5.1kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25905"] }}
      pcbX={-186}
      pcbY={96}
      schSectionName="Power"
    />
    <resistor
      name="R6"
      layer="bottom"
      resistance="5.1kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25905"] }}
      pcbX={-181}
      pcbY={96}
      schSectionName="Power"
    />
    <trace name="J_USB_CC1" from=".J_USB > .CC1" to=".R5 > .pin1" />
    <trace name="R5_GND" from=".R5 > .pin2" to="net.GND" />
    <trace name="J_USB_CC2" from=".J_USB > .CC2" to=".R6 > .pin1" />
    <trace name="R6_GND" from=".R6 > .pin2" to="net.GND" />

    {/* USB-C #2 â€” data. Same CC sink resistors plus the USB 2.0 pair. */}
    <TYPE_C_16PIN_2MD_073_
      name="J_USB_DATA"
      layer="bottom"
      pcbX={POS.usbData.x}
      pcbY={POS.usbData.y}
      pcbRotation={POS.usbData.rot}
      schSectionName="Power"
    />
    <trace name="J_USB_DATA_VBUS1" from=".J_USB_DATA > .VBUS1" to="net.VBUS_B" {...powerTrace} />
    <trace name="J_USB_DATA_VBUS2" from=".J_USB_DATA > .VBUS2" to="net.VBUS_B" {...powerTrace} />
    <trace name="J_USB_DATA_GND1" from=".J_USB_DATA > .GND1" to="net.GND" {...powerTrace} />
    <trace name="J_USB_DATA_GND2" from=".J_USB_DATA > .GND2" to="net.GND" {...powerTrace} />
    <trace name="J_USB_DATA_EH1" from=".J_USB_DATA > .EH1" to="net.GND" />
    <trace name="J_USB_DATA_EH2" from=".J_USB_DATA > .EH2" to="net.GND" />
    <resistor
      name="R7"
      layer="bottom"
      resistance="5.1kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25905"] }}
      pcbX={183}
      pcbY={96}
      schSectionName="Power"
    />
    <resistor
      name="R8"
      layer="bottom"
      resistance="5.1kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25905"] }}
      pcbX={188}
      pcbY={96}
      schSectionName="Power"
    />
    <trace name="J_USB_DATA_CC1" from=".J_USB_DATA > .CC1" to=".R7 > .pin1" />
    <trace name="R7_GND" from=".R7 > .pin2" to="net.GND" />
    <trace name="J_USB_DATA_CC2" from=".J_USB_DATA > .CC2" to=".R8 > .pin1" />
    <trace name="R8_GND" from=".R8 > .pin2" to="net.GND" />
    {/* D+/D- are duplicated on a USB-C receptacle (both orientations) */}
    <trace name="J_USB_DATA_DP1" from=".J_USB_DATA > .Dp1" to="net.USB_DP_OUT" {...sigTrace} />
    <trace name="J_USB_DATA_DP2" from=".J_USB_DATA > .Dp2" to="net.USB_DP_OUT" {...sigTrace} />
    <trace name="J_USB_DATA_DN1" from=".J_USB_DATA > .Dn1" to="net.USB_DM_OUT" {...sigTrace} />
    <trace name="J_USB_DATA_DN2" from=".J_USB_DATA > .Dn2" to="net.USB_DM_OUT" {...sigTrace} />

    {/* Two sockets, one 5 V rail: Schottky-OR the two VBUS inputs so the deck
        can be powered from either port (or both) without back-feeding. */}
    <diode
      name="D1"
      layer="bottom"
      footprint="sod323"
      supplierPartNumbers={{ jlcpcb: ["C8492"] }}
      manufacturerPartNumber="B5819W"
      pcbX={-176}
      pcbY={92}
      schSectionName="Power"
    />
    <diode
      name="D2"
      layer="bottom"
      footprint="sod323"
      supplierPartNumbers={{ jlcpcb: ["C8492"] }}
      manufacturerPartNumber="B5819W"
      pcbX={176}
      pcbY={92}
      schSectionName="Power"
    />
    <trace name="D1_ANODE" from=".D1 > .anode" to="net.VBUS_A" {...powerTrace} />
    <trace name="D1_CATHODE" from=".D1 > .cathode" to="net.VBUS" {...powerTrace} />
    <trace name="D2_ANODE" from=".D2 > .anode" to="net.VBUS_B" {...powerTrace} />
    <trace name="D2_CATHODE" from=".D2 > .cathode" to="net.VBUS" {...powerTrace} />

    {/* bulk input capacitor on the ORed rail */}
    <capacitor
      name="C19"
      layer="bottom"
      capacitance="10uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C15850"] }}
      maxVoltageRating="10V"
      pcbX={-176}
      pcbY={86}
      schSectionName="Power"
      maxDecouplingTraceLength={15}
    />
    <trace name="C19_VBUS" from=".C19 > .pin1" to="net.VBUS" {...powerTrace} />
    <trace name="C19_GND" from=".C19 > .pin2" to="net.GND" {...powerTrace} />

    {/* 3.3 V regulator */}
    <AP2112K_3_3
      name="U_3V3"
      layer="bottom"
      pcbX={POS.ldo.x}
      pcbY={POS.ldo.y}
      schSectionName="Power"
    />
    <trace name="U_3V3_VIN" from=".U_3V3 > .VIN" to="net.VBUS" {...powerTrace} />
    <trace name="U_3V3_EN" from=".U_3V3 > .EN" to="net.VBUS" />
    <trace name="U_3V3_GND" from=".U_3V3 > .GND" to="net.GND" {...powerTrace} />
    <trace name="U_3V3_VOUT" from=".U_3V3 > .VOUT" to="net.V3V3" {...powerTrace} />
    <capacitor
      name="C20"
      layer="bottom"
      capacitance="4.7uF"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C82453"] }}
      maxVoltageRating="10V"
      pcbX={-166}
      pcbY={90}
      schSectionName="Power"
      maxDecouplingTraceLength={15}
    />
    <trace name="C20_VBUS" from=".C20 > .pin1" to="net.VBUS" />
    <trace name="C20_GND" from=".C20 > .pin2" to="net.GND" />
    <capacitor
      name="C21"
      layer="bottom"
      capacitance="4.7uF"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C82453"] }}
      maxVoltageRating="10V"
      pcbX={-154}
      pcbY={90}
      schSectionName="Power"
      maxDecouplingTraceLength={15}
    />
    <trace name="C21_V3V3" from=".C21 > .pin1" to="net.V3V3" />
    <trace name="C21_GND" from=".C21 > .pin2" to="net.GND" />
    <capacitor
      name="C22"
      layer="bottom"
      capacitance="10uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C15850"] }}
      maxVoltageRating="10V"
      pcbX={-147}
      pcbY={84}
      schSectionName="Power"
      maxDecouplingTraceLength={15}
    />
    <trace name="C22_V3V3" from=".C22 > .pin1" to="net.V3V3" />
    <trace name="C22_GND" from=".C22 > .pin2" to="net.GND" />

    {/* power LED â€” 3.3 V rail present */}
    <resistor
      name="R9"
      layer="bottom"
      resistance="1kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C106235"] }}
      pcbX={-160}
      pcbY={76}
      schSectionName="Power"
    />
    <led
      name="D_PWR"
      layer="bottom"
      color="red"
      footprint="0603"
      supplierPartNumbers={{ jlcpcb: ["C965799"] }}
      manufacturerPartNumber="XL-1608SURC-06"
      pcbX={-166}
      pcbY={76}
      schSectionName="Power"
    />
    <trace name="R9_V3V3" from=".R9 > .pin1" to="net.V3V3" />
    <trace name="R9_LED" from=".R9 > .pin2" to=".D_PWR > .anode" />
    <trace name="D_PWR_GND" from=".D_PWR > .cathode" to="net.GND" />

    {/* ================================================================== */}
    {/* MICROCONTROLLER                                                    */}
    {/* ================================================================== */}
    <RP2350BEssential
      name="MCU_CORE"
      pcbX={POS.mcu.x}
      pcbY={POS.mcu.y}
      noConnect={[...UNUSED_GPIO, "SWCLK", "SWDIO"]}
    />

    {/* ================================================================== */}
    {/* QSPI BOOT FLASH                                                    */}
    {/* ================================================================== */}
    <W25Q128JVSIQ
      name="U2"
      layer="bottom"
      pcbX={POS.flash.x}
      pcbY={POS.flash.y}
      schSectionName="Flash"
    />
    <trace name="QSPI_SD0_FLASH" from=".U1 > .QSPI_SD0" to=".U2 > .DI" {...sigTrace} />
    <trace name="QSPI_SD1_FLASH" from=".U1 > .QSPI_SD1" to=".U2 > .DO" {...sigTrace} />
    <trace name="QSPI_SD2_FLASH" from=".U1 > .QSPI_SD2" to=".U2 > .WP" {...sigTrace} />
    <trace name="QSPI_SD3_FLASH" from=".U1 > .QSPI_SD3" to=".U2 > .HOLD" {...sigTrace} />
    <trace name="QSPI_SCLK_FLASH" from=".U1 > .QSPI_SCLK" to=".U2 > .CLK" {...sigTrace} />
    <trace name="QSPI_SS_FLASH" from=".U1 > .QSPI_SS" to="net.QSPI_SS" {...sigTrace} />
    <trace name="QSPI_SS_FLASH_CS" from="net.QSPI_SS" to=".U2 > .CS" {...sigTrace} />
    <trace name="U2_VCC" from=".U2 > .VCC" to="net.V3V3" />
    <trace name="U2_GND" from=".U2 > .GND" to="net.GND" />
    <capacitor
      name="C23"
      layer="bottom"
      capacitance="100nF"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C77014"] }}
      pcbX={135}
      pcbY={92}
      schSectionName="Flash"
      maxDecouplingTraceLength={15}
    />
    <trace name="C23_V3V3" from=".C23 > .pin1" to="net.V3V3" />
    <trace name="C23_GND" from=".C23 > .pin2" to="net.GND" />
    {/* QSPI_SS is also the BOOTSEL strap: a pull-up keeps the flash deselected. */}
    <resistor
      name="R11"
      layer="bottom"
      resistance="10kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25744"] }}
      pcbX={150}
      pcbY={88}
      schSectionName="Flash"
    />
    <trace name="R11_V3V3" from=".R11 > .pin1" to="net.V3V3" />
    <trace name="R11_CS" from=".R11 > .pin2" to="net.QSPI_SS" />

    {/* ================================================================== */}
    {/* MICROSD (SPI mode)                                                 */}
    {/* ================================================================== */}
    <TF_01A
      name="J_SD"
      layer="bottom"
      pcbX={POS.sd.x}
      pcbY={POS.sd.y}
      pcbRotation={POS.sd.rot}
      schSectionName="Storage"
    />
    <trace name="SD_VDD" from=".J_SD > .VDD" to="net.V3V3" />
    <trace name="SD_VSS" from=".J_SD > .VSS" to="net.GND" />
    <trace name="SD_GND1" from=".J_SD > .GND1" to="net.GND" />
    <trace name="SD_GND2" from=".J_SD > .GND2" to="net.GND" />
    <trace name="SD_GND3" from=".J_SD > .GND3" to="net.GND" />
    <trace name="SD_GND4" from=".J_SD > .GND4" to="net.GND" />
    {/* SPI mode: DAT3 acts as chip select, CMD as MOSI, DAT0 as MISO */}
    <trace name="J_SD_CS" from=".J_SD > .CDDAT3_CS" to="net.SD_CS" {...sigTrace} />
    <trace name="J_SD_SCK" from=".J_SD > .CLK_SCLK" to="net.SD_SCK" {...sigTrace} />
    <trace name="J_SD_MOSI" from=".J_SD > .CMD_DI" to="net.SD_MOSI" {...sigTrace} />
    <trace name="J_SD_MISO" from=".J_SD > .DAT0_D0" to="net.SD_MISO" {...sigTrace} />
    <trace name="J_SD_CD" from=".J_SD > .CD" to="net.SD_CD" {...sigTrace} />
    <capacitor
      name="C24"
      layer="bottom"
      capacitance="10uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C15850"] }}
      pcbX={-174}
      pcbY={58}
      schSectionName="Storage"
      maxDecouplingTraceLength={15}
    />
    <trace name="C24_V3V3" from=".C24 > .pin1" to="net.V3V3" />
    <trace name="C24_GND" from=".C24 > .pin2" to="net.GND" />
    <capacitor
      name="C25"
      layer="bottom"
      capacitance="100nF"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C77014"] }}
      pcbX={-170}
      pcbY={58}
      schSectionName="Storage"
      maxDecouplingTraceLength={15}
    />
    <trace name="C25_V3V3" from=".C25 > .pin1" to="net.V3V3" />
    <trace name="C25_GND" from=".C25 > .pin2" to="net.GND" />
    {/* pull-ups: CS stays deasserted while the MCU pin is an input at reset,
        and DI/DO/CD have defined idle levels */}
    {[
      { name: "R13", x: -174, net: "SD_CS", signal: "SD_CS_PU" },
      { name: "R14", x: -170, net: "SD_MOSI", signal: "SD_MOSI_PU" },
      { name: "R15", x: -166, net: "SD_MISO", signal: "SD_MISO_PU" },
      { name: "R16", x: -162, net: "SD_CD", signal: "SD_CD_PU" },
    ].map((r) => (
      <resistor
        key={r.name}
        name={r.name}
        layer="bottom"
        resistance="10kohm"
        footprint="0402"
        supplierPartNumbers={{ jlcpcb: ["C25744"] }}
        pcbX={r.x}
        pcbY={70}
        schSectionName="Storage"
      />
    ))}
    {[
      ["R13", "SD_CS"],
      ["R14", "SD_MOSI"],
      ["R15", "SD_MISO"],
      ["R16", "SD_CD"],
    ].map(([ref, net]) => (
      <trace key={`${ref}_pu`} name={`${ref}_PU`} from={`.${ref} > .pin1`} to="net.V3V3" />
    ))}
    {[
      ["R13", "SD_CS"],
      ["R14", "SD_MOSI"],
      ["R15", "SD_MISO"],
      ["R16", "SD_CD"],
    ].map(([ref, net]) => (
      <trace key={`${ref}_sig`} name={`${ref}_SIG`} from={`.${ref} > .pin2`} to={`net.${net}`} />
    ))}

    {/* ================================================================== */}
    {/* E-PAPER DISPLAY                                                    */}
    {/* ================================================================== */}
    {/* 8-pin 2.54 mm header for a 3.3 V SPI e-paper module (the modules
        sold with a 3.3 V / 5 V level-selector jumper work fine on 3.3 V). */}
    <pinheader
      name="J_DISP"      pinCount={8}
      pitch="2.54mm"
      footprint="pinrow8"
      gender="male"
      showSilkscreenPinLabels
      pinLabels={["VCC", "GND", "DIN", "CLK", "CS", "DC", "RST", "BUSY"]}
      pcbX={POS.display.x}
      pcbY={POS.display.y}
      schSectionName="Display"
    />
    <trace name="DISP_VCC" from=".J_DISP > .pin1" to="net.V3V3" />
    <trace name="DISP_GND" from=".J_DISP > .pin2" to="net.GND" />
    <trace name="DISP_DIN" from=".J_DISP > .pin3" to="net.EINK_MOSI" {...sigTrace} />
    <trace name="DISP_CLK" from=".J_DISP > .pin4" to="net.EINK_SCK" {...sigTrace} />
    <trace name="DISP_CS" from=".J_DISP > .pin5" to="net.EINK_CS" {...sigTrace} />
    <trace name="DISP_DC" from=".J_DISP > .pin6" to="net.EINK_DC" {...sigTrace} />
    <trace name="DISP_RST" from=".J_DISP > .pin7" to="net.EINK_RST" {...sigTrace} />
    <trace name="DISP_BUSY" from=".J_DISP > .pin8" to="net.EINK_BUSY" {...sigTrace} />
    <capacitor
      name="C26"
      layer="bottom"
      capacitance="10uF"
      footprint="0805"
      supplierPartNumbers={{ jlcpcb: ["C15850"] }}
      pcbX={-14}
      pcbY={24}
      schSectionName="Display"
      maxDecouplingTraceLength={15}
    />
    <trace name="C26_V3V3" from=".C26 > .pin1" to="net.V3V3" />
    <trace name="C26_GND" from=".C26 > .pin2" to="net.GND" />

    {/* ================================================================== */}
    {/* EXPANSION HEADER                                                   */}
    {/* ================================================================== */}
    {/* 27 pins, 2.54 mm, in the middle of the board next to the e-paper
        header, carrying the whole key matrix (see EXP_PINS above).
        Every row/column line stops here: one trace brings it from the deck,
        the next one takes it from this pad to the RP2350B. */}
    <pinheader
      name="J_EXP"
      layer="bottom"
      pinCount={27}
      pitch="2.54mm"
      footprint="pinrow27"
      gender="male"
      pinLabels={EXP_PINS.map((p) => p.label)}
      pcbX={POS.expansion.x}
      pcbY={POS.expansion.y}
      pcbRotation={0}
      schSectionName="Expansion"
    />
    {/* deck -> header */}
    {EXP_PINS.map((p, i) => (
      <trace
        key={`exp${i + 1}`}
        name={`J_EXP_${i + 1}`}
        from={`net.${p.net}`}
        to={`.J_EXP > .pin${i + 1}`}
        thickness="0.15mm"
      />
    ))}
    {/* header -> MCU. The MCU end joins the same net rather than the header
        pad, so every header pad carries exactly one trace (two traces into one
        2.54 mm pitch pad is what makes the autorouter choke); the copper still
        runs deck -> J_EXP -> RP2350B because the header pin is the only node
        between the two. */}
    {EXP_PINS.map((p, i) =>
      p.gpio === undefined ? null : (
        <trace
          key={`expmcu${i + 1}`}
          name={`J_EXP_${i + 1}_MCU`}
          from={`net.${p.net}`}
          to={`.U1 > .${gpio(p.gpio)}`}
          thickness="0.15mm"
        />
      ),
    )}

    {/* ================================================================== */}
    {/* RUN / BOOTSEL                                                      */}
    {/* ================================================================== */}
    <SKRPACE010
      name="U_RUN"
      layer="bottom"
      pcbX={POS.run.x}
      pcbY={POS.run.y}
      schSectionName="System"
    />
    <SKRPACE010
      name="U_BOOTSEL"
      layer="bottom"
      pcbX={POS.bootsel.x}
      pcbY={POS.bootsel.y}
      schSectionName="System"
    />
    {/* RUN: 10 k pull-up to 3.3 V, button to ground = reset */}
    <resistor
      name="R10"
      layer="bottom"
      resistance="10kohm"
      footprint="0402"
      supplierPartNumbers={{ jlcpcb: ["C25744"] }}
      pcbX={162}
      pcbY={96}
      schSectionName="System"
    />
    <trace name="R10_V3V3" from=".R10 > .pin1" to="net.V3V3" />
    <trace name="R10_RUN" from=".R10 > .pin2" to=".U1 > .RUN" />
    <trace name="RUN_BTN" from=".U_RUN > .pin1" to=".U1 > .RUN" />
    <trace name="RUN_BTN_GND" from=".U_RUN > .pin2" to="net.GND" />
    {/* BOOTSEL: pull QSPI_SS low at power-up to enter the USB bootloader */}
    <trace name="BOOTSEL_QSPI_SS" from=".U_BOOTSEL > .pin1" to="net.QSPI_SS" />
    <trace name="BOOTSEL_GND" from=".U_BOOTSEL > .pin2" to="net.GND" />

    {/* ================================================================== */}
    {/* MCU <-> BLOCK WIRING                                               */}
    {/* ================================================================== */}
    {/* microSD, SPI0 */}
    <trace name="U1_SD_SCK" from={`.U1 > .${gpio(GPIO.sdSck)}`} to="net.SD_SCK" {...sigTrace} />
    <trace name="U1_SD_MOSI" from={`.U1 > .${gpio(GPIO.sdMosi)}`} to="net.SD_MOSI" {...sigTrace} />
    <trace name="U1_SD_MISO" from={`.U1 > .${gpio(GPIO.sdMiso)}`} to="net.SD_MISO" {...sigTrace} />
    <trace name="U1_SD_CS" from={`.U1 > .${gpio(GPIO.sdCs)}`} to="net.SD_CS" {...sigTrace} />
    <trace name="U1_SD_CD" from={`.U1 > .${gpio(GPIO.sdCd)}`} to="net.SD_CD" {...sigTrace} />
    {/* e-paper, SPI1 */}
    <trace name="U1_EINK_SCK" from={`.U1 > .${gpio(GPIO.einkSck)}`} to="net.EINK_SCK" {...sigTrace} />
    <trace name="U1_EINK_MOSI" from={`.U1 > .${gpio(GPIO.einkMosi)}`} to="net.EINK_MOSI" {...sigTrace} />
    <trace name="U1_EINK_CS" from={`.U1 > .${gpio(GPIO.einkCs)}`} to="net.EINK_CS" {...sigTrace} />
    <trace name="U1_EINK_DC" from={`.U1 > .${gpio(GPIO.einkDc)}`} to="net.EINK_DC" {...sigTrace} />
    <trace name="U1_EINK_RST" from={`.U1 > .${gpio(GPIO.einkRst)}`} to="net.EINK_RST" {...sigTrace} />
    <trace name="U1_EINK_BUSY" from={`.U1 > .${gpio(GPIO.einkBusy)}`} to="net.EINK_BUSY" {...sigTrace} />

    {/* ================================================================== */}
    {/* KEYBOARD MATRIX                                                    */}
    {/* ================================================================== */}
    {/* 88 keys, each with its own 1N4148WS. The switch goes from its column
        line to the diode anode; the diode cathode drives the row line, so a
        key can never short two columns together (no ghosting).

        The whole deck is one block (`WriterdeckKeyboard`) and one autorouting
        phase: see `<autoroutingphase phaseIndex={1}>` above and the note in
        WriterdeckKeyboard.tsx. */}
    <WriterdeckKeyboard
      pcbX={KEY_X}
      pcbY={KEY_Y}
      numRows={NUM_ROWS}
      numCols={NUM_COLS}
    />
  </board>
)

export default Writerdeck
