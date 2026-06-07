<!DOCTYPE html>
const employees = [
    { name: "Alice Johnson", hourlyRate: 25, hoursWorked: 45 },  // Overtime
    { name: "Bob Smith", hourlyRate: 20, hoursWorked: 40 },      // Regular full-time
    { name: "Charlie Davis", hourlyRate: 30, hoursWorked: 35 },  // Part-time
    { name: "Diana Prince", hourlyRate: 40, hoursWorked: 50 }    // Heavy overtime
];
function calculateBasePay(rate, hours) {
    // If they worked more than 40 hours, cap the base pay hours at 40
    const regularHours = Math.min(hours, 40);
    return regularHours * rate;
}
function calculateOvertimePay(rate, hours) {
    if (hours > 40) {
        const overtimeHours = hours - 40;
        return overtimeHours * (rate * 1.5);
    }
    return 0; // No overtime pay if worked 40 hours or less
}
function calculateTaxes(grossPay) {
    return grossPay * 0.15;
}
function processPayroll(employee) {
    const basePay = calculateBasePay(employee.hourlyRate, employee.hoursWorked);
    const overtimePay = calculateOvertimePay(employee.hourlyRate, employee.hoursWorked);
    const grossPay = basePay + overtimePay;
    const taxes = calculateTaxes(grossPay);
    const netPay = grossPay - taxes;
    return {
        name: employee.name,
        basePay: basePay,
        overtimePay: overtimePay,
        grossPay: grossPay,
        netPay: netPay
    };
}
console.log("=== FINAL PAYROLL REPORT ===");

employees.forEach(employee => {
    const payrollSummary = processPayroll(employee);
    
    // Log the raw object as requested
    console.log(payrollSummary);
});
