const patients = [
    { name: "Alice", age: 30 },
    { name: "Bob", age: 65 },
    { name: "Charlie", age: 48 }
];


patients.push({ name: "Edward", age: 72 });


let oldestPatient = patients[0];

for (let i = 1; i < patients.length; i++) {
    if (patients[i].age > oldestPatient.age) {
        oldestPatient = patients[i];
    }
}

console.log("Oldest Patient:", oldestPatient.name, "with Age:", oldestPatient.age);