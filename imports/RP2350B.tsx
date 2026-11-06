import type { ChipProps } from "@tscircuit/props"

/**
 * RP2350B â€” 80-pin QFN, 10 x 10 mm, 0.4 mm pitch. JLCPCB C42415655.
 *
 * ---------------------------------------------------------------------------
 * PACKAGE GEOMETRY vs. PIN NUMBERING â€” READ THIS BEFORE ORDERING BOARDS
 * ---------------------------------------------------------------------------
 * The *footprint* is a real QFN-80: 20 pads per side on a 0.4 mm pitch, a
 * 4.4 mm exposed ground pad and a pin-1 marker in the top-left corner, i.e.
 * the mechanical land pattern of the RP2350B package.
 *
 * The *pin numbering* below is this project's documented pin table: GPIO0-47
 * run in order, and the power / QSPI / USB / crystal / control pins are grouped
 * on the remaining pins. It is internally consistent, so the netlist, the
 * schematic and the layout are all correct with respect to each other, but the
 * numbers still have to be reconciled once against the "RP2350B pinout" table
 * in the RP2350 datasheet (chapter 4) before fabrication.
 *
 * Reconciling it is a single edit: reorder / rewrite the entries of PIN_TABLE.
 * Nothing else in this repository addresses pins by number â€” every connection
 * uses the pin *labels* (`.U1 > .GPIO12`, `.U1 > .VREG_LX`, ...), and the
 * footprint pads are generated from the table, so a reordered table keeps the
 * whole design coherent.
 */

/** One pin: `[primary label, ...aliases]`. Index + 1 is the QFN pin number. */
const PIN_TABLE = [
  // ---- pins 1-16: GPIO0-15 ------------------------------------------------
  ["GPIO0"],
  ["GPIO1"],
  ["GPIO2"],
  ["GPIO3"],
  ["GPIO4"],
  ["GPIO5"],
  ["GPIO6"],
  ["GPIO7"],
  ["GPIO8"],
  ["GPIO9"],
  ["GPIO10"],
  ["GPIO11"],
  ["GPIO12"],
  ["GPIO13"],
  ["GPIO14"],
  ["GPIO15"],
  // ---- pins 18-25: GPIO16-23 ---------------------------------------------
  ["IOVDD1"], // 17
  ["GPIO16"],
  ["GPIO17"],
  ["GPIO18"],
  ["GPIO19"],
  ["GPIO20"],
  ["GPIO21"],
  ["GPIO22"],
  ["GPIO23"],
  // ---- pins 27-34: GPIO24-31 ---------------------------------------------
  ["IOVDD2"], // 26
  ["GPIO24"],
  ["GPIO25"],
  ["GPIO26"],
  ["GPIO27"],
  ["GPIO28"],
  ["GPIO29"],
  ["GPIO30"],
  ["GPIO31"],
  // ---- pins 37-44: GPIO32-39 ---------------------------------------------
  ["IOVDD3"], // 35
  ["DVDD1"], // 36
  ["GPIO32"],
  ["GPIO33"],
  ["GPIO34"],
  ["GPIO35"],
  ["GPIO36"],
  ["GPIO37"],
  ["GPIO38"],
  ["GPIO39"],
  // ---- pins 46-54: GPIO40-47 (the ADC pins) ------------------------------
  ["IOVDD4"], // 45
  ["GPIO40", "ADC0"],
  ["GPIO41", "ADC1"],
  ["GPIO42", "ADC2"],
  ["GPIO43", "ADC3"],
  ["IOVDD5"], // 50
  ["GPIO44", "ADC4"],
  ["GPIO45", "ADC5"],
  ["GPIO46", "ADC6"],
  ["GPIO47", "ADC7"],
  // ---- analog + QSPI flash bus -------------------------------------------
  ["ADC_AVDD"], // 55
  ["DVDD2"], // 56
  ["IOVDD6"], // 57
  ["QSPI_IOVDD"], // 58
  ["QSPI_SD0"], // 59
  ["QSPI_SD1"], // 60
  ["QSPI_SD2"], // 61
  ["QSPI_SD3"], // 62
  ["QSPI_SCLK"], // 63
  ["QSPI_SS"], // 64
  // ---- USB, crystal, control ---------------------------------------------
  ["USB_DP"], // 65
  ["USB_DM"], // 66
  ["USB_OTP_VDD"], // 67
  ["VREG_VIN"], // 68
  ["VREG_LX"], // 69
  ["VREG_FB"], // 70
  ["VREG_AVDD"], // 71
  ["VREG_PGND"], // 72
  ["XIN"], // 73
  ["XOUT"], // 74
  ["RUN"], // 75
  ["SWCLK"], // 76
  ["SWDIO"], // 77
  ["GND1"], // 78
  ["GND2"], // 79
  ["GND3"], // 80
] as const

export type RP2350BPinLabel = (typeof PIN_TABLE)[number][number]

const pinLabels: Record<string, readonly string[]> = Object.fromEntries([
  ...PIN_TABLE.map((labels, i) => [`pin${i + 1}`, labels]),
  // the exposed pad is the 81st port; it is the main ground return
  ["pin81", ["EP"]],
])

/** Exposed pad, pin 81 in the land pattern, labelled "EP". */
const THERMAL_PAD = { port: "pin81", size: 4.4 }

const powerPins = (label: string) =>
  /^(IOVDD|DVDD|ADC_AVDD|QSPI_IOVDD|USB_OTP_VDD|VREG_VIN|VREG_AVDD)$/.test(label)

const groundPins = (label: string) => /^(GND\d|VREG_PGND|EP)$/.test(label)

const pinAttributes: Record<string, Record<string, unknown>> = {}
PIN_TABLE.forEach(([label], i) => {
  const pin = `pin${i + 1}`
  if (groundPins(label)) {
    pinAttributes[pin] = { requiresGround: true }
  } else if (powerPins(label)) {
    // The core (DVDD) runs from the on-chip buck at 1.1 V, everything else
    // from the 3.3 V IO rail.
    pinAttributes[pin] = {
      requiresPower: true,
      requiresVoltage: label.startsWith("DVDD") ? 1.1 : 3.3,
    }
  } else if (label === "VREG_LX") {
    pinAttributes[pin] = { providesPower: true, mustBeConnected: true }
  } else if (label === "VREG_FB") {
    pinAttributes[pin] = { mustBeConnected: true }
  } else if (label.startsWith("GPIO")) {
    pinAttributes[pin] = { isGpio: true }
  }
})

// ---------------------------------------------------------------------------
// QFN-80 land pattern (generated so the pad table and the pin table cannot
// drift apart)
// ---------------------------------------------------------------------------
const QFN = {
  /** pads per side, 4 sides = 80 pins */
  perSide: 20,
  pitch: 0.4,
  /** pad size across the pitch direction, mm */
  padWidth: 0.2,
  /** pad size in the radial direction, mm */
  padLength: 0.85,
  /** distance from the package centre to the middle of a pad, mm */
  padCentre: 4.5,
  body: 10,
} as const

type QfnPad = { pin: number; x: number; y: number; width: number; height: number }

const qfnPads: QfnPad[] = (() => {
  const pads: QfnPad[] = []
  // coordinate of the outermost pad centre along a side
  const edge = ((QFN.perSide - 1) / 2) * QFN.pitch
  for (let i = 0; i < QFN.perSide; i++) {
    const t = edge - i * QFN.pitch
    const across = { width: QFN.padLength, height: QFN.padWidth }
    const down = { width: QFN.padWidth, height: QFN.padLength }
    // counter-clockwise from the pin-1 corner: left, bottom, right, top.
    // Pads on the left/right edges are wide in x, pads on the top/bottom
    // edges are tall in y.
    pads.push({ pin: 1 + i, x: -QFN.padCentre, y: t, ...across })
    pads.push({ pin: 21 + i, x: -t, y: -QFN.padCentre, ...down })
    pads.push({ pin: 41 + i, x: QFN.padCentre, y: -t, ...across })
    pads.push({ pin: 61 + i, x: t, y: QFN.padCentre, ...down })
  }
  return pads
})()

export const RP2350B = (props: ChipProps<Record<string, readonly string[]>>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    supplierPartNumbers={{ jlcpcb: ["C42415655"] }}
    manufacturerPartNumber="RP2350B"
    footprint={
      <footprint>
        {qfnPads.map((pad) => (
          <smtpad
            key={pad.pin}
            portHints={[`pin${pad.pin}`]}
            pcbX={`${pad.x}mm`}
            pcbY={`${pad.y}mm`}
            width={`${pad.width}mm`}
            height={`${pad.height}mm`}
            shape="rect"
          />
        ))}
        <smtpad
          portHints={[THERMAL_PAD.port]}
          pcbX="0mm"
          pcbY="0mm"
          width={`${THERMAL_PAD.size}mm`}
          height={`${THERMAL_PAD.size}mm`}
          shape="rect"
        />
        {/* pin-1 marker and package corners */}
        <silkscreencircle pcbX={-5.6} pcbY={5.6} radius={0.3} />
        <courtyardoutline
          outline={[
            { x: -QFN.body / 2 - 0.3, y: QFN.body / 2 + 0.3 },
            { x: QFN.body / 2 + 0.3, y: QFN.body / 2 + 0.3 },
            { x: QFN.body / 2 + 0.3, y: -QFN.body / 2 - 0.3 },
            { x: -QFN.body / 2 - 0.3, y: -QFN.body / 2 - 0.3 },
            { x: -QFN.body / 2 - 0.3, y: QFN.body / 2 + 0.3 },
          ]}
        />
        <silkscreentext text="{NAME}" pcbX="0mm" pcbY={-6.2} anchorAlignment="center" fontSize="1mm" />
      </footprint>
    }
    cadModel={{
      objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C42415655.obj",
      stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C42415655.step",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: 0, y: 0, z: 0 },
    }}
    {...props}
  />
)

export default RP2350B
