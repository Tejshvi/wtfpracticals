
// Secure Bank Ltd. - Banking Utilities

// Variable declaration and scope
var bankName = "Secure Bank Ltd.";
let accountType = "Savings";
const minimumBalance = 1000;

// Demonstration of scope
function showScope()
{
    var a = 10;
    let b = 20;
    const c = 30;

    console.log("Var:", a);
    console.log("Let:", b);
    console.log("Const:", c);
}

// Reusable function for simple interest
function simpleInterest(p, r, t)
{
    return (p * r * t) / 100;
}

// Function to format currency
function formatAmount(amount)
{
    return "₹" + amount.toFixed(2);
}

// 1. Loan Eligibility using if-else
function checkEligibility()
{
    let income = Number(document.getElementById("income").value);
    let age = Number(document.getElementById("age").value);

    let result = "";

    if(income <= 0 || age <= 0)
    {
        result = "Please enter valid details.";
    }
    else if(age >= 21 && age <= 60)
    {
        // Nested if
        if(income >= 25000)
        {
            result = "You are eligible to apply for a loan.";
        }
        else
        {
            result = "Your income is below the required amount.";
        }
    }
    else
    {
        result = "Age must be between 21 and 60.";
    }

    document.getElementById("eligibilityResult").innerHTML = result;
}

// 2. EMI Calculator
function calculateEMI()
{
    let amount = Number(document.getElementById("loanAmount").value);
    let rate = Number(document.getElementById("annualRate").value);
    let years = Number(document.getElementById("loanYears").value);

    if(amount <= 0 || rate < 0 || years <= 0)
    {
        document.getElementById("emiResult").innerHTML =
        "Please enter valid values.";
        return;
    }

    let monthlyRate = rate / (12 * 100);
    let months = years * 12;
    let emi;

    if(monthlyRate == 0)
    {
        emi = amount / months;
    }
    else
    {
        let power = Math.pow(1 + monthlyRate, months);

        emi = amount * monthlyRate * power / (power - 1);
    }

    document.getElementById("emiResult").innerHTML =
    "Monthly EMI: " + formatAmount(emi);
}

// 3. Simple Interest Calculator
function calculateInterest()
{
    let p = Number(document.getElementById("principal").value);
    let r = Number(document.getElementById("interestRate").value);
    let t = Number(document.getElementById("time").value);

    if(p <= 0 || r < 0 || t <= 0)
    {
        document.getElementById("interestResult").innerHTML =
        "Please enter valid values.";
        return;
    }

    let interest = simpleInterest(p, r, t);
    let total = p + interest;

    document.getElementById("interestResult").innerHTML =
    "Simple Interest: " + formatAmount(interest) +
    "\nTotal Amount: " + formatAmount(total);
}

// 4. Account Summary using switch
function accountSummary()
{
    let balance = Number(document.getElementById("balance").value);
    accountType = document.getElementById("accountType").value;

    if(balance < 0)
    {
        document.getElementById("accountResult").innerHTML =
        "Invalid balance.";
        return;
    }

    let message;

    switch(accountType)
    {
        case "savings":
            message = "Savings Account";
            break;

        case "current":
            message = "Current Account";
            break;

        case "salary":
            message = "Salary Account";
            break;

        default:
            message = "Invalid Account Type";
    }

    let status;

    if(balance >= minimumBalance)
    {
        status = "Minimum balance maintained.";
    }
    else
    {
        status = "Minimum balance not maintained.";
    }

    let availableBalance = balance;
    availableBalance += 0;

    document.getElementById("accountResult").innerHTML =
    "Bank: " + bankName +
    "\nAccount Type: " + message +
    "\nBalance: " + formatAmount(availableBalance) +
    "\n" + status;
}

// 5. Interest Table using for, while and do-while
function generateInterestTable()
{
    let p = Number(document.getElementById("tablePrincipal").value);
    let r = Number(document.getElementById("tableRate").value);
    let years = Number(document.getElementById("tableYears").value);

    if(p <= 0 || r < 0 || years < 1 || years > 20 ||
       !Number.isInteger(years))
    {
        document.getElementById("tableResult").innerHTML =
        "Enter valid values. Years must be between 1 and 20.";
        return;
    }

    let output = "<table>";
    output += "<tr><th>Year</th><th>Interest</th><th>Total Amount</th></tr>";

    // For loop
    for(let i = 1; i <= years; i++)
    {
        let interest = simpleInterest(p, r, i);
        let total = p + interest;

        output += "<tr><td>" + i + "</td><td>" +
        formatAmount(interest) + "</td><td>" +
        formatAmount(total) + "</td></tr>";
    }

    output += "</table>";

    // While loop
    let count = 1;

    while(count <= years)
    {
        count++;
    }

    // Do-while loop
    let x = 1;

    do
    {
        x++;
    }
    while(x <= 1);

    document.getElementById("tableResult").innerHTML = output;
}

// 6. Banking Menu using switch
function showBankMenu()
{
    let choice = Number(document.getElementById("bankOption").value);
    let message;

    switch(choice)
    {
        case 1:
            message = bankName;
            break;

        case 2:
            message = "Minimum Balance: " + formatAmount(minimumBalance);
            break;

        case 3:
            message = "Savings, Current and Salary Accounts";
            break;

        case 4:
            message = "Thank you for using Secure Bank Ltd.";
            break;

        default:
            message = "Invalid Option";
    }

    document.getElementById("menuResult").innerHTML = message;
}

// Calling the scope demonstration
showScope();
