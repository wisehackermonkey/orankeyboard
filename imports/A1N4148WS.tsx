import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["C"],
  pin2: ["A"],
} as const

export const A_1N4148WS = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      symbolName="diode"
      supplierPartNumbers={{
        jlcpcb: ["C57759"],
      }}
      manufacturerPartNumber="A_1N4148WS"
      footprint={
        <footprint>
          <testpoint
          name={`${props.name}_1`}
          footprintVariant="pad"
          padShape="circle"
          padDiameter="1mm"
          layer="bottom"
          pcbX={"3mm"}
          pcbY={"0mm"}
          />

          <testpoint
          name={`${props.name}_2`}
          footprintVariant="pad"
          padShape="circle"
          padDiameter="1mm"
          layer="bottom"
          pcbX={"-3mm"}
          pcbY={"0mm"}
          />
          <trace from={`${props.name}_1`} to={`${props.name}.C`}/>
          <trace from={`${props.name}_2`} to={`${props.name}.A`}/>
          <smtpad
            portHints={["pin1"]}
            pcbX="-1.1725910000000113mm"
            pcbY="0mm"
            width="0.9999979999999999mm"
            height="0.7500112mm"
            shape="rect"
          />
          <smtpad
            portHints={["pin2"]}
            pcbX="1.1725910000000113mm"
            pcbY="0mm"
            width="0.9999979999999999mm"
            height="0.7500112mm"
            shape="rect"
          />
          <silkscreenpath
            route={[
              { x: 0.9012427999999773, y: -0.726211400000011 },
              { x: 0.9012427999999773, y: -0.5199887999999646 },
            ]}
          />
          <silkscreenpath
            route={[
              { x: 0.9012427999999773, y: 0.726211400000011 },
              { x: 0.9012427999999773, y: 0.5299964000000728 },
            ]}
          />
          <silkscreenpath
            route={[
              { x: -0.8512047999998913, y: 0.726211400000011 },
              { x: 0.9012427999999773, y: 0.726211400000011 },
            ]}
          />
          <silkscreenpath
            route={[
              { x: -0.8512047999998913, y: -0.726211400000011 },
              { x: 0.9012427999999773, y: -0.726211400000011 },
            ]}
          />
          <silkscreenpath
            route={[
              { x: -0.44676059999994777, y: 0.726211400000011 },
              { x: -0.44676059999994777, y: -0.726211400000011 },
            ]}
          />
        </footprint>
      }
      cadModel={{
        objUrl:
          "https://modelcdn.tscircuit.com/easyeda_models/download?uuid=973acf8a660c48b1975f1ba1c890421a&pn=C57759",
        rotationOffset: { x: 0, y: 0, z: 0 },
        positionOffset: { x: 0, y: 0, z: 0 },
      }}
      {...props}
    />
  )
}
