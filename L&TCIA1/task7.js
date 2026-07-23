const patients = [
    { id: 101, name: "Alice", age: 30 },
    { id: 102, name: "Bob", age: 65 },
    { id: 103, name: "Charlie", age: 48 },
    { id: 104, name: "Diana", age: 22 }
];

// Loop using continue to skip patients under 40
for (let i = 0; i < patients.length; i++) {
    if (patients[i].age < 40) {
        continue; // Skip younger patients
    }
    console.log("Processing Senior Patient:", patients[i].name, "Age:", patients[i].age);
}