const deviationMaster = {
  'Rule03': {
    ruleId: 'Rule03',
    ruleName: 'Flag validation',
    description: 'Validates contract flags for proper categorization',
    failureConditions: [
      {
        fieldName: 'flag',
        expectedCondition: 'Flag must be one of: R Contracts, S Contracts, P Contracts',
        failureReason: 'Invalid or missing flag value',
        correctionRequired: 'Update flag to valid category'
      }
    ]
  },
  'Rule11': {
    ruleId: 'Rule11',
    ruleName: 'DPD/POS/OD validation',
    description: 'Validates Days Past Due, Point of Sale, and Overdraft amounts',
    failureConditions: [
      {
        fieldName: 'dpd',
        expectedCondition: 'DPD should be 0 for active contracts',
        failureReason: 'DPD > 0 indicates payment delay',
        correctionRequired: 'Verify payment status and update DPD'
      },
      {
        fieldName: 'pos',
        expectedCondition: 'POS should be 0 when DPD > 0',
        failureReason: 'POS > 0 while DPD > 0 violates business rule',
        correctionRequired: 'Set POS to 0 or resolve DPD first'
      },
      {
        fieldName: 'od',
        expectedCondition: 'OD should be within acceptable limits',
        failureReason: 'OD amount exceeds threshold',
        correctionRequired: 'Review overdraft limit and update OD'
      }
    ]
  },
  'Rule17': {
    ruleId: 'Rule17',
    ruleName: 'EMI Date validation',
    description: 'Validates EMI due dates against expected schedule',
    failureConditions: [
      {
        fieldName: 'emiDate',
        expectedCondition: 'EMI date should match expected schedule',
        failureReason: 'EMI date does not align with expected date',
        correctionRequired: 'Update EMI date to match schedule'
      }
    ]
  },
  'Rule25': {
    ruleId: 'Rule25',
    ruleName: 'POS Finance validation',
    description: 'Validates Point of Sale amounts against finance amounts',
    failureConditions: [
      {
        fieldName: 'posAmount',
        expectedCondition: 'POS amount should not exceed finance amount',
        failureReason: 'POS amount greater than finance amount',
        correctionRequired: 'Verify POS amount or adjust finance amount'
      }
    ]
  },
  'Rule26': {
    ruleId: 'Rule26',
    ruleName: 'Default & NPA mapping',
    description: 'Validates Default Date and NPA Date mapping',
    failureConditions: [
      {
        fieldName: 'npaDate',
        expectedCondition: 'NPA date should be within 90 days of default date',
        failureReason: 'NPA date too far from default date',
        correctionRequired: 'Update NPA classification date'
      }
    ]
  },
  'Rule27': {
    ruleId: 'Rule27',
    ruleName: 'NPA customer new business',
    description: 'Validates NPA status for new business customers',
    failureConditions: [
      {
        fieldName: 'npaStatus',
        expectedCondition: 'New business customers should not have NPA status',
        failureReason: 'NPA status found for new business customer',
        correctionRequired: 'Review customer classification and NPA status'
      }
    ]
  },
  'Rule30': {
    ruleId: 'Rule30',
    ruleName: 'Last EMI alignment',
    description: 'Validates alignment of last EMI dates',
    failureConditions: [
      {
        fieldName: 'lastEmiDate',
        expectedCondition: 'Last EMI date should align with expected schedule',
        failureReason: 'Last EMI date misaligned with expected date',
        correctionRequired: 'Update last EMI date to match schedule'
      }
    ]
  },
  'Rule31': {
    ruleId: 'Rule31',
    ruleName: 'Duplicate contract validation',
    description: 'Identifies and validates duplicate contracts',
    failureConditions: [
      {
        fieldName: 'duplicateContractNo',
        expectedCondition: 'No duplicate contracts should exist',
        failureReason: 'Duplicate contract detected',
        correctionRequired: 'Investigate and resolve duplicate contract'
      }
    ]
  }
};

export default deviationMaster;
