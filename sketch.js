// additions:
  // website with buttons for different songs
  // key for readinig the graph
  // actual music playing + line for passing through the phrases?



let data;
let BGcolor = 20;
let hoverOpacity = 0;
let opacityUp = true;

let node = [];
// let roman;
const roman = ["I", "II", "III", "IV", "V", "VI", "VII"];



let lineX1;
let lineX2;
let lineY;
let ellipseSize = 1.5; // starting size
let rectMove = 1; //covers curves to create 'animation'
 let j = 0;

let myVar; 

function setValue(choice) {
//saves locally 'choice' (aka song #) under name 'selectedCSV' to be recalled alter
  localStorage.setItem("selectedCSV", choice);
  window.location.reload();
  document.getElementById("display").textContent = myVar;
  console.log("Variable set to: " + myVar);
    data = loadTable(myVar + '.csv', 'csv', 'header', () => {
    console.log("Loaded:", myVar);
  });

}


function preload () {
    myFont = loadFont('Filosofia SmallCaps Regular.otf');
    myVar = localStorage.getItem("selectedCSV") || "k208";
  
    data = loadTable('dataSheets/' + myVar + '.csv', 'csv', 'header', () => {
    console.log("Loaded:", myVar);
      });
      print(myVar);
}

function setup() {


//importing info from csv file
    let numPhrases = data.getRowCount();
    let scaleDegree = data.getColumn('scale degree');
    let tonality = data.getColumn('major/minor');
    let cadence = data.getColumn('cadence type');


  rectMode(CENTER);

//parameters for baseline
  lineX1 = windowWidth*0.1+8;
  lineX2 = windowWidth*0.9;
  lineY = windowHeight*0.6;
  
  let nodeDist = (lineX2-lineX1)/numPhrases;  

//  html integration
  var canvas = createCanvas(windowWidth-10, windowHeight*0.7-10);
  canvas.parent("dataVisSketch")
  background(BGcolor);
      textFont(myFont);

  
//make new nodes 
  for (i=0;i <= numPhrases+1; i++) {
    node[i] = new Node(lineX1+0.5*nodeDist+nodeDist*(i),lineY-(scaleDegree[i]-1)*0.07*windowHeight);
  }
  
  // node[1] = new Node(lineX1+20,lineY-(scaleDegree[0]-1)*25);
  // node[2] = new Node(lineX1+20+nodeDist,lineY-(scaleDegree[1]-1)*25);
  
    let rectMove = windowWidth; //covers curves to create 'animation'
  
}


function draw() {
  

  
  let numPhrases = data.getRowCount();

  let cadence = data.getColumn('cadence type');
  let tonality = data.getColumn('major/minor');
  let phrase = data.getColumn('phrase');
  let key = data.getColumn('key');
  let scaleDegree = data.getColumn('scale degree');
  let mod2 = data.getColumn('2nd mod');
  let modKey = data.getColumn('modkey');   

  let nodeDist = (lineX2-lineX1)/numPhrases;  
  background(BGcolor);


  lineX1 = windowWidth*0.1+8;
  lineX2 = windowWidth*0.9;
  lineY = windowHeight*0.6;
  
//start line
  stroke(120);
  line(lineX1,lineY,lineX2,lineY);
  
  noFill();  
  stroke(0);




//background lines
 for (i=6; i >= 0; i--) {
    push();
        stroke(40);
        strokeWeight(0.5);
        // setLineDash([windowWidth*0.01, windowWidth*0.01]);
        blendMode(SCREEN);
        line(lineX1,lineY-([i])*0.07*windowHeight,lineX2,lineY-([i])*0.07*windowHeight);
    pop();
        stroke(255);
        strokeWeight(0.5);
        text(roman[i], lineX1 -30 , lineY-([i])*0.07*windowHeight);
}

for (j=0; j <= numPhrases; j++) {
    //curve based on cadence type
    noFill();
    strokeWeight(1);
    if (cadence[j] == 0) {
        stroke(255);
        
      push();
        curve(
            node[j].x - 50,
            node[j].y + 4 * abs(node[j+1].y - node[j].y),
            node[j].x, node[j].y,
            node[j+1].x, node[j+1].y,
            node[j+1].x + 50,
            node[j+1].y + 4 * abs(node[j+1].y - node[j].y)
        );
      pop();
    } else {
      push();
        drawingContext.setLineDash([4, 6, 12, 6]);
            stroke(255);
            curve(
            node[j].x - 50,
            node[j].y - 4 * abs(node[j+1].y - node[j].y),
            node[j].x, node[j].y,
            node[j+1].x, node[j+1].y,
            node[j+1].x + 50,
            node[j+1].y - 4 * abs(node[j+1].y - node[j].y)
        );
      pop();
    }


//secondary modulation
  if (mod2[j] != 0) {
    line (node[j].x, lineY-(mod2[j]-1)*0.07*windowHeight,node[j].x,node[j].y)
    fill(0);
    ellipse(node[j].x, lineY-(mod2[j]-1)*0.07*windowHeight,   
    ellipseSize/node[j].numPhrase*8);
    fill(255);

  }
  
//assigns text values to major/minor parameter
    let tonalityDisplay = "";
      
      if (tonality[j] == 0) {
        tonalityDisplay = "major";
      } else if (tonality[j] == 1) {
        tonalityDisplay = "minor";
      } 
  
//highlight circle on hover  
  if (abs(node[j].x-mouseX) < nodeDist/2 && abs(node[j].y-mouseY) < 2*nodeDist) {
    
      if (node[j].hoverOpacity <= 50) {
      push();
        fill(255, node[j].hoverOpacity);
        stroke(255,node[j].hoverOpacity*5);  
        node[j]. hoverOpacity+=2;
        ellipse(node[j].x, node[j].y, 500/numPhrases + 5);
      pop();
    } else if (node[j].hoverOpacity == 52) {
      node[j].hoverOpacity = 52;
      fill(255, node[j].hoverOpacity);
              stroke(255,node[j].hoverOpacity*5);  

      ellipse(node[j].x, node[j].y, 500/numPhrases + 5);
    } else {
      node[j].hoverOpacity = 0;
      ellipse(node[j].x, node[j].y, 500/numPhrases + 5);
    }
//text on hover
      textAlign (CENTER);
      push();    
        noStroke();
        fill (255, node[j].hoverOpacity*5);    
        text(key[j] + ' ' + tonalityDisplay, node[j].x,
        node[j].y - node[j].numPhrase/2-35);
      if (mod2[j] != 0 ) {
        text('modulation from ' + modKey[j], node[j].x,
        node[j].y - node[j].numPhrase/2-50);
      }
      pop();

  } else {
    //reset when not hovering
    node[j].hoverOpacity = 0;
  }



//color based on major/minor key
  push();
    if (tonality[j] == 0) {
      fill(240);
    } else {
        stroke(255);
        fill(BGcolor);      
    }
    node[j].show();
  pop();
}

  j++;
  
//progression animation left to right
    if (rectMove < width) {
        fill(BGcolor);
        push();
        noStroke();
        rect(rectMove + width/2, height/2, width, height);
        pop();
        rectMove += 2 + width/250;
    }
  
//title text 
  push();
    noStroke();
    fill(255);
    textAlign (LEFT);
    textSize(numPhrases/6+windowWidth/50);
    text('Scarlatti - Sonata ' + myVar, lineX1, 0.1*windowHeight);
  pop();

}


class Node {
  constructor (x,y){
    this.x = x;
    this.y = y;
    this.numPhrase = data.getRowCount();
    this.hoverOpacity = 0;
  }
  
  show(){
    
    if (ellipseSize < 20) {
        ellipseSize += (20 - ellipseSize) * 0.06
        // easing function!!
    }
      strokeWeight(2.3);
      ellipse(this.x,this.y,ellipseSize/this.numPhrase*10+2);

    
  }

}

function setLineDash(list) {
  drawingContext.setLineDash(list);
}