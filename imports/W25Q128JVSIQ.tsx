import type { ChipProps } from "@tscircuit/props"

/**
 * Winbond W25Q128JVSIQ — 128 Mbit (16 MiB) QSPI NOR flash, SOIC-8 208 mil.
 *
 * The deck's "disk": the RP2350 boots its XIP image straight out of this part
 * over the QSPI bus, and the rest of it holds documents / settings.
 *
 * Pin 1 is marked with a dot on the silkscreen side, pin numbering runs
 * counter-clockwise from the top-left corner (standard SOIC-8).
 *
 * NOTE — the parts list that came with this design also mentioned
 * `W25Q16JVUXIQ` (C2843335, 16 Mbit, USON-8 2x3 mm) for U2. The functional
 * requirement was the 128 Mbit part, so that is what is placed here; the
 * 16 Mbit part is a drop-in netlist-compatible alternative if you prefer it —
 * see `W25Q16JVUXIQ` at the bottom of this file (same ports, smaller land).
 */
const pinLabels = {
  pin1: ["CS"],
  pin2: ["DO", "IO1"],
  pin3: ["WP", "IO2"],
  pin4: ["GND"],
  pin5: ["DI", "IO0"],
  pin6: ["CLK"],
  pin7: ["HOLD", "IO3"],
  pin8: ["VCC"],
} as const

const pinAttributes = {
  pin1: { requiresPower: true },
  pin4: { requiresGround: true },
  pin8: { requiresPower: true, requiresVoltage: 3.3 },
} as const

export const W25Q128JVSIQ = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    supplierPartNumbers={{ jlcpcb: ["C97521"] }}
    manufacturerPartNumber="W25Q128JVSIQ"
    footprint="soic8_w5.3mm_p1.27mm"
    cadModel={{
      objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C97521.obj",
      stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C97521.step",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: 0, y: 0, z: 0 },
    }}
    {...props}
  />
)

/**
 * Winbond W25Q16JVUXIQ — 16 Mbit, USON-8 2 x 3 mm, 0.5 mm pitch (C2843335).
 * Same port names and the same QSPI wiring as the 128 Mbit part, so swapping
 * U2 to this one only changes the footprint and the BOM entry.
 */
const usonPadGeometry = (() => {
  const pads: { pin: number; x: number; y: number }[] = []
  for (let i = 0; i < 4; i++) {
    const y = 0.75 - i * 0.5
    pads.push({ pin: 1 + i, x: -0.95, y })
    pads.push({ pin: 8 - i, x: 0.95, y })
  }
  return pads
})()

export const W25Q16JVUXIQ = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={pinAttributes}
    supplierPartNumbers={{ jlcpcb: ["C2843335"] }}
    manufacturerPartNumber="W25Q16JVUXIQ"
    footprint={
      <footprint>
        {usonPadGeometry.map((pad) => (
          <smtpad
            key={pad.pin}
            portHints={[`pin${pad.pin}`]}
            pcbX={`${pad.x}mm`}
            pcbY={`${pad.y}mm`}
            width="0.6mm"
            height="0.25mm"
            shape="rect"
          />
        ))}
        <silkscreencircle pcbX={-1.6} pcbY={1.15} radius={0.2} />
        <courtyardoutline
          outline={[
            { x: -1.75, y: 1.6 },
            { x: 1.75, y: 1.6 },
            { x: 1.75, y: -1.6 },
            { x: -1.75, y: -1.6 },
            { x: -1.75, y: 1.6 },
          ]}
        />
      </footprint>
    }
    {...props}
  />
)

export default W25Q128JVSIQ
