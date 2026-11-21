import type { PushButtonProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["pin1"],
  pin2: ["pin2"]
} as const

export const CPG151101D06 = (props: PushButtonProps<typeof pinLabels>) => {
  const { name = "SW1", ...restProps } = props

  return (
    <pushbutton
      name={name}
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C49234237"
  ]
}}
      manufacturerPartNumber="CPG151101D06"
      footprint={<footprint>
        
        <platedhole
  shape="circle"
  pcbX="0mm"
  pcbY="-0.000127mm"
  holeDiameter="4mm"
  outerDiameter="4.3mm"
  portHints={[]}
/>
<platedhole  portHints={["pin1"]} pcbX="-3.800094mm" pcbY="2.539873mm" outerDiameter="1.7999964mm" holeDiameter="1.1000232mm" shape="circle" />
<platedhole  portHints={["pin2"]} pcbX="2.54mm" pcbY="5.079873mm" outerDiameter="1.7999964mm" holeDiameter="1.1000232mm" shape="circle" />
<silkscreenrect pcbX="0mm" pcbY="0mm" width="13.999972mm" height="15.599918mm" strokeWidth="0.254mm" />
<silkscreentext text="{NAME}" pcbX="0mm" pcbY="9.000873mm" anchorAlignment="center" fontSize="1mm" />
<courtyardoutline outline={[{"x":-8.047799999999825,"y":8.250872999999956},{"x":8.047799999999938,"y":8.250872999999956},{"x":8.047799999999938,"y":-8.251126999999997},{"x":-8.047799999999825,"y":-8.251126999999997},{"x":-8.047799999999825,"y":8.250872999999956}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C49234237.obj?uuid=1a0be588a99a43879c4accba4eefcce2",
        stepUrl: "https://modelcdn.tscircuit.com/easyeda_models/assets/C49234237.step?uuid=1a0be588a99a43879c4accba4eefcce2",
        pcbRotationOffset: 0,
        modelOriginPosition: { x: 0, y: 0.00012700000002041634, z: -6.000006 },
      }}
      {...restProps}
    />
  )
}