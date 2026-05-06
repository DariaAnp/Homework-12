console.log("Scope and this");

function greetUser(name = "Guest") {
  console.log("Hello,", name);
}

greetUser();         
greetUser("Daria");  

const user1 = {
  name: "Daria",
  sayHi: () => {
    console.log("Arrow this:", this.name);
  }
};

user1.sayHi(); 

const user2 = {
  name: "Daria",
  sayHi: function() {
    console.log("Regular this:", this.name);
  }
};

user2.sayHi(); 

for (var i = 0; i < 3; i++) {}

console.log("var i:", i); 

for (let j = 0; j < 3; j++) {}

try {
  console.log("let j:", j); 
} catch (error) {
  console.log("Error:", error.message);
}
