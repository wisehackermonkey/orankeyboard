import type { ChipProps } from "@tscircuit/props"

/**
 * Alps Alpine SKRPACE010 — 4.2 x 3.2 x 2.5 mm SMD tactile switch (C139797).
 *
 * Used for BOOTSEL (flash select at power-up) and RUN (reset).
 *
 * A 4-pin tact switch is a 2-terminal part: the two pads on one side are the
 * same contact. The footprint therefore gives each side two copper pads but
 * only one electrical port, so the netlist stays a clean 2-pin switch:
 *
 *   pin1 = the two pads at x = -2.4 mm       pin2 = the two pads at x = +2.4 mm
 *
 * Land pattern transcribed from the Alps SKRP 4.2 x 3.2 series outline
 * (pad pitch 2.0 mm across the body, 1.0 x 0.8 mm pads). Confirm it against
 * the datasheet land recommendation if you change switch family.
 */
const pinLabels = {
  pin1: ["A"],
  pin2: ["B"],
} as const

const PAD_X = 2.4
const PAD_Y = 1.0

export const SKRPACE010 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    supplierPartNumbers={{ jlcpcb: ["C139797"] }}
    manufacturerPartNumber="SKRPACE010"
    footprint={
      <footprint>
        {[-1, 1].map((sy) => (
          <smtpad
            key={`pin1_${sy}`}
            portHints={["pin1"]}
            pcbX={`${-PAD_X}mm`}
            pcbY={`${sy * PAD_Y}mm`}
            width="1mm"
            height="0.8mm"
            shape="rect"
          />
        ))}
        {[-1, 1].map((sy) => (
          <smtpad
            key={`pin2_${sy}`}
            portHints={["pin2"]}
            pcbX={`${PAD_X}mm`}
            pcbY={`${sy * PAD_Y}mm`}
            width="1mm"
            height="0.8mm"
            shape="rect"
          />
        ))}
        <silkscreenrect pcbX={0} pcbY={0} width="4.2mm" height="3.2mm" />
        <courtyardoutline
          outline={[
            { x: -3.1, y: 1.8 },
            { x: 3.1, y: 1.8 },
            { x: 3.1, y: -1.8 },
            { x: -3.1, y: -1.8 },
            { x: -3.1, y: 1.8 },
          ]}
        />
      </footprint>
    }
    {...props}
  />
)

export default SKRPACE010
