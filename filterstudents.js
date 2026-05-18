//given an array of students {name,email,gender,age} write a javascript function that filters students data to get male students above 21
// given an array of students{name,email,gender,age} , write a javascript function that filters students data to get male students above age 21

const students = [
  {
    name: "Albert Kipchirchir",
    email: "albert@eldohub.ac.ke",
    gender: "male",
    age: 25,
    isInsured: false,
  },
  {
    name: "Faith Chepkoech",
    email: "faith.c@eldohub.ac.ke",
    gender: "female",
    age: 22,
    isInsured: true,
  },
  {
    name: "Emmanuel Kiprop",
    email: "emmanuel.k@eldohub.ac.ke",
    gender: "male",
    age: 24,
    isInsured: false,
  },
  {
    name: "Mercy Jemutai",
    email: "mercy.j@eldohub.ac.ke",
    gender: "female",
    age: 21,
    isInsured: true,
  },
  {
    name: "Brian Kimutai",
    email: "brian.k@eldohub.ac.ke",
    gender: "male",
    age: 26,
    isInsured: false,
  },
  {
    name: "Sharon Chebet",
    email: "sharon.c@eldohub.ac.ke",
    gender: "female",
    age: 23,
    isInsured: true,
  },
  {
    name: "Victor Kiprono",
    email: "victor.k@eldohub.ac.ke",
    gender: "male",
    age: 27,
    isInsured: true,
  },
  {
    name: "Brenda Cherotich",
    email: "brenda.c@eldohub.ac.ke",
    gender: "female",
    age: 20,
    isInsured: false,
  },
  {
    name: "Kevin Kipkemboi",
    email: "kevin.k@eldohub.ac.ke",
    gender: "male",
    age: 25,
    isInsured: true,
  },
  {
    name: "Diana Chepkemoi",
    email: "diana.c@eldohub.ac.ke",
    gender: "female",
    age: 22,
    isInsured: false,
  },
  {
    name: "Collins Kipkorir",
    email: "collins.k@eldohub.ac.ke",
    gender: "male",
    age: 24,
    isInsured: true,
  },
  {
    name: "Naomi Jepchumba",
    email: "naomi.j@eldohub.ac.ke",
    gender: "female",
    age: 23,
    isInsured: false,
  },
  {
    name: "Gideon Kiprotich",
    email: "gideon.k@eldohub.ac.ke",
    gender: "male",
    age: 28,
    isInsured: true,
  },
  {
    name: "Sheila Chepkorir",
    email: "sheila.c@eldohub.ac.ke",
    gender: "female",
    age: 21,
    isInsured: true,
  },
  {
    name: "Dennis Kipngetich",
    email: "dennis.k@eldohub.ac.ke",
    gender: "male",
    age: 25,
    isInsured: false,
  },
  {
    name: "Ruth Jeptoo",
    email: "ruth.j@eldohub.ac.ke",
    gender: "female",
    age: 24,
    isInsured: true,
  },
  {
    name: "Amos Kiposgei",
    email: "amos.k@eldohub.ac.ke",
    gender: "male",
    age: 26,
    isInsured: false,
  },
  {
    name: "Lydia Chelagat",
    email: "lydia.c@eldohub.ac.ke",
    gender: "female",
    age: 22,
    isInsured: true,
  },
  {
    name: "Philemon Kipkurui",
    email: "philemon.k@eldohub.ac.ke",
    gender: "male",
    age: 20,
    isInsured: false,
  },
  {
    name: "Cynthia Jerotich",
    email: "cynthia.j@eldohub.ac.ke",
    gender: "female",
    age: 23,
    isInsured: true,
  },
];


function getStudentsAboveAge(age,gender, listOfAllStudents){
const filteredStudents = listOfAllStudents.filter(student => student.gender==gender)
console.log(filteredStudents);
const ageFilteredStudents = filteredStudents.filter(student => student.age > age);
console.log(ageFilteredStudents);
return ageFilteredStudents;
}

getStudentsAboveAge(21,"male",students)

// write a function that sort the whole list of students by age in descending - oldest to youngest
 function sortStudentsByAge(listOfAllStudents){
    const sortedStudents = listOfAllStudents.sort((a,b) => b.age - a.age);
    console.log(sortedStudents);
    return sortedStudents;
 }
 sortStudentsByAge(students)

//write a function that will create a exact copy of the list of students but with emails reading @gmail.com instead of @eldohub.ac.ke use loop instead of map
/* function updateStudentEmails(listOfAllStudents) {
    // We create a NEW array based on the old one
    const updatedStudents = listOfAllStudents.map(student => {
        return {
            ...student, // This copies all existing properties (name, id, etc.)
            email: student.email.replace("@eldohub.ac.ke", "@gmail.com") // This overwrites just the email
        };
    });
    return updatedStudents;
}
console.log(updateStudentEmails(students));
 */
function updateStudentEmails(listOfAllStudents) {
    
    const updatedStudents = [];  
    for ( student of listOfAllStudents) {
        const modifiedStudent = {
            ...student,
            email: student.email.replace("@eldohub.ac.ke", "@gmail.com")
        };
        updatedStudents.push(modifiedStudent);
    }
    return updatedStudents;
}
console.log(updateStudentEmails(students));

/* function updateStudentEmails(listOfAllStudents){
    const updatedStudents = listOfAllStudents.map(student => student.email=student.email.replace("@eldohub.ac.ke", "@gmail.com"));
       
    console.log(updatedStudents);
    return updatedStudents;
}
updateStudentEmails(students) */