// Based on your curriculum, here are **12 practice questions** with real-world scenarios to sharpen algorithm and data manipulation skills:


/* ## **String & Number Manipulation**

**1. Social Media Username Validator**

> A social media platform needs to validate usernames. Create a function that takes a username string and returns `true` if it:
>
> - Is between 3-20 characters
> - Contains only letters, numbers, and underscores
> - Doesn't start with a number
>
> Example: `validateUsername("john_doe123")` → `true`
 */
/* function validateUsername(username) {
    const username = "john_doe123";
    if (username.length < 3 || username.length > 20) {
        return false;
    }

    const allowedPattern = /^[a-zA-Z0-9_]+$/;
    if (!allowedPattern.test(username)) {
        return false;
    }
    if (/^[0-9]/.test(username)) {
        return false;
    }
    return true;
}
console.log(validateUsername); */ // true
//**2. Password Strength Checker**

 /*  > Write a function that analyzes password strength. Given a password string, return an object with:
>
> - `strength`: "weak", "medium", or "strong"
> - `hasNumbers`: boolean
> - `hasSpecialChars`: boolean
> - `length`: number
>
> Rules: weak < 6 chars, medium 6-12 chars, strong > 12 chars with mixed requirements

--- */ 
function analyzePassword(password) {
    const hasNumbers = /\d/.test(password);
    const hasSpecialCharacters = /[!@#$%^&*(),.?":{}|<>]/.test(password);
    const lenght = password.length;

    if (lenght <6){
        strength = "weak";
    }
    else if (lenght >= 6 && lenght <= 12) {
     strength = "medium";
    }
    if (length >12 && hasNumbers && hasSpecialCharacters) {
        strength = "strong";
    }
    return {
        strength,
        hasNumbers,
        hasSpecialCharacters,
        length
    };
}

/* ## **Array Transformations**
c

function analyzeGrades(students) {
    // Calculate average grade per student
    students.forEach(student => {
        const total = student.scores.reduce((sum, score) => sum + score, 0);
        student.average = total / student.scores.length;
    });

    // Sort students by average grade in descending order
    const sortedStudents = students.sort((a, b) => b.average - a.average);

    // Get top 3 performers
    const top3 = sortedStudents.slice(0, 3);

    // Identify students needing tutoring
    const needingTutoring = students.filter(student => student.average < 70);

    return {
        top3,
        needingTutoring
    };
}

/* **5. Duplicate Remover with Count**

> Write a function that takes an array of emails and returns:
>
> - An array with unique emails
> - An object showing `{email: count}` of duplicates found
>
> Example: `["john@test.com", "jane@test.com", "john@test.com"]` → Unique: 2 items, Duplicates: john@test.com appears 2 times

---

## **Object & Data Structure Manipulation** */
function removeDuplicates(emails) {
    const uniqueEmails = [];
    const emailCount = {};

    emails.forEach(email => {
        if (!emailCount[email]) {
            emailCount[email] = 1;
            uniqueEmails.push(email);
        } else {
            emailCount[email]++;
        }
    });

    return {
        uniqueEmails,
        emailCount
    };
}

/* **6. Merge & Validate User Profiles**

> You receive two data sources for user profiles (arrays of objects):
>
> - Source A: `[{id, name, email}]`
> - Source B: `[{id, phone, address}]`
>
> Merge them by ID and validate:
>
> - No missing critical fields
> - Valid email format
> - Phone numbers are numeric
>   Return merged array + error report
 */
/* **7. Inventory Stock Management**

> Manage warehouse inventory: `[{itemId, itemName, quantity, price}]`
> Write functions to:
>
> - Add/remove stock from an item
> - Calculate total inventory value
> - Find items below minimum threshold (e.g., < 5 units)
> - Group items by category */

/* *8. E-commerce Order Receipt Generator**

> Given an order object: `{orderId, items: [{productName, qty, unitPrice}], customerInfo: {}}`
> Generate a function that:
>
> - Calculates subtotal, tax (8%), total
> - Applies discount codes (e.g., "SAVE10" = 10% off)
> - Returns formatted receipt string with itemized list

---
 */
/* # **Complex Data Processing**

**9. Data Aggregation Challenge**

> You receive event logs: `[{timestamp, userId, action, duration}]`
> Write a function to:
>
> - Group events by userId
> - Calculate total duration per user
> - Find most active user
> - Return summary: `{userId: {totalDuration, eventCount, avgDuration}}`
 */
/* *10. Student Enrollment System**

> Classes are objects: `{courseId, courseName, maxCapacity, enrolledStudents: [{id, name}]}`
> Write functions to:
>
> - Check if a student can enroll (capacity check)
> - Get enrollment percentage per class
> - Find most/least popular courses
> - Generate waiting list when full */

/* **11. Weather Data Analyzer**

> Given array of daily weather: `[{date, temp, humidity, condition}]`
> Calculate:
>
> - Average temperature for the month
> - Days with extreme conditions (temp > 35°C or < 0°C)
> - Most common weather condition
> - Temperature trend (is it getting hotter/colder?)
 */
 const weatherData = [
  {"date": "2026-04-29", "temp": 20, "humidity": 78, "condition": "Rain"},
  {"date": "2026-04-30", "temp": 23, "humidity": 63, "condition": "Light Rain"},
  {"date": "2026-05-01", "temp": 22, "humidity": 69, "condition": "Scattered Thunderstorms"},
  {"date": "2026-05-02", "temp": 22, "humidity": 73, "condition": "Light Rain"},
  {"date": "2026-05-03", "temp": 22, "humidity": 72, "condition": "Rain"},
  {"date": "2026-05-04", "temp": 22, "humidity": 72, "condition": "Heavy Thunderstorm"},
  {"date": "2026-05-05", "temp": 22, "humidity": 72, "condition": "Scattered Thunderstorms"},
  {"date": "2026-05-06", "temp": 22, "humidity": 65, "condition": "Light Rain"},
  {"date": "2026-05-07", "temp": 23, "humidity": 57, "condition": "Partly Sunny"},
  {"date": "2026-05-08", "temp": 22, "humidity": 68, "condition": "Light Rain"},
  {"date": "2026-05-09", "temp": 19, "humidity": 82, "condition": "Scattered Thunderstorms"},
  {"date": "2026-05-10", "temp": 21, "humidity": 75, "condition": "Rain"},
  {"date": "2026-05-11", "temp": 22, "humidity": 70, "condition": "Cloudy"},
  {"date": "2026-05-12", "temp": 23, "humidity": 65, "condition": "Showers"},
  {"date": "2026-05-13", "temp": 22, "humidity": 73, "condition": "Thunderstorms"},
  {"date": "2026-05-14", "temp": 21, "humidity": 77, "condition": "Rain"},
  {"date": "2026-05-15", "temp": 22, "humidity": 74, "condition": "Light Rain"},
  {"date": "2026-05-16", "temp": 24, "humidity": 60, "condition": "Partly Cloudy"},
  {"date": "2026-05-17", "temp": 23, "humidity": 66, "condition": "Showers"},
  {"date": "2026-05-18", "temp": 22, "humidity": 71, "condition": "Scattered Thunderstorms"},
  {"date": "2026-05-19", "temp": 21, "humidity": 75, "condition": "Rain"},
  {"date": "2026-05-20", "temp": 22, "humidity": 70, "condition": "Cloudy"},
  {"date": "2026-05-21", "temp": 23, "humidity": 64, "condition": "Partly Sunny"},
  {"date": "2026-05-22", "temp": 24, "humidity": 58, "condition": "Mostly Sunny"},
  {"date": "2026-05-23", "temp": 22, "humidity": 69, "condition": "Light Rain"},
  {"date": "2026-05-24", "temp": 21, "humidity": 76, "condition": "Scattered Thunderstorms"},
  {"date": "2026-05-25", "temp": 20, "humidity": 80, "condition": "Rain"},
  {"date": "2026-05-26", "temp": 22, "humidity": 72, "condition": "Showers"},
  {"date": "2026-05-27", "temp": 22, "humidity": 70, "condition": "Cloudy"},
  {"date": "2026-05-28", "temp": 23, "humidity": 65, "condition": "Light Rain"},
  {"date": "2026-05-29", "temp": 24, "humidity": 61, "condition": "Partly Cloudy"}
]
function averageWeatherTemp(weatherData) {
    // Calculate average temperature
    const totalTemp = weatherData.reduce((sum, day) => sum + day.temp, 0);
    const average = totalTemp / weatherData.length;

    // Count conditions (most common weather)
    const conditionCounts = weatherData.reduce((counts, day) => {
        counts[day.condition] = (counts[day.condition] || 0) + 1;
        return counts;
    }, {});

    // Find the most common condition
    const mostCommonCondition = Object.keys(conditionCounts).reduce((a, b) => 
        conditionCounts[a] > conditionCounts[b] ? a : b
    );

    // Check if it's getting hotter or colder
    const tempTrend = weatherData[weatherData.length - 1].temp > weatherData[0].temp 
        ? "getting hotter" 
        : "getting colder";

    // Return all results together
    return {
        average: average,
        mostCommonCondition: mostCommonCondition,
        tempTrend: tempTrend
    };
}

// Now call the function and print the results
const result = averageWeatherTemp(weatherData);

console.log("Average Temperature:", result.average);           // 22
console.log("Most Common Condition:", result.mostCommonCondition); // Light Rain
console.log("Temperature Trend:", result.tempTrend);           // getting hotter


/* **12. Transaction Validator & Categorizer**

> Bank transactions: `[{id, amount, type: "debit"/"credit", merchant, date}]`
> Write a function that:
>
> - Flags suspicious transactions (amount > $5000)
> - Categorizes merchants (groceries, gas, entertainment, etc.)
> - Calculates total spending by category
> - Identifies recurring transactions (same merchant, similar amount, regular intervals)
> - Returns organized report with warnings

--- */



/* **💡 Progression Tips:**

- Start with **#1-2** (string validation)
- Move to **#3-5** (array operations)
- Build to **#6-8** (objects & complex data)
- Challenge yourself with **#9-12** (real-world scenarios with multiple operations) */ 