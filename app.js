var name;
var english, urdu, islamiyat, biology, computer;
var total, percentage, grade;

name = prompt("Enter Student Name:");

english = Number(prompt("Enter English Marks:"));
urdu = Number(prompt("Enter Urdu Marks:"));

islamiyat = Number(prompt("Enter Islamiyat Marks:"));
biology =     Number(prompt("Enter Biology Marks:"));

computer = Number(prompt("Enter Computer Marks:"));

total = english + urdu + islamiyat + biology + computer;

percentage = (total / 450) * 100;

if (percentage >= 80) {
    grade = "A+ Grade";
}
else if (percentage >= 70) {  grade = "A Grade";
}

else if (percentage >= 60) {
 grade = "B Grade";
}

else if (percentage >= 50) {
grade = "C Grade";
}

else if (percentage >= 40) {
            grade = "D Grade";
}
else {
                      grade = "Fail";
}


document.write("<h2 align='center'>Student Marksheet</h2>");
document.write("<table border='20px' width='600' align='center' cellpadding='10'>");

document.write("<tr>");
document.write    ("<td colspan='4'>Name: " + name + "</td>");
document.write             ("</tr>");


document.write("<tr>");
document.write("<th rowspan='2'>S.No.</th>");
document.write("<th rowspan='2'>Subjects</th>");
document.write("<th colspan='2'>Marks</th>");
document.write("</tr>");

document.write("<tr>");
document.write("<th>Obtained Marks</th>");
document.write("<th>Total Marks</th>");
document.write("</tr>");


document.write("<tr>");
document.write("<td>1</td>");
document.write("<td>English</td>");
document.write("<td>" + english + "</td>");
document.write("<td>100</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>2</td>");
document.write("<td>Urdu</td>");
document.write("<td>" + urdu + "</td>");
document.write("<td>100</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>3</td>");
document.write("<td>Islamiyat</td>");
document.write("<td>" + islamiyat + "</td>");
document.write("<td>50</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>4</td>");
document.write("<td>Biology</td>");
document.write("<td>" + biology + "</td>");
document.write("<td>100</td>");
document.write("</tr>");

document.write("<tr>");
document.write("<td>5</td>");
document.write("<td>Computer</td>");
document.write("<td>" + computer + "</td>");
document.write("<td>100</td>");
document.write("</tr>");

document.write("</table>");

document.write("<h3 align='center'>Grand Total: " + total + " / 450</h3>");

document.write("<h3 align='center'>Percentage: " + percentage.toFixed(2) + "%</h3>");

document.write("<h3 align='center'>Grade: " + grade + "</h3>");