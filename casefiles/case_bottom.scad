include <jl_scad/utils.scad>
include <jl_scad/box.scad>
include <jl_scad/parts.scad>

$slop = 0.1;
$fs = $preview ? 0.5 : 0.3;
$fa = $preview ? 5 : 2;

// ---------- PCB (from motherboard.circuit.tsx) ----------
PCB_X     = 57;    // WIDTH
PCB_Y     = 95;    // HIGHT
PCB_T     = 1.6;
HOLE_OFF  = 3;     // 3mm screw holes, 3mm from each edge
LOC_D     = 1;     // 1mm locating holes
LOC_Y_OFF = 2*HOLE_OFF;   // locating holes sit 6mm from the top/bottom edge, 3mm from the side edge

// ---------- Case ----------
CLEARANCE   = 1;
STANDOFF_H  = 4;
COMP_H      = 12;     // headroom above the PCB (lower it if you want a slimmer case)
STANDOFF_OD = 6;
SCREW_PILOT = 2.5;    // M3 self-tapping (about 2.2 for M2.5)

// locator pins
LOC_PIN_D    = LOC_D - 0.2;   // pin slightly smaller than the 1mm hole
LOC_BASE_D   = 2.4;           // thicker base so the pin is not a toothpick
LOC_PIN_EXTRA= 0.4;           // pin sticks out past the top of the PCB

INNER = [PCB_X + 2*CLEARANCE,
         PCB_Y + 2*CLEARANCE,
         STANDOFF_H + PCB_T + COMP_H];

OFF     = CLEARANCE + HOLE_OFF;       // screw hole from inner corner
OFF_LOC = CLEARANCE + LOC_Y_OFF;      // locator hole from inner corner (along Y)

// Box origin is the center of the inner cavity, same axes as the PCB (X right, Y up/back).
// z measured from the top surface of the PCB, converted to box coordinates:
function pcb_z(h) = -INNER[2]/2 + STANDOFF_H + PCB_T + h;

// ---------- Connector positions (PCB coordinates, from the circuit file) ----------
USBC_DATA_X = 3.5;
USBC_PWR_X  = 17;
SD_X        = -14;
SW_PWR_X    = 57/2 - 2.8 - 1.3;   // 24.4
SW_PWR_Y    = 95/2 - 8 - 5;       // 34.5
DISP_X      = 0;

// ---------- Cutout sizes ----------
USBC_CUT = [12, 6.5];   // fits a plug overmold, not just the receptacle
USBC_Z   = 1.6;         // center height above PCB top
SD_CUT   = [13, 3.2];
SD_Z     = 1.0;
DISP_CUT = [14, 5];     // 9-pin JST GH cable
DISP_Z   = 2;
SW_CUT   = [4, 7];      // slide switch slot in the lid (X wide, Y long)

module locator_pin() {
    cyl(d=LOC_BASE_D, h=STANDOFF_H, anchor=BOTTOM);
    cyl(d=LOC_PIN_D, h=STANDOFF_H + PCB_T + LOC_PIN_EXTRA, anchor=BOTTOM);
}

box_make(print=false, explode=10, hide_box=false, hide_parts=false)
box_shell_base_lid(INNER, wall_sides=2, wall_top=1.5, rim_gap=0,
                   rbot=1, rbot_inside=2, rtop=1, rtop_inside=1, rsides=5,
                   rim_height=2, walls_outside=true)
{
    // --- screw standoffs (3mm holes) ---
    M( OFF,  OFF) box_part(BOT, LEFT +FRONT) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M(-OFF,  OFF) box_part(BOT, RIGHT+FRONT) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M( OFF, -OFF) box_part(BOT, LEFT +BACK ) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M(-OFF, -OFF) box_part(BOT, RIGHT+BACK ) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);

    // --- locator pins (1mm holes) ---
    M( OFF,  OFF_LOC) box_part(BOT, LEFT +FRONT) locator_pin();
    M(-OFF,  OFF_LOC) box_part(BOT, RIGHT+FRONT) locator_pin();
    M( OFF, -OFF_LOC) box_part(BOT, LEFT +BACK ) locator_pin();
    M(-OFF, -OFF_LOC) box_part(BOT, RIGHT+BACK ) locator_pin();

    // --- back wall (top edge of the PCB): USB-C data, USB-C power, SD card ---
    Z(pcb_z(USBC_Z)) X(USBC_DATA_X) box_part(BACK) box_cutout(rect(USBC_CUT));
    Z(pcb_z(USBC_Z)) X(USBC_PWR_X)  box_part(BACK) box_cutout(rect(USBC_CUT));
    Z(pcb_z(SD_Z))   X(SD_X)        box_part(BACK) box_cutout(rect(SD_CUT));

    // --- front wall (bottom edge of the PCB): e-ink display cable ---
    Z(pcb_z(DISP_Z)) X(DISP_X) box_part(FRONT) box_cutout(rect(DISP_CUT));

    // --- lid: power slide switch slot ---
    X(SW_PWR_X) Y(SW_PWR_Y) box_part(TOP) box_cutout(rect(SW_CUT));
}
