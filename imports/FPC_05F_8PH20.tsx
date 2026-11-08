import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"],
  pin3: ["pin3"],
  pin4: ["pin4"],
  pin5: ["pin5"],
  pin6: ["pin6"],
  pin7: ["pin7"],
  pin8: ["pin8"],
  pin9: ["pin9"],
  pin10: ["pin10"]
} as const

export const FPC_05F_8PH20 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2856797"
  ]
}}
      manufacturerPartNumber="FPC-05F-8PH20"
      footprint="fpc8_p0.5mm_pw0.3mm_pl1.25mm_mpx6.88mm_mpy2.56mm_mpw2mm_mpl2.5mm"
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2856797.obj?uuid=b968ce15b4ed4cce857a7a05bd714abc",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C2856797.step?uuid=b968ce15b4ed4cce857a7a05bd714abc",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: -0.000025400000026820635, y: -1.5374985999999806, z: 0 },
      }}
      {...props}
    />
  )
}