# Writerdeck

A single-board writing deck: 88-key keyboard, 400 x 230 mm, 2 layers, with an
RP2350B, QSPI boot flash, a microSD slot and an SPI e-paper header.

Everything is placed on the **bottom** side except the key stems, so the top of
the board is flat for (in order) keycaps and the e-paper panel.

```
            400 mm
   +----------------------------------------------+
   | (o) USB-C PWR   e-paper hdr   USB-C DATA (o)  |
   |     SD slot                   MCU + flash     |
   |                                               |
   |    88-key deck (18.25u x 6u = 352 x 114 mm)   |
   |                                               |
   | (o)                                       (o) |
   +----------------------------------------------+
            230 mm   (o = M3 mounting hole)
```

## Blocks

| Block | Parts | Notes |
| --- | --- | --- |
| Power | `J_USB`, `D1`, `D2`, `U_3V3`, `C19`-`C22`, `R9`, `D_PWR` | USB-C #1 is power-only. Both ports Schottky-OR into `VBUS`, which feeds the AP2112K 3.3 V LDO. |
| MCU | `U1` (RP2350B), `L1`, `X1`, `R1`-`R4`, `C1`-`C18` | 12 MHz crystal, 1 k series on XOUT, the RP2350's own 3.3 V -> 1.1 V core buck, decoupling on every supply pin. |
| Boot flash | `U2`, `C23`, `R11` | W25Q128 128 Mbit on the QSPI bus; `QSPI_SS` doubles as the BOOTSEL strap (10 k pull-up). |
| microSD | `J_SD`, `C24`, `C25`, `R13`-`R16` | SPI mode: DAT3 = CS, CMD = MOSI, DAT0 = MISO, CD = card detect. |
| Display | `J_DISP`, `C26` | 8-pin 2.54 mm header: VCC, GND, DIN, CLK, CS, DC, RST, BUSY. |
| Expansion | `J_EXP` | 27-pin 2.54 mm header next to `J_DISP` (pinout below). |
| Run/boot | `U_RUN`, `U_BOOTSEL`, `R10` | `RUN` has a 10 k pull-up; `BOOTSEL` pulls `QSPI_SS` low at power-up. |
| Keyboard | 88 x `K_*` + 88 x `K_*_DIO` | Hot-swap sockets, one 1N4148WS per key (COL2ROW), 6 rows x 20 columns. |

## GPIO map

| Function | Pins |
| --- | --- |
| Matrix rows 0-5 | `GPIO0` - `GPIO5` |
| Matrix columns 0-19 | `GPIO6` - `GPIO25` |
| microSD SCK / MOSI / MISO / CS / CD | `GPIO26` - `GPIO30` |
| e-paper SCK / MOSI / CS / DC / RST / BUSY | `GPIO31` - `GPIO36` |
| `J_EXP` + debug | `GPIO37` - `GPIO47` (ADC0-7), `SWCLK`, `SWDIO` |

Rows are scanned low, columns are read with the RP2350's internal pull-ups, and
every key conducts column -> switch -> diode -> row, so a key can never short
two columns together (no ghosting).

## Expansion header `J_EXP` (27 pins, 2.54 mm)

Pin 1 is on the left as you look at the bottom of the board.

| 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GND | 3V3 | 5V | GPIO37 | GPIO38 | GPIO39 | GPIO40/ADC0 | GPIO41/ADC1 | GPIO42/ADC2 |

| 10 | 11 | 12 | 13 | 14 | 15 | 16 | 17 | 18 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| GPIO43/ADC3 | GPIO44/ADC4 | GPIO45/ADC5 | GPIO46/ADC6 | GPIO47/ADC7 | SWCLK | SWDIO | RUN | GND |

| 19 | 20 | 21 | 22 | 23 | 24 | 25 | 26 | 27 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| EINK_SCK | EINK_MOSI | EINK_CS | SD_SCK | SD_MOSI | SD_MISO | SD_CS | GND | GND |

SWCLK / SWDIO are the RP2350 debug port - wire them to a CMSIS-DAP probe to
debug or to un-brick a board whose USB bootloader is gone.

## Autorouting scopes

The deck is routed in two passes (`routingPhaseIndex` on the `ROW*`/`COL*` nets
plus an `<autoroutingphase phaseIndex={1}>` in `index.circuit.tsx`):

1. **Phase 1 - the keyboard.** 88 switches + 88 diodes, ~200 connections, its
   own tolerances (0.2 mm traces). Solved as a self-contained problem.
2. **Everything else** (power, QSPI, microSD, e-paper, expansion header), routed
   afterwards against the finished matrix.


## Parts

| Ref | Part | JLCPCB |
| --- | --- | --- |
| `U1` | RP2350B (QFN-80 10x10) | C42415655 |
| `U2` | W25Q128JVSIQ (SOIC-8 208 mil) | C97521 |
| `J_USB`, `J_USB_DATA` | TYPE-C 16PIN 2MD(073) | C2765186 |
| `J_SD` | TF-01A microSD | C91145 |
| `U_3V3` | AP2112K-3.3TRG1 (SOT-23-5) | C23380830 |
| `L1` | AOTA-B201610S3R3-101-T, 3.3 uH | C42411119 |
| `U_BOOTSEL`, `U_RUN` | SKRPACE010 | C139797 |
| `D_PWR` | XL-1608SURC-06 (red) | C965799 |
| `D1`, `D2` | B5819W (SOD-323) | C8492 |
| `X1` | ABM8-272-T3, 12 MHz | C20625731 |
| keys | Kailh hot-swap socket | C41430893 |
| `K_*_DIO` | A_1N4148WS | C57759 |

## Working on it

```bash
npx tsci check netlist index.circuit.tsx          # connectivity
npx tsci check placement index.circuit.tsx        # PCB placement DRC
npx tsci build index.circuit.tsx --routing-disabled --pcb-png   # fast placement loop
npx tsci build index.circuit.tsx                  # full build incl. autorouting
npx tsci export index.circuit.tsx -f pcb-svg -o my-pcb-layout.svg
```

## Before fabricating - read this

1. **RP2350B pin numbers are provisional.** The footprint is a real QFN-80 land
   pattern and the whole design is wired by pin *labels*, but the pin-number
   order in `imports/RP2350B.tsx` (`PIN_TABLE`) has to be reconciled once with
   the "RP2350B pinout" table in the RP2350 datasheet. Editing that one table is
   enough - nothing else addresses pins by number.
2. **Flash part number.** The brief asked for the 128 Mbit `W25Q128JVSIQ`; the
   parts list also mentioned `W25Q16JVUXIQ` (C2843335, 16 Mbit, USON-8). The
   128 Mbit part is placed; `imports/W25Q128JVSIQ.tsx` also exports the 16 Mbit
   variant with the same ports if you want to swap.
3. **LCSC numbers for passives and the flash** were taken from the existing
   reference design / common parts and should be confirmed against the current
   JLCPCB catalogue before ordering.
4. **e-paper module pinout** is the common 8-pin SPI order (VCC, GND, DIN, CLK,
   CS, DC, RST, BUSY). Check it against the module you buy - some modules put
   BUSY first.
5. The panel itself is not a footprint: `J_DISP` is the header. Add standoffs or
   mounting holes for the panel before cutting an enclosure.



# how to render out stl box files
```
openscad -o casefiles/case_bottom.stl casefiles/case_bottom.scad
```