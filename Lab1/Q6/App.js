import React, { useState } from "react";
import {
  View,
  Text,
  TextInput,
  Button,
  ScrollView,
  StyleSheet,
} from "react-native";

function EmployeeInfo({ fullName, age, occupation }) {
  return (
    <View style={styles.resultBox}>
      <Text style={styles.resultText}>Full name: {fullName}</Text>
      <Text style={styles.resultText}>Age: {age}</Text>
      <Text style={styles.resultText}>Occupation: {occupation}</Text>
    </View>
  );
}

export default function App() {
  const [fullName, setFullName] = useState("");
  const [age, setAge] = useState("");
  const [occupation, setOccupation] = useState("");
  const [showEmployee, setShowEmployee] = useState(false);
  const [message, setMessage] = useState("");

  const [number, setNumber] = useState("");
  const [sumResult, setSumResult] = useState("");

  const [num1, setNum1] = useState("");
  const [num2, setNum2] = useState("");
  const [num3, setNum3] = useState("");
  const [minResult, setMinResult] = useState("");

  const [hailstoneNumber, setHailstoneNumber] = useState("");
  const [hailstoneResult, setHailstoneResult] = useState("");

  function updateEmployee() {
    setShowEmployee(true);
    setMessage("Update successfully!");
  }

  function sumFirstAndLastDigit() {
    const value = Math.abs(parseInt(number));

    if (isNaN(value)) {
      setSumResult("Please enter a valid number");
      return;
    }

    const str = value.toString();
    const firstDigit = parseInt(str[0]);
    const lastDigit = parseInt(str[str.length - 1]);

    setSumResult(`Sum = ${firstDigit + lastDigit}`);
  }

  function findMinimum() {
    const a = parseFloat(num1);
    const b = parseFloat(num2);
    const c = parseFloat(num3);

    if (isNaN(a) || isNaN(b) || isNaN(c)) {
      setMinResult("Please enter 3 valid numbers");
      return;
    }

    const min = Math.min(a, b, c);
    setMinResult(`Minimum = ${min}`);
  }

  function generateHailstone() {
    let n = parseInt(hailstoneNumber);

    if (isNaN(n) || n <= 0) {
      setHailstoneResult("Please enter a positive number");
      return;
    }

    const sequence = [];

    while (n !== 1) {
      sequence.push(n);

      if (n % 2 === 0) {
        n = n / 2;
      } else {
        n = n * 3 + 1;
      }
    }

    sequence.push(1);
    setHailstoneResult(sequence.join(" → "));
  }

  return (
    <ScrollView style={styles.container}>
      <Text style={styles.title}>Question 6 - Props and State</Text>

      <View style={styles.section}>
        <Text style={styles.heading}>1. Employee Information</Text>

        <TextInput
          style={styles.input}
          placeholder="Full name"
          value={fullName}
          onChangeText={setFullName}
        />

        <TextInput
          style={styles.input}
          placeholder="Age"
          value={age}
          onChangeText={setAge}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Occupation"
          value={occupation}
          onChangeText={setOccupation}
        />

        <Button title="Update" onPress={updateEmployee} />

        {message !== "" && <Text style={styles.success}>{message}</Text>}

        {showEmployee && (
          <EmployeeInfo
            fullName={fullName}
            age={age}
            occupation={occupation}
          />
        )}
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>2. Sum first and last digit</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter a number"
          value={number}
          onChangeText={setNumber}
          keyboardType="numeric"
        />

        <Button title="Calculate Sum" onPress={sumFirstAndLastDigit} />
        <Text style={styles.answer}>{sumResult}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>3. Minimum of three numbers</Text>

        <TextInput
          style={styles.input}
          placeholder="Number 1"
          value={num1}
          onChangeText={setNum1}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Number 2"
          value={num2}
          onChangeText={setNum2}
          keyboardType="numeric"
        />

        <TextInput
          style={styles.input}
          placeholder="Number 3"
          value={num3}
          onChangeText={setNum3}
          keyboardType="numeric"
        />

        <Button title="Find Minimum" onPress={findMinimum} />
        <Text style={styles.answer}>{minResult}</Text>
      </View>

      <View style={styles.section}>
        <Text style={styles.heading}>4. Hailstone Sequence</Text>

        <TextInput
          style={styles.input}
          placeholder="Enter positive number"
          value={hailstoneNumber}
          onChangeText={setHailstoneNumber}
          keyboardType="numeric"
        />

        <Button title="Generate Hailstone" onPress={generateHailstone} />
        <Text style={styles.answer}>{hailstoneResult}</Text>
      </View>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: 20,
    marginTop: 30,
    backgroundColor: "#fff",
  },

  title: {
    fontSize: 24,
    fontWeight: "bold",
    marginBottom: 20,
    textAlign: "center",
  },

  section: {
    marginBottom: 30,
    padding: 15,
    borderWidth: 1,
    borderColor: "#ccc",
    borderRadius: 8,
  },

  heading: {
    fontSize: 18,
    fontWeight: "bold",
    marginBottom: 10,
  },

  input: {
    borderWidth: 1,
    borderColor: "#999",
    borderRadius: 5,
    padding: 10,
    marginBottom: 10,
  },

  success: {
    marginTop: 10,
    color: "green",
    fontWeight: "bold",
  },

  resultBox: {
    marginTop: 10,
    padding: 10,
    backgroundColor: "#eee",
  },

  resultText: {
    fontSize: 16,
  },

  answer: {
    marginTop: 10,
    fontSize: 16,
    fontWeight: "bold",
  },
});