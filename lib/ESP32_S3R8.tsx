import type { ChipProps } from "@tscircuit/props"

const pinLabels = {
  pin1: ["LNA_IN"],
  pin2: ["VDD3P31"],
  pin3: ["VDD3P32"],
  pin4: ["CHIP_PU"],
  pin5: ["GPIO0"],
  pin6: ["GPIO1"],
  pin7: ["GPIO2"],
  pin8: ["GPIO3"],
  pin9: ["GPIO4"],
  pin10: ["GPIO5"],
  pin11: ["GPIO6"],
  pin12: ["GPIO7"],
  pin13: ["GPIO8"],
  pin14: ["GPIO9"],
  pin15: ["GPIO10"],
  pin16: ["GPIO11"],
  pin17: ["GPIO12"],
  pin18: ["GPIO13"],
  pin19: ["GPIO14"],
  pin20: ["VDD3P3_RTC"],
  pin21: ["XTAL_32K_P"],
  pin22: ["XTAL_32K_N"],
  pin23: ["GPIO17"],
  pin24: ["GPIO18"],
  pin25: ["GPIO19"],
  pin26: ["GPIO20"],
  pin27: ["GPIO21"],
  pin28: ["SPICS1"],
  pin29: ["VDD_SPI"],
  pin30: ["SPIHD"],
  pin31: ["SPIWP"],
  pin32: ["SPICS0"],
  pin33: ["SPICLK"],
  pin34: ["SPIQ"],
  pin35: ["SPID"],
  pin36: ["SPICLK_N"],
  pin37: ["SPICLK_P"],
  pin38: ["GPIO33"],
  pin39: ["GPIO34"],
  pin40: ["GPIO35"],
  pin41: ["GPIO36"],
  pin42: ["GPIO37"],
  pin43: ["GPIO38"],
  pin44: ["MTCK"],
  pin45: ["MTDO"],
  pin46: ["VDD3P3_CPU"],
  pin47: ["MTDI"],
  pin48: ["MTMS"],
  pin49: ["U0TXD"],
  pin50: ["U0RXD"],
  pin51: ["GPIO45"],
  pin52: ["GPIO46"],
  pin53: ["XTAL_N"],
  pin54: ["XTAL_P"],
  pin55: ["VDDA1"],
  pin56: ["VDDA2"],
  pin57: ["GND"]
} as const

export const ESP32_S3R8 = (props: ChipProps<typeof pinLabels>) => {
  return (
    <chip
      pinLabels={pinLabels}
      supplierPartNumbers={{
  "jlcpcb": [
    "C2913194"
  ]
}}
      manufacturerPartNumber="ESP32_S3R8"
      footprint={<footprint>
        <smtpad portHints={["pin1"]} pcbX="-3.4075370000001612mm" pcbY="2.600071000000071mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin2"]} pcbX="-3.4075370000001612mm" pcbY="2.200021000000106mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin3"]} pcbX="-3.4075370000001612mm" pcbY="1.7999710000000277mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin4"]} pcbX="-3.4075370000001612mm" pcbY="1.4001750000001039mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin5"]} pcbX="-3.4075370000001612mm" pcbY="1.0001250000000255mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin6"]} pcbX="-3.4075370000001612mm" pcbY="0.6000750000001744mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin7"]} pcbX="-3.4075370000001612mm" pcbY="0.20002499999998236mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin8"]} pcbX="-3.4075370000001612mm" pcbY="-0.20002499999998236mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin9"]} pcbX="-3.4075370000001612mm" pcbY="-0.5998210000000199mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin10"]} pcbX="-3.4075370000001612mm" pcbY="-0.999870999999871mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin11"]} pcbX="-3.4075370000001612mm" pcbY="-1.399921000000063mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin12"]} pcbX="-3.4075370000001612mm" pcbY="-1.799970999999914mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin13"]} pcbX="-3.4075370000001612mm" pcbY="-2.2000209999998788mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin14"]} pcbX="-3.4075370000001612mm" pcbY="-2.5998169999999163mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin15"]} pcbX="-2.59981700000003mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin16"]} pcbX="-2.2000209999998788mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin17"]} pcbX="-1.7999710000001414mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin18"]} pcbX="-1.399921000000063mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin19"]} pcbX="-0.999870999999871mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin20"]} pcbX="-0.5998210000001336mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin21"]} pcbX="-0.20002499999998236mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin22"]} pcbX="0.20002499999986867mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin23"]} pcbX="0.6000750000000608mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin24"]} pcbX="1.0001249999999118mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin25"]} pcbX="1.4001749999999902mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin26"]} pcbX="1.7999710000000277mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin27"]} pcbX="2.2000209999999925mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin28"]} pcbX="2.600070999999957mm" pcbY="-3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin29"]} pcbX="3.4075370000000476mm" pcbY="-2.5998169999999163mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin30"]} pcbX="3.4075370000000476mm" pcbY="-2.2000209999998788mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin31"]} pcbX="3.4075370000000476mm" pcbY="-1.799970999999914mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin32"]} pcbX="3.4075370000000476mm" pcbY="-1.399921000000063mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin33"]} pcbX="3.4075370000000476mm" pcbY="-0.999870999999871mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin34"]} pcbX="3.4075370000000476mm" pcbY="-0.5998210000000199mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin35"]} pcbX="3.4075370000000476mm" pcbY="-0.20002499999998236mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin36"]} pcbX="3.4075370000000476mm" pcbY="0.20002499999998236mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin37"]} pcbX="3.4075370000000476mm" pcbY="0.6000750000001744mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin38"]} pcbX="3.4075370000000476mm" pcbY="1.0001250000000255mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin39"]} pcbX="3.4075370000000476mm" pcbY="1.4001750000001039mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin40"]} pcbX="3.4075370000000476mm" pcbY="1.7999710000000277mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin41"]} pcbX="3.4075370000000476mm" pcbY="2.200021000000106mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin42"]} pcbX="3.4075370000000476mm" pcbY="2.600071000000071mm" width="0.6649974mm" height="0.19999959999999997mm" shape="rect" />
<smtpad portHints={["pin43"]} pcbX="2.600070999999957mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin44"]} pcbX="2.2000209999999925mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin45"]} pcbX="1.7999710000000277mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin46"]} pcbX="1.4001749999999902mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin47"]} pcbX="1.0001249999999118mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin48"]} pcbX="0.6000750000000608mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin49"]} pcbX="0.20002499999986867mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin50"]} pcbX="-0.20002499999998236mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin51"]} pcbX="-0.5998210000001336mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin52"]} pcbX="-0.999870999999871mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin53"]} pcbX="-1.399921000000063mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin54"]} pcbX="-1.7999710000001414mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin55"]} pcbX="-2.2000209999998788mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin56"]} pcbX="-2.59981700000003mm" pcbY="3.4075370000000476mm" width="0.19999959999999997mm" height="0.6649974mm" shape="rect" />
<smtpad portHints={["pin57"]} pcbX="0.00012700000002041634mm" pcbY="0.00012700000002041634mm" width="3.9999919999999998mm" height="3.9999919999999998mm" shape="rect" />
<via pcbX="1.0001249999999118mm" pcbY="-0.00012700000002041634mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="1.0001249999999118mm" pcbY="0.9998710000000983mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="-0.9996170000001712mm" pcbY="0.00012700000002041634mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="-0.9996170000001712mm" pcbY="0.9998710000000983mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="1.0001249999999118mm" pcbY="-1.0001249999999118mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="-0.9998709999999846mm" pcbY="-1.0001249999999118mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="0.00012700000002041634mm" pcbY="-0.00012700000002041634mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="0.000634999999874708mm" pcbY="-0.9996169999999438mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<via pcbX="0.00012700000002041634mm" pcbY="0.9998710000000983mm" outerDiameter="0.6095999999999999mm" holeDiameter="0.15239999999999998mm" layers={["top","bottom"]} />
<silkscreenpath route={[{"x":2.9025850000000446,"y":3.5762946000000966},{"x":3.576294599999983,"y":3.5762946000000966},{"x":3.576294599999983,"y":2.9025850000000446}]} />
<silkscreenpath route={[{"x":2.9025850000000446,"y":-3.576142199999822},{"x":3.576294599999983,"y":-3.576142199999822},{"x":3.576294599999983,"y":-2.9024579999999105}]} />
<silkscreenpath route={[{"x":-2.902458000000024,"y":3.5762946000000966},{"x":-3.5761422000000493,"y":3.5762946000000966},{"x":-3.5761422000000493,"y":2.9025850000000446}]} />
<silkscreenpath route={[{"x":-2.902458000000024,"y":-3.576142199999822},{"x":-3.5761422000000493,"y":-3.576142199999822},{"x":-3.5761422000000493,"y":-2.9024579999999105}]} />
      </footprint>}
      cadModel={{
        objUrl: "https://modelcdn.tscircuit.com/easyeda_models/download?uuid=6d30b5a04660477fbdff168686b01590&pn=C2913194",
        rotationOffset: { x: 180, y: 0, z: 0 },
        positionOffset: { x: -1.1368683772161603e-13, y: 0, z: 1.8 },
      }}
      {...props}
    />
  )
}