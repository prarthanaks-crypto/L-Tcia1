const patients = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 65 },
    { name: "Charlie", age: 48 },
    { name: "Diana", age: 22 }
];


const removedPatient = patients.pop();
console.log("Removed Patient:", removedPatient.name);


patients.sort((a, b) => a.age - b.age);

console.log("Sorted Patients by Age:", patients);