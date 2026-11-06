import type { ChipProps } from "@tscircuit/props"

/**
 * AP2112K-3.3TRG1 — 600 mA fixed 3.3 V LDO in SOT-23-5 (JLCPCB C23380830).
 *
 * Pinout (AP2112K datasheet):
 *   1 VIN   2 GND   3 EN   4 NC   5 VOUT
 *
 * The deck runs from USB 5 V. Current draw is dominated by the e-paper panel
 * (refresh peaks ~30 mA), the SD card (~100 mA peaks) and the RP2350 (~60 mA),
 * which stays inside the 600 mA rating; the drop across the LDO is 1.7 V, so
 * worst case dissipation is ~0.3 W in SOT-23-5 — hot but acceptable for
 * intermittent use. Swap in a buck if the deck grows a bigger panel.
 */
const pinLabels = {
  pin1: ["VIN"],
  pin2: ["GND"],
  pin3: ["EN"],
  pin4: ["NC"],
  pin5: ["VOUT"],
} as const

export const AP2112K_3_3 = (props: ChipProps<typeof pinLabels>) => (
  <chip
    pinLabels={pinLabels}
    pinAttributes={{
      pin1: { requiresPower: true },
      pin2: { requiresGround: true },
      pin5: { providesPower: true, mustBeConnected: true },
    }}
    supplierPartNumbers={{ jlcpcb: ["C23380830"] }}
    manufacturerPartNumber="AP2112K-3.3TRG1"
    footprint="sot23_5"
    cadModel={{
      objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C23380830.obj",
      stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C23380830.step",
      pcbRotationOffset: 0,
      modelOriginPosition: { x: 0, y: 0, z: 0 },
    }}
    {...props}
  />
)

export default AP2112K_3_3
