const deviationTable = [
  // Deviations for LOAN001
  {
    deviationId: "DEV001",
    loanId: "LOAN001",
    ruleId: "Rule03",
    ruleName: "Flag validation",
    failedField: "panNumber",
    currentValue: "ABCDE1234F",
    expectedCondition: "PAN must be valid format",
    failureReason: "PAN number format validation failed",
    deviationStatus: "OPEN",
    createdDate: "2024-01-15T10:30:00",
    makerRemarks: "",
    authorizerRemarks: ""
  },
  {
    deviationId: "DEV002",
    loanId: "LOAN001",
    ruleId: "Rule11",
    ruleName: "DPD/POS/OD validation",
    failedField: "loanAmount",
    currentValue: 500000,
    expectedCondition: "Loan amount should not exceed 5x monthly income",
    failureReason: "Loan amount 500000 exceeds 5x income (5x75000=375000)",
    deviationStatus: "OPEN",
    createdDate: "2024-01-15T10:30:00",
    makerRemarks: "",
    authorizerRemarks: ""
  },
  
  // Deviations for LOAN002
  {
    deviationId: "DEV003",
    loanId: "LOAN002",
    ruleId: "Rule17",
    ruleName: "EMI Date validation",
    failedField: "tenure",
    currentValue: 240,
    expectedCondition: "Home loan tenure should not exceed 20 years",
    failureReason: "Tenure 240 months (20 years) exceeds maximum allowed",
    deviationStatus: "UNDER_REVIEW",
    createdDate: "2024-01-16T11:15:00",
    makerRemarks: "Customer requested extended tenure for lower EMI",
    authorizerRemarks: ""
  },
  {
    deviationId: "DEV004",
    loanId: "LOAN002",
    ruleId: "Rule25",
    ruleName: "POS Finance validation",
    failedField: "interestRate",
    currentValue: 9.5,
    expectedCondition: "Home loan rate should be >= 10% for current policy",
    failureReason: "Interest rate 9.5% below minimum policy rate",
    deviationStatus: "UNDER_REVIEW",
    createdDate: "2024-01-16T11:15:00",
    makerRemarks: "Special rate offered for premium customer",
    authorizerRemarks: ""
  },
  {
    deviationId: "DEV005",
    loanId: "LOAN002",
    ruleId: "Rule26",
    ruleName: "Default & NPA mapping",
    failedField: "aadhaarNumber",
    currentValue: "345678901234",
    expectedCondition: "Aadhaar must be verified in system",
    failureReason: "Aadhaar verification pending",
    deviationStatus: "UNDER_REVIEW",
    createdDate: "2024-01-16T11:15:00",
    makerRemarks: "Aadhaar verification in progress",
    authorizerRemarks: ""
  },
  
  // Deviation for LOAN004
  {
    deviationId: "DEV006",
    loanId: "LOAN004",
    ruleId: "Rule30",
    ruleName: "Last EMI alignment",
    failedField: "loanAmount",
    currentValue: 600000,
    expectedCondition: "Personal loan amount should not exceed 10x monthly income",
    failureReason: "Loan amount 600000 exceeds 10x income (10x90000=900000) - Actually within limit, but flagged for review",
    deviationStatus: "PENDING_APPROVAL",
    createdDate: "2024-01-17T09:45:00",
    makerRemarks: "High income customer with good credit history",
    authorizerRemarks: ""
  },
  
  // Deviations for LOAN005
  {
    deviationId: "DEV007",
    loanId: "LOAN005",
    ruleId: "Rule03",
    ruleName: "Flag validation",
    failedField: "panNumber",
    currentValue: "UVWXY7890R",
    expectedCondition: "PAN must be valid format",
    failureReason: "PAN number format validation failed",
    deviationStatus: "REJECTED",
    createdDate: "2024-01-13T14:20:00",
    makerRemarks: "Customer provided incorrect PAN",
    authorizerRemarks: "Reject - PAN format invalid, ask customer to provide correct PAN"
  },
  {
    deviationId: "DEV008",
    loanId: "LOAN005",
    ruleId: "Rule11",
    ruleName: "DPD/POS/OD validation",
    failedField: "loanAmount",
    currentValue: 250000,
    expectedCondition: "Loan amount should not exceed 5x monthly income",
    failureReason: "Loan amount 250000 exceeds 5x income (5x45000=225000)",
    deviationStatus: "REJECTED",
    createdDate: "2024-01-13T14:20:00",
    makerRemarks: "Customer needs higher amount for emergency",
    authorizerRemarks: "Reject - Income insufficient for requested amount"
  },
  {
    deviationId: "DEV009",
    loanId: "LOAN005",
    ruleId: "Rule27",
    ruleName: "NPA customer new business",
    failedField: "applicantPhone",
    currentValue: "9876543214",
    expectedCondition: "Phone number must be verified",
    failureReason: "Phone verification failed",
    deviationStatus: "REJECTED",
    createdDate: "2024-01-13T14:20:00",
    makerRemarks: "Customer phone not reachable",
    authorizerRemarks: "Reject - Phone verification mandatory"
  },
  {
    deviationId: "DEV010",
    loanId: "LOAN005",
    ruleId: "Rule31",
    ruleName: "Duplicate contract validation",
    failedField: "applicantEmail",
    currentValue: "vikram.singh@email.com",
    expectedCondition: "Email must be unique",
    failureReason: "Duplicate email found in system",
    deviationStatus: "REJECTED",
    createdDate: "2024-01-13T14:20:00",
    makerRemarks: "Customer claims this is their only email",
    authorizerRemarks: "Reject - Duplicate application detected"
  }
];

export default deviationTable;
