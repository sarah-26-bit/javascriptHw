// Task 2: About-me page
const aboutMe = {
  name: "Devananda",
  course: "BE CSE (AI & ML)",
  city: "Bengaluru",
  favoriteLanguage: "C++ / JavaScript"
};

console.table(aboutMe);

// Task 3: Temperature converter
const celsius = 37;
const fahrenheit = (celsius * 9) / 5 + 32;
console.log(`${celsius}°C is equal to ${fahrenheit}°F`);

// Task 4: Type report
const str = "Hello";               
const num = 42;                    
const bigIntVal = 9007199254740991n; 
const isStudent = true;            
let notAssigned;                
const emptyVal = null;             
const uniqueId = Symbol("id"); 
const userObj = { role: "dev" }; 

console.log(typeof str); 
console.log(typeof num);         
console.log(typeof bigIntVal);
console.log(typeof isStudent);   
console.log(typeof notAssigned); 
console.log(typeof emptyVal);  
console.log(typeof uniqueId);    
console.log(typeof userObj);     

// Task 5: Predict and run
console.log("5" + 2);          
console.log("5" - 2);          
console.log(true + 1);         
console.log(false == 0);       
console.log(false === 0);      
console.log(null == undefined);
console.log(null === undefined);
console.log([] == false);      
console.log("" == 0);          
console.log(" " == 0);         
console.log(NaN == NaN);       
console.log(typeof NaN);      
console.log("10" > "2");       
console.log(1 + "2" + 3);      
console.log(1 + 2 + "3");   