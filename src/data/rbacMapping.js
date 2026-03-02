const rbacMapping = {
  // Role-based access control mapping
  roles: {
    'KYC Officer': {
      description: 'Can edit deviations related to PAN / Aadhaar',
      editableRules: ['Rule03', 'Rule26'],
      editableFields: ['panNumber', 'aadhaarNumber'],
      permissions: ['VIEW_DEVIATIONS', 'EDIT_KYC_FIELDS', 'SUBMIT_FOR_APPROVAL']
    },
    'Credit Officer': {
      description: 'Can edit deviations related to Income / Loan Amount',
      editableRules: ['Rule11', 'Rule25', 'Rule30'],
      editableFields: ['income', 'loanAmount', 'interestRate', 'tenure'],
      permissions: ['VIEW_DEVIATIONS', 'EDIT_CREDIT_FIELDS', 'SUBMIT_FOR_APPROVAL']
    },
    'Admin': {
      description: 'Can edit all deviations',
      editableRules: ['Rule03', 'Rule11', 'Rule17', 'Rule25', 'Rule26', 'Rule27', 'Rule30', 'Rule31'],
      editableFields: ['panNumber', 'aadhaarNumber', 'income', 'loanAmount', 'interestRate', 'tenure', 'productType', 'applicantPhone', 'applicantEmail'],
      permissions: ['VIEW_DEVIATIONS', 'EDIT_ALL_FIELDS', 'SUBMIT_FOR_APPROVAL', 'APPROVE_REJECT']
    },
    'Authorizer': {
      description: 'Can approve/reject deviations',
      editableRules: [],
      editableFields: [],
      permissions: ['VIEW_DEVIATIONS', 'APPROVE_REJECT', 'ADD_AUTHORIZER_REMARKS']
    }
  },
  
  // Rule to field mapping for validation
  ruleFieldMapping: {
    'Rule03': ['panNumber', 'aadhaarNumber'],
    'Rule11': ['loanAmount', 'income'],
    'Rule17': ['tenure'],
    'Rule25': ['interestRate'],
    'Rule26': ['aadhaarNumber'],
    'Rule27': ['applicantPhone'],
    'Rule30': ['loanAmount', 'tenure'],
    'Rule31': ['applicantEmail']
  },
  
  // Helper function to check if user can edit a field
  canEditField: (userRole, ruleId, fieldName) => {
    const role = rbacMapping.roles[userRole];
    if (!role) return false;
    
    // Admin can edit all fields
    if (userRole === 'Admin') return true;
    
    // Check if role can edit this rule
    if (!role.editableRules.includes(ruleId)) return false;
    
    // Check if role can edit this field
    if (!role.editableFields.includes(fieldName)) return false;
    
    return true;
  },
  
  // Helper function to get editable fields for a role and rule
  getEditableFields: (userRole, ruleId) => {
    const role = rbacMapping.roles[userRole];
    if (!role) return [];
    
    // Admin can edit all fields for this rule
    if (userRole === 'Admin') {
      return rbacMapping.ruleFieldMapping[ruleId] || [];
    }
    
    // Get intersection of role's editable fields and rule's fields
    const ruleFields = rbacMapping.ruleFieldMapping[ruleId] || [];
    return role.editableFields.filter(field => ruleFields.includes(field));
  }
};

export default rbacMapping;
