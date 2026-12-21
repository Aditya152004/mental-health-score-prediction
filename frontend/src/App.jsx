
import { useState } from "react";
import axios from "axios";
import "./App.css";

function App() {
  const [form, setForm] = useState({
    Age: 22,
    Gender: "Male",
    Country: "India",
    Academic_Level: "Undergraduate",
    Avg_Daily_Usage_Hours: 4,
    Most_Used_Platform: "Instagram",
    Daily_Unlocks: 50,
    Study_Hours: 3,
    Physical_Activity_Hours: 1,
    Sleep_Hours_Per_Night: 7,
    Stress_Level: "Medium",
    Purpose_Of_Use: "Education"
  });

  const [result, setResult] = useState(null);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const predict = async () => {
    try {
      const response = await axios.post(
        "http://127.0.0.1:8000/predict",
        form
      );

      setResult(response.data.predicted_score);
    } catch (error) {
      alert("Backend connection failed!");
    }
  };

  const fields = [
    ["Gender", ["Male", "Female"]],
    ["Country", ["India", "USA", "Canada", "Other"]],
    ["Academic_Level", ["Undergraduate", "Graduate", "High School"]],
    ["Most_Used_Platform", ["Instagram", "TikTok", "Facebook", "YouTube"]],
    ["Stress_Level", ["Low", "Medium", "High", "Very High"]],
    ["Purpose_Of_Use", ["Education", "Entertainment", "Networking", "News"]]
  ];

  const numbers = [
    "Age",
    "Avg_Daily_Usage_Hours",
    "Daily_Unlocks",
    "Study_Hours",
    "Physical_Activity_Hours",
    "Sleep_Hours_Per_Night"
  ];

  return (
    <div className="container">
      <h1>Mental Health Score Prediction</h1>

      {numbers.map((field) => (
        <div key={field}>
          <label>{field.replaceAll("_", " ")}</label>
          <input
            type="number"
            name={field}
            value={form[field]}
            onChange={handleChange}
          />
        </div>
      ))}

      {fields.map(([field, options]) => (
        <div key={field}>
          <label>{field.replaceAll("_", " ")}</label>
          <select
            name={field}
            value={form[field]}
            onChange={handleChange}
          >
            {options.map((option) => (
              <option key={option} value={option}>
                {option}
              </option>
            ))}
          </select>
        </div>
      ))}

      <button onClick={predict}>Predict Score</button>

      {result !== null && (
        <h2>Predicted Score: {result} / 10</h2>
      )}
    </div>
  );
}

export default App;
