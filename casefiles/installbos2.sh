wget https://github.com/BelfrySCAD/BOSL2/archive/refs/heads/master.zip 
unzip "master.zip" 
mv BOSL2-master BOSL2

cp -r ./BOSL2 "/mnt/c/Users/`echo $USER`/Documents/OpenSCAD/libraries"

cd "/mnt/c/Users/`echo $USER`/Documents/OpenSCAD/libraries"
git clone https://github.com/lijon/jl_scad.git