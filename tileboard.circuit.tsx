import { layouts } from "./lib/layouts"
import { parseKLELayout } from "./lib/KLELayout"
import type { KLELayout } from "./lib/KLELayout"
import { A_1N4148WS } from "imports/A1N4148WS"
import { Key } from "keyboard-utils/components/Key"
import {FPC_05F_8PH20} from "imports/FPC_05F_8PH20"


const KEYMATRIX_OFFSET_X =0
const KEYMATRIX_OFFSET_Y =3.5
export default () => (
  <board 
  width={"95mm"}
   height={"57mm"} 
   title="tileboard" layers={2}
  
    minViaHoleDiameter={"0.4mm"}
    thickness={"1.6mm"}
  >

    <keepout
      width={"1mm"}
      height={"1mm"}
      pcbX={"24.4mm"}
      pcbY={"19.8mm"}
      shape="rect"
    />
<silkscreentext
    text="ORANS KEYBOARD V2 20261108"
    pcbX={-9}
    pcbY={0 }
    pcbRotation={90}
    fontSize="1.5mm"
    layers={["bottom","top"]}
    isKnockout
  />

  <silkscreentext
    text="oranbusinessATgmail.com"
    pcbX={-9-14-2}
    pcbY={0 }
    pcbRotation={90}
    fontSize="1.5mm"
    layers={["top"]}
    isKnockout
  />
    <copperpour
    connectsTo="net.GND"
    layer="top"
    padMargin="0.45mm"
    useThermalReliefs
  />
    <platedhole shape="circle" pcbX={-28} pcbY={9.5} holeDiameter="3mm" outerDiameter="3.2mm" portHints={[]} />
    <platedhole shape="circle" pcbX={-28} pcbY={-9.5} holeDiameter="3mm" outerDiameter="3.2mm" portHints={[]} />
    <platedhole shape="circle" pcbX={29} pcbY={9.5} holeDiameter="3mm" outerDiameter="3.2mm" portHints={[]} />
    <platedhole shape="circle" pcbX={29} pcbY={-9.5} holeDiameter="3mm" outerDiameter="3.2mm" portHints={[]} />
    <pinheader
      name="J_CENTER"
      pinCount={8}
      pitch="2.54mm"
      footprint="pinrow8"
      gender="male"
      doNotPlace={true}
      showSilkscreenPinLabels
      pinLabels={[ "COL1", "COL2", "COL3", "COL4", "COL5","ROW1", "ROW2","ROW3",]}
       
      pcbX={14.52}
      pcbY={8.97}
      schSectionName="J_CENTER"
   connections={{
       COL1: "net.COL1",
       COL2: "net.COL2",
       COL3: "net.COL3",
       COL4: "net.COL4",
       COL5: "net.COL5",
       ROW1: "net.ROW1",
       ROW2: "net.ROW2",
       ROW3: "net.ROW3",
    }}
    />



     <pinheader
      name="J_center_top_connector"
      pinCount={5}
      pitch="2.54mm"
      footprint="pinrow5"
      gender="male"
      pcbRotation={180}
      doNotPlace={true}
      showSilkscreenPinLabels
      pinLabels={[ "COL1", "COL2", "COL3", "COL4", "COL5"]}
       
      pcbX={0}
      pcbY={27.4}
      schSectionName="J_center_top_connector"
   connections={{
       COL1: "J_CENTER.COL1",
       COL2: "J_CENTER.COL2",
       COL3: "J_CENTER.COL3",
       COL4: "J_CENTER.COL4",
       COL5: "J_CENTER.COL5"
    }}
    />
   <pinheader
      name="J_BOTTOM"
      pinCount={5}
      pitch="2.54mm"
      footprint="pinrow5"
      gender="male"
      doNotPlace={true}
      showSilkscreenPinLabels
      pinLabels={[ "COL1", "COL2", "COL3", "COL4", "COL5"]}
       
      pcbX={0}
      pcbY={-27}
      schSectionName="J_BOTTOM"
   connections={{
       COL1: "J_CENTER.COL1",
       COL2: "J_CENTER.COL2",
       COL3: "J_CENTER.COL3",
       COL4: "J_CENTER.COL4",
       COL5: "J_CENTER.COL5"
    }}
    />
    

   <pinheader
      name="J_RIGHT"
      pinCount={3}
      pitch="2.54mm"
      footprint="pinrow3"
      gender="male"
    doNotPlace={true}

      showSilkscreenPinLabels
      pinLabels={[  "ROW1", "ROW2", "ROW3"]}
      
      pcbX={-46}
      pcbY={-6.7}
      pcbRotation={270}
      schSectionName="J_RIGHT"
   connections={{
       ROW1: "net.ROW1",
       ROW2: "net.ROW2",
       ROW3: "net.ROW3",
    }}/>

   <pinheader
        name="J_LEFT"
        pinCount={3}
        pitch="2.54mm"
        footprint="pinrow3"
        gender="male"
        doNotPlace={true}

        showSilkscreenPinLabels
        pinLabels={["ROW1", "ROW2", "ROW3"]}

        pcbX={46}
        pcbY={-6.7}
        pcbRotation={90}
        schSectionName="J_LEFT"
        connections={{
            ROW1: "net.ROW1",
            ROW2: "net.ROW2",
            ROW3: "net.ROW3",
        }}
    />



    {/* <FPC_05F_8PH20
    name="fpc_edge_connector_flat"
     pcbX={-42.8}
      pcbY={-6.7}
      pcbRotation={270}
      layer={"bottom"}
    /> */}
    <KeyMatrix
      layout={layouts.tileboard}
      colToMicroPin={[
        "net.COL1",
        "net.COL2",
        "net.COL3",
        "net.COL4",
        "net.COL5",
      ]}
      rowToMicroPin={[
        "net.ROW1", 
        "net.ROW2", 
        "net.ROW3"]}
    />




    
  </board>
)



interface KeyMatrixProps {
  layout: KLELayout
  rowToMicroPin?: string[]
  colToMicroPin?: string[]
  name?: string
  pcbX?: number
  pcbY?: number
  schX?: number
  schY?: number
}
const KeyMatrix = ({
  layout,
  rowToMicroPin,
  colToMicroPin,
  name = "net",
  pcbX = 0,
  pcbY = 0,
  schX = 0,
  schY = 0,
}: KeyMatrixProps) => {
  const keys = parseKLELayout(layout)

  const renderMatrixConnections = (key: (typeof keys)[number]) => {
    const rowPin = rowToMicroPin?.[key.row]
    const colPin = colToMicroPin?.[key.col]

    return (
      <>
        {rowPin !== undefined && (
          <A_1N4148WS
            name={`${key.name}_DIO`}
            connections={{
              A: `.${key.name} .pin1`,
              C: rowPin,
            }}
            pcbX={5}
            pcbY={-5}
            pcbRotation={90}
            schY={-1}
            layer="bottom"
          />
          
        )}
        {colPin !== undefined && (
          <trace from={`.${key.name} .pin2`} to={colPin} />
        )}
      </>
    )
  }

  const minX = Math.min(...keys.map((k) => k.x))
  const maxX = Math.max(...keys.map((k) => k.x + k.width))
  const minY = Math.min(...keys.map((k) => k.y))
  const maxY = Math.max(...keys.map((k) => k.y + k.height))

  // Group keys by rotation and rotation center
  const keyGroups = new Map<string, typeof keys>()

  keys.forEach((key) => {
    const groupKey = `${key.rotation}_${key.rotationX}_${key.rotationY}`
    if (!keyGroups.has(groupKey)) {
      keyGroups.set(groupKey, [])
    }
    keyGroups.get(groupKey)!.push(key)
  })

  return (
    <group pcbX={pcbX} pcbY={pcbY} schX={schX} schY={schY}>
      {Array.from(keyGroups.entries()).map(([groupKey, groupKeys]) => {
        const firstKey = groupKeys[0]
        if (!firstKey) return null

        const hasRotation = firstKey.rotation !== 0

        if (hasRotation) {
          // For rotated key groups (thumb clusters), position at absolute rotation center
          const keyboardCenterX = (minX + maxX) / 2
          const keyboardCenterY = (minY + maxY) / 2
          const rotationCenterX = firstKey.rotationX - keyboardCenterX
          const rotationCenterY = firstKey.rotationY - keyboardCenterY

          return (
            <group
              key={groupKey}
              pcbX={rotationCenterX}
              pcbY={rotationCenterY}
              pcbRotation={firstKey.rotation}
            >
              {groupKeys.map((key) => {
                // Position keys relative to their rotation center
                const relX = key.x - key.rotationX
                const relY = key.y - key.rotationY

                return (
                  <group
                    key={key.name}
                    pcbX={relX}
                    pcbY={relY}
                    schX={relX / 5}
                    schY={relY / 7}
                  >
                    <Key name={key.name} />
                    
                    {renderMatrixConnections(key)}
                  </group>
                )
              })}
            </group>
          )
        } else {
          // For non-rotated key groups, position relative to keyboard center
          return (
            <group key={groupKey}>
              {groupKeys.map((key) => {
             const relX = KEYMATRIX_OFFSET_X+key.x + key.width / 2 - (minX + maxX) / 2
            const relY = KEYMATRIX_OFFSET_Y+key.y + key.height / 2 - (minY + maxY) / 2

                return (
                  <group
                    key={key.name}
                    pcbX={relX}
                    pcbY={relY}
                    schX={relX / 5}
                    schY={relY / 7}
                  >
                    <Key name={key.name} />
                    {renderMatrixConnections(key)}
                  </group>
                )
              })}
            </group>
          )
        }
      })}
    </group>
  )
}
