include <jl_scad/box.scad>
include <jl_scad/parts.scad>

//$pcb_skell_offset = 1;
//$box_hieght = 20;
//$box_width = 57;
//$box_length = 95;

box_make(explode=30)
box_shell_base_lid([57,95,20 ]){
box_part(BOT, CENTER);
//cube([57,95,1],anchor=BOTTOM);  
//cube([w,l,box_hieght]);  
box_standoff_clamp(2);
}