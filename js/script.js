let homework = document.getElementById("homework");
let darkClickBtn = document.getElementById("darkClickBtn");
let lightClickBtn = document.getElementById("lightClickBtn");
let hideBtn = document.getElementById("hideBtn")

function dark(){
  document.body.style.background ="#000"
  homework.style.color="#fff"

}
function light(){
  document.body.style.background ="white"
  homework.style.color="#000"

}


$("#hideBtn").click(function(){
  $("#homework").hide(2000);
 
});

$("#showBtn").click(function(){
  $("#homework").show(2000);
 
});
 



$("#showBtn").click(function(){
  $(".box").show(2000);
 
});
$("#hideBtn").click(function(){
  $(".box").hide(2000);
});
$("#hideshow").click(function(){
  $(".box").toggle(2000);
});
$("#slideUp").click(function(){
  $(".box").slideUp(2000);
});
$("#slideDown").click(function(){
  $(".box").slideDown(2000);
});
$("#slideUpDown").click(function(){
  $(".box").slideToggle(2000);
});
$("#fadeIn").click(function(){
  $(".box").fadeIn(2000);
});
$("#fadeOut").click(function(){
  $(".box").fadeOut(2000);
});
$("#fadeInOut").click(function(){
  $(".box").fadeToggle(2000);
});



