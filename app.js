var totalStudents = 0;

function checkResult(marks) {

    var status;

    if (marks >= 40) {
        status = "Pass";
    } else {
        status = "Fail";
    }

    return status;
}
for (var i = 1; i <= 3; i++) {

    var name = prompt("Enter name:");
    var marks = Number(prompt("Enter marks:"));

    var result = checkResult(marks);

    totalStudents++;

    console.log("Student " + i);
    console.log("Name: " + name);
    console.log("Marks: " + marks);
    console.log("Result: " + result);
    // console.log("result");
}


console.log("Total Students: " + totalStudents);