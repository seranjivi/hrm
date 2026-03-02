# RBI Loan Validation & Deviation Management System

A comprehensive frontend-only POC demonstrating RBI loan validation workflow with maker-checker approval process.

## 🎯 Overview

This system implements the complete RBI loan validation workflow with 9 validation rules, deviation management, and role-based approval process.

## 🔄 Workflow Implementation

### Step 1: Rule Engine Runs (9 RBI Validation Rules)
- **Rule03** – Flag validation
- **Rule11** – DPD/POS/OD validation  
- **Rule17** – EMI Date validation
- **Rule25** – POS Finance validation
- **Rule26** – Default & NPA mapping
- **Rule27** – NPA customer new business
- **Rule30** – Last EMI alignment
- **Rule31** – Duplicate contract validation

### Step 2: Deviation Report Generated
- Rule-wise deviation reports created
- Comprehensive analysis of validation failures

### Step 3: Deviation Records Stored
- Rule-wise & Publication-wise storage
- Structured data organization

### Step 4: Maker Logs In (Role-Based Access)
- Role-based authentication (Maker/Authorizer/Admin)
- Secure access control

### Step 5: Maker Edits Allowed Fields + Adds Remarks
- Editable fields based on rule requirements
- Mandatory remarks for all corrections

### Step 6: Record Moves to Authorizer (Checker)
- Automatic routing to approval queue
- Status tracking

### Step 7: Authorizer Reviews (Old vs New + Remarks)
- Side-by-side comparison view
- Review maker remarks and add authorizer comments

### Step 8: Final Decision
- **Approve** → Permanent Table Update → Audit Trail Saved
- **Reject** → Back to Maker with Remarks

## 🏗️ Technology Stack

- **Frontend**: React.js (JavaScript only)
- **UI Framework**: Material UI
- **Routing**: React Router
- **State Management**: React Hooks (useState, useEffect)
- **Build Tool**: Vite
- **Data**: Mock JSON (no backend integration)

## 📱 Features

### 🔐 Authentication
- Role-based login system
- Session management
- Secure navigation

### 📊 Dashboard
- KPI cards with real-time metrics
- Workflow visualization
- Rule-wise summary table
- Status tracking

### 📋 Rule Management
- Dynamic rule-wise deviation listing
- Excel-aligned data structure
- Status badge system

### ✏️ Correction System (Maker)
- Field-level editing based on rule requirements
- Mandatory remarks validation
- Submit for approval workflow

### ✅ Approval System (Authorizer)
- Old vs New value comparison
- Review maker and authorizer remarks
- Approve/Reject functionality

### 🎨 UI/UX Features
- Professional enterprise banking layout
- Responsive design
- Cinematic login background
- Toast notifications
- Modal dialogs
- Confirmation prompts

## 🚀 Getting Started

### Prerequisites
- Node.js (v16 or higher)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

4. Open browser at `http://localhost:5174`

### Usage

1. **Login**: Select role (Maker/Authorizer/Admin) and enter credentials
2. **Dashboard**: View workflow status, KPIs, and rule summaries
3. **Rule Navigation**: Click on any rule to view deviations
4. **Correction (Maker)**: Edit fields and submit for approval
5. **Approval (Authorizer)**: Review corrections and approve/reject

## 📁 Project Structure

```
src/
├── components/
│   ├── Layout.jsx          # Main navigation layout
│   └── WorkflowStatus.jsx  # Workflow visualization component
├── pages/
│   ├── LoginPage.jsx       # Authentication page
│   ├── DashboardPage.jsx   # Main dashboard
│   ├── RuleListingPage.jsx # Rule-wise deviation listing
│   ├── DeviationDetailPage.jsx # Deviation details
│   ├── CorrectionPage.jsx  # Maker correction view
│   └── ApprovalPage.jsx    # Authorizer approval view
├── data/
│   ├── rule03Data.js       # Mock data for Rule03
│   ├── rule11Data.js       # Mock data for Rule11
│   └── ... (other rule data files)
├── utils/
│   └── statusUtils.js      # Status badge utilities
└── App.jsx                 # Main application component
```

## 🎯 Demonstration Flow

1. **Login as Maker** to demonstrate correction workflow
2. **View Dashboard** with workflow visualization
3. **Navigate to Rules** to see deviation listings
4. **Edit Deviations** with field-level corrections
5. **Login as Authorizer** to demonstrate approval process
6. **Review and Approve/Reject** corrections

## 🔧 Customization

### Adding New Rules
1. Create mock data file in `src/data/`
2. Add rule configuration to `rulesSummary.js`
3. Update column mappings in `RuleListingPage.jsx`

### Modifying Workflow
1. Update `WorkflowStatus.jsx` component
2. Adjust step configurations
3. Update navigation flow in `App.jsx`

## 📊 Status System

- **OPEN** – Red (New deviations)
- **UNDER REVIEW** – Orange (Maker working on it)
- **PENDING APPROVAL** – Blue (Awaiting authorizer)
- **APPROVED** – Green (Completed)
- **REJECTED** – Grey (Rejected, back to maker)
- **CLOSED** – Dark Grey (Finalized)

## 🎨 Design Principles

- **Enterprise-grade**: Professional banking interface
- **Responsive**: Works on all device sizes
- **Accessible**: WCAG compliant components
- **User-friendly**: Intuitive navigation and workflows

## 📝 Notes

- This is a frontend-only POC with mock data
- No backend integration required
- All state changes are simulated locally
- Designed for client presentation and demonstration purposes

## 🤝 Contributing

This POC demonstrates the complete RBI loan validation workflow suitable for client presentations and further development.
