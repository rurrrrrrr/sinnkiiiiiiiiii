let x = 1;
let speed = 10;
let y = 0;
const radius = 100;

function setup() {
    createCanvas(500, 500);
}

function draw() {
    background(220);

    x += speed;

    if (x + radius / 2 > width) {
        x = width - radius / 2;
        speed *= -1;
    }
    if (x - radius / 2 < 0){
        x =  radius / 2;
        speed *= -1;
        y = random(0,height);
    }

    circle(x, y, radius);
}
