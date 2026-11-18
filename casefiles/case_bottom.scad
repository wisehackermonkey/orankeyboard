include <jl_scad/utils.scad>
include <jl_scad/box.scad>
include <jl_scad/parts.scad>

$slop = 0.1;
$fs = $preview ? 0.5 : 0.125;
$fa = 1;

// ---------- PCB ----------
PCB_X      = 57;    // mm (WIDTH)
PCB_Y      = 95;    // mm (HEIGHT)
PCB_T      = 1.6;   // mm thickness
HOLE_D     = 3;     // mm
HOLE_OFF   = 3;     // mm from each edge to hole center

// ---------- Case ----------
CLEARANCE   = 1;    // gap between PCB edge and inner wall
STANDOFF_H  = 4;    // space under PCB (for solder joints / pins)
COMP_H      = 12;   // space above PCB for tallest component
STANDOFF_OD = 6;
SCREW_PILOT = 2.5;  // hole in standoff for an M3 self-tapping screw (use ~2.2 for M2.5)

// inner cavity size (walls are added outside because walls_outside=true)
INNER = [PCB_X + 2*CLEARANCE,
         PCB_Y + 2*CLEARANCE,
         STANDOFF_H + PCB_T + COMP_H];

// hole center distance from the inner corner of the box
OFF = CLEARANCE + HOLE_OFF;

box_make(print=false, explode=10, hide_box=false, hide_parts=false)
box_shell_base_lid(INNER,  wall_sides=2, wall_top=1.5, rim_gap=0, rbot=1, rbot_inside=2,
                   rtop=1, rtop_inside=1, rsides=5, rim_height=2, walls_outside=true)
{
    // PCB mounting standoffs on the bottom half, one per drill hole.
    // M(x,y) moves inward from the corner each part is anchored to.
    M( OFF,  OFF) box_part(BOT, LEFT +FRONT) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M(-OFF,  OFF) box_part(BOT, RIGHT+FRONT) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M( OFF, -OFF) box_part(BOT, LEFT +BACK ) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);
    M(-OFF, -OFF) box_part(BOT, RIGHT+BACK ) standoff(h=STANDOFF_H, od=STANDOFF_OD, id=SCREW_PILOT);

    // Example connector cutout on the front wall (adjust size/position to your board)
    // Z(STANDOFF_H + PCB_T) box_part(FRONT+BOT, BOT) box_cutout(rect([12,8]), depth=3, anchor=FRONT+BOTTOM);
}
