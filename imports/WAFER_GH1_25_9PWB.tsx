import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["PWR"],
  pin2: ["BUSY"],
  pin3: ["RST"],
  pin4: ["DC"],
  pin5: ["CS"],
  pin6: ["CLK"],
  pin7: ["DIN"],
  pin8: ["GND"],
  pin9: ["VCC"],
  pin10: ["pin10"],//unused only mechanical to mount to pcb board
  pin11: ["pin11"]//unused only mechanical to mount to pcb board
} as const

export const WAFER_GH1_25_9PWB = (props: ChipProps<typeof pinLabels>) => {
  return (
    <connector 
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C3029384"
  ]
}}
      manufacturerPartNumber="WAFER-GH1.25-9PWB"
      footprint="fpc9_p1.25mm_pw0.6mm_pl1.7mm_mpx13.7mm_mpy3.15mm_mpw1mm_mpl2.8mm"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C3029384.obj?uuid=e87a0b1e2b204cc08f3eeda1bb89953f",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C3029384.step?uuid=e87a0b1e2b204cc08f3eeda1bb89953f",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.004999999999886207, y: 0.2810573499999691, z: -3.875 },
      }}
      {...props}
    />
  )
}