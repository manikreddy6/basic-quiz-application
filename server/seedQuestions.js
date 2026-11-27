const mongoose = require("mongoose");
const dotenv = require("dotenv");

const Question = require("./models/Question");

dotenv.config();

const questions = [
  // DATA STRUCTURE
  {
    subject: "Data Structure",
    question: "Which data structure follows the LIFO principle?",
    options: ["Stack", "Queue", "Array", "Linked List"],
    answer: "Stack"
  },
  {
    subject: "Data Structure",
    question: "Which data structure follows the FIFO principle?",
    options: ["Stack", "Queue", "Tree", "Graph"],
    answer: "Queue"
  },
  {
    subject: "Data Structure",
    question: "Which data structure is commonly used for recursion?",
    options: ["Queue", "Stack", "Array", "Graph"],
    answer: "Stack"
  },
  {
    subject: "Data Structure",
    question: "What is the worst-case time complexity of linear search?",
    options: ["O(1)", "O(log n)", "O(n)", "O(n²)"],
    answer: "O(n)"
  },
  {
    subject: "Data Structure",
    question: "Which data structure stores elements in contiguous memory?",
    options: ["Linked List", "Array", "Tree", "Graph"],
    answer: "Array"
  },

  // OBJECT ORIENTED PROGRAMMING
  {
    subject: "Object Oriented Programming",
    question: "Which concept allows a class to acquire properties of another class?",
    options: ["Inheritance", "Encapsulation", "Abstraction", "Polymorphism"],
    answer: "Inheritance"
  },
  {
    subject: "Object Oriented Programming",
    question: "Which concept hides internal implementation details?",
    options: ["Inheritance", "Encapsulation", "Polymorphism", "Compilation"],
    answer: "Abstraction"
  },
  {
    subject: "Object Oriented Programming",
    question: "Which OOP concept means one interface with many implementations?",
    options: ["Inheritance", "Polymorphism", "Encapsulation", "Class"],
    answer: "Polymorphism"
  },
  {
    subject: "Object Oriented Programming",
    question: "What is an object?",
    options: [
      "Instance of a class",
      "A function",
      "A loop",
      "A database"
    ],
    answer: "Instance of a class"
  },
  {
    subject: "Object Oriented Programming",
    question: "Which keyword is commonly used to create an object in Java?",
    options: ["class", "new", "object", "create"],
    answer: "new"
  },

  // DATABASE MANAGEMENT SYSTEM
  {
    subject: "Database Management System",
    question: "What does DBMS stand for?",
    options: [
      "Database Management System",
      "Data Backup Management System",
      "Database Machine System",
      "Data Management Software"
    ],
    answer: "Database Management System"
  },
  {
    subject: "Database Management System",
    question: "Which language is commonly used to query relational databases?",
    options: ["HTML", "SQL", "CSS", "XML"],
    answer: "SQL"
  },
  {
    subject: "Database Management System",
    question: "Which key uniquely identifies a record in a table?",
    options: ["Foreign Key", "Primary Key", "Candidate Key", "Composite Key"],
    answer: "Primary Key"
  },
  {
    subject: "Database Management System",
    question: "Which command is used to retrieve data from a database?",
    options: ["INSERT", "UPDATE", "SELECT", "DELETE"],
    answer: "SELECT"
  },
  {
    subject: "Database Management System",
    question: "Which command is used to add a new record?",
    options: ["SELECT", "INSERT", "UPDATE", "DROP"],
    answer: "INSERT"
  },

  // PROBABILITY & STATISTICS
  {
    subject: "Probability & Statistics",
    question: "What is the probability of getting a head when a fair coin is tossed?",
    options: ["0", "1/2", "1", "2"],
    answer: "1/2"
  },
  {
    subject: "Probability & Statistics",
    question: "What is the mean of 2, 4, 6, 8?",
    options: ["4", "5", "6", "7"],
    answer: "5"
  },
  {
    subject: "Probability & Statistics",
    question: "What is the median of 2, 4, 6, 8, 10?",
    options: ["4", "5", "6", "8"],
    answer: "6"
  },
  {
    subject: "Probability & Statistics",
    question: "What is the probability of an impossible event?",
    options: ["0", "1/2", "1", "2"],
    answer: "0"
  },
  {
    subject: "Probability & Statistics",
    question: "Which measure represents the most frequently occurring value?",
    options: ["Mean", "Median", "Mode", "Range"],
    answer: "Mode"
  },

  // WEB TECHNOLOGY
  {
    subject: "Web Technology",
    question: "What does HTML stand for?",
    options: [
      "Hyper Text Markup Language",
      "High Text Machine Language",
      "Hyperlink Text Management Language",
      "Home Tool Markup Language"
    ],
    answer: "Hyper Text Markup Language"
  },
  {
    subject: "Web Technology",
    question: "Which language is used to style web pages?",
    options: ["HTML", "CSS", "SQL", "Java"],
    answer: "CSS"
  },
  {
    subject: "Web Technology",
    question: "Which language is commonly used to add interactivity to web pages?",
    options: ["HTML", "CSS", "JavaScript", "SQL"],
    answer: "JavaScript"
  },
  {
    subject: "Web Technology",
    question: "Which protocol is commonly used to transfer web pages?",
    options: ["HTTP", "FTP", "SMTP", "SSH"],
    answer: "HTTP"
  },
  {
    subject: "Web Technology",
    question: "Which HTML tag is used to create a hyperlink?",
    options: ["<p>", "<a>", "<h1>", "<img>"],
    answer: "<a>"
  }
];

async function seedQuestions() {
  try {
    await mongoose.connect(process.env.MONGO_URI);

    console.log("MongoDB Connected");

    await Question.deleteMany({});

    await Question.insertMany(questions);

    console.log("25 questions inserted successfully!");

    process.exit(0);
  } catch (error) {
    console.error("Error:", error.message);
    process.exit(1);
  }
}

seedQuestions();