let marks = -7;
if (marks < 0 || marks > 100) {
    console.log("INVALID MARKS!!");
    console.log("YOUR GPA DOESN'T EXIST!!");
}
else if (marks>=80 && marks<=100) {
    console.log("YOUR GRADE IS A+");
    console.log("YOUR GPA IS 5.00");
}

else if (marks>=70 && marks<80) {
    console.log("YOUR GRADE IS A");
    console.log("YOUR GPA IS 4.00");
}

else if (marks>=60 && marks<70) {
    console.log("YOUR GRADE IS A-");
    console.log("YOUR GPA IS 3.50");
}

else if (marks>=50 && marks<60) {
    console.log("YOUR GRADE IS B");
    console.log("YOUR GPA IS 3.00");
}
else if (marks>=40 && marks<50) {
    console.log("YOUR GRADE IS C");
    console.log("YOUR GPA IS 2.00");
}
else if (marks>=33 ) {
    console.log(" YOUR GRADE IS D");
    console.log("YOUR GPA IS 1.00");
}

else {
    console.log(" YOUR GRADE IS F");
    console.log("YOUR GPA IS 0.00");
}