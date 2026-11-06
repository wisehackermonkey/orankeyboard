import { KeyMatrix } from "lib/KeyMatrix"
const oranboard = 
   [["F1","F2","F3","F4","F5","F6","F7","F8","F9","F10","F11","F12","screenshot",{"x":0.25},"mute",{"n":true},"volumeup","volumedown",{"x":0.25},"⏪",{"n":true},"⏯️","⏩"],
[{"y":0.25,"w":2},"insert","1","2","3","4","5","6","7","8","9","0","interrobang",{"x":0.25},"7","8","9",{"x":0.25},"\n(","\n)",{"h":2},"delete"],
[{"w":2},"delete","~","`","{",{"a":5},"}",{"a":4},"<",">","[","]","-","+","underscore",{"x":0.25},"4",{"n":true},"5","6",{"x":0.25},"*","/"],
[{"w":2},"backspace","!","@","#","$","%","^","&","*","(",")","|",{"x":0.25},"1","2","3",{"x":0.25,"h":2},"+","-",{"h":2},"enter"],
[{"w":2},"tab","Q","W","E","R","T","Y","U","I","O","P",":",{"x":0.25,"w":2},"0","period",{"x":1.25},"equals"],
[{"w":2},"shift","A","S","D",{"n":true},"F","G","H",{"n":true},"J","K","L","?",";"],
[{"w":2,"n":true},"Ctrl","Z","X","C","V","B","N","M","comma","","slash","backslash",{"x":0.25,"h":2},"arrowleft","arrowup",{"h":2},"arrowright",{"x":0.25,"h":2},"start",{"a":5},"scrollup",{"a":4,"h":2},"end"],
["Esc","Win","Alt",{"w":6.25},"space","'","\"",{"w":1.75},"enter",{"x":1.25,"n":true},"arrowdown",{"x":2.25,"a":5,"n":true},"scrolldown"]]

export default () => (
	<board
	width="500mm"
	height="200mm"
	>

		<KeyMatrix
    pcbX={60}
    pcbY={0}
			layout={oranboard}
			colToMicroPin={[
				"net.COL0",
				"net.COL1",
				"net.COL2",
				"net.COL3",
				"net.COL4",
				"net.COL5",
				"net.COL6",
				"net.COL7",
				"net.COL8",
				"net.COL9",
				"net.COL10",
				"net.COL11",
				"net.COL12",
				"net.COL13",
				"net.COL14",
				"net.COL15",
				"net.COL16",
				"net.COL17",
				"net.COL18",
			]}
			rowToMicroPin={[
				"net.ROW0",
				"net.ROW1",
				"net.ROW2",
				"net.ROW3",
				"net.ROW4",
				"net.ROW5",
				"net.ROW6",
				"net.ROW7"
			]}
		/>
	</board>
)