import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"],
  pin3: ["pin3"],
  pin4: ["pin4"],
  pin5: ["pin5"],
  pin6: ["pin6"],
  pin7: ["pin7"],
  pin8: ["pin8"]
} as const

export const KF332J_3_5_8P_BLACK = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C19711766"
  ]
}}
      manufacturerPartNumber="KF332J-3.5-8P BLACK"
      footprint={<footprint>
        <platedhole  portHints={["pin2"]} pcbX="-8.749919mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin1"]} pcbX="-12.250039mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin3"]} pcbX="-5.249799mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin4"]} pcbX="-1.749933mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin5"]} pcbX="1.750187mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin6"]} pcbX="5.250053mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin7"]} pcbX="8.750173mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<platedhole  portHints={["pin8"]} pcbX="12.250039mm" pcbY="0mm" outerDiameter="1.999996mm" holeDiameter="1.3000228mm" shape="circle" />
<silkscreenpath route={[{"x":-14.05597899999998,"y":1.524000000000001},{"x":14.000860999999986,"y":1.524000000000001}]} />
<silkscreenpath route={[{"x":-14.05597899999998,"y":1.524000000000001},{"x":-14.05597899999998,"y":-1.524000000000001},{"x":14.000860999999986,"y":-1.524000000000001},{"x":14.000860999999986,"y":1.524000000000001}]} />
<silkscreentext text="{NAME}" pcbX="-0.019939mm" pcbY="2.524mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-14.303439000000026,"y":1.774000000000001},{"x":14.263561000000209,"y":1.774000000000001},{"x":14.263561000000209,"y":-1.774000000000001},{"x":-14.303439000000026,"y":-1.774000000000001},{"x":-14.303439000000026,"y":1.774000000000001}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C19711766.obj?uuid=4abdb676a65d4cbeb0487d06d5f2f4f0",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C19711766.step?uuid=4abdb676a65d4cbeb0487d06d5f2f4f0",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0.027990799999997762, y: -0.0050000000000000044, z: -1.0000069999999996 },
      }}
      {...props}
    />
  )
}