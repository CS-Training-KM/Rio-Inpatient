function ExecuteScript(strId)
{
  switch (strId)
  {
      case "6JKzGOQiqhr":
        Script1();
        break;
      case "6fEACFCSuld":
        Script2();
        break;
      case "6lMMk3z1iss":
        Script3();
        break;
      case "6YR8dTuthzp":
        Script4();
        break;
      case "6URIcanvCiJ":
        Script5();
        break;
      case "63BeImU2sD3":
        Script6();
        break;
      case "6FChEA5xAxD":
        Script7();
        break;
  }
}

window.InitExecuteScripts = function()
{
var player = GetPlayer();
var object = player.object;
var once = player.once;
var addToTimeline = player.addToTimeline;
var setVar = player.SetVar;
var getVar = player.GetVar;
var update = player.update;
var pointerX = player.pointerX;
var pointerY = player.pointerY;
var showPointer = player.showPointer;
var hidePointer = player.hidePointer;
var slideWidth = player.slideWidth;
var slideHeight = player.slideHeight;
var getKeyDown = player.getKeyDown;
var keydown = player.keydown;
var keyup = player.keyup;
window.Script1 = function()
{
  player.once(() => {
const target = object('5UvUROBcq65');
const duration = 750;
const easing = 'ease-out';
const id = '5lKmA5GYp8g';
const pulseAmount = 0.07;
const delay = 6000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script2 = function()
{
  player.once(() => {
const target = object('6Qs9an6yIeh');
const duration = 750;
const easing = 'ease-out';
const id = '61rXV1w1tP0';
const pulseAmount = 0.07;
const delay = 6000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script3 = function()
{
  player.once(() => {
const target = object('5emSV5ZPcqO');
const duration = 750;
const easing = 'ease-out';
const id = '63I5XicA5Ta';
const pulseAmount = 0.07;
const delay = 3000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script4 = function()
{
  player.once(() => {
const target = object('5pUknUR5fLo');
const duration = 750;
const easing = 'ease-out';
const id = '6LzMM7WG6tW';
const pulseAmount = 0.07;
const delay = 4000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script5 = function()
{
  player.once(() => {
const target = object('5Xjanfv5FVD');
const duration = 750;
const easing = 'ease-out';
const id = '5zSsu3sE4nT';
const pulseAmount = 0.07;
const delay = 0;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script6 = function()
{
  player.once(() => {
const target = object('60bAfP6F9co');
const duration = 750;
const easing = 'ease-out';
const id = '6mQjs8z5XYx';
const pulseAmount = 0.07;
const delay = 2000;
addToTimeline(
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', delay, duration, easing }
), id
);
});
}

window.Script7 = function()
{
  const target = object('6FdKRwKdNKH');
const duration = 750;
const easing = 'ease-out';
const id = '68VY1BfqtAV';
const pulseAmount = 0.07;
player.addForTriggers(
id,
target.animate(
[ {scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' }, 
{scale: `${1 + pulseAmount}` }, 
{scale: '1' } ]
,
  { fill: 'forwards', duration, easing }
)
);
}

};
