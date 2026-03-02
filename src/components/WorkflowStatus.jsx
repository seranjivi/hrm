import React from 'react';
import {
  Box,
  Paper,
  Typography,
  Stepper,
  Step,
  StepLabel,
  StepContent,
  Chip,
  Button
} from '@mui/material';
import {
  PlayArrow as PlayArrowIcon,
  Assessment as AssessmentIcon,
  Storage as StorageIcon,
  Login as LoginIcon,
  Edit as EditIcon,
  Send as SendIcon,
  Visibility as VisibilityIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon
} from '@mui/icons-material';

const WorkflowStatus = ({ currentStep = 3 }) => {
  const workflowSteps = [
    {
      label: 'Step 1: Rule Engine Runs',
      description: '9 RBI Validation Rules executed',
      icon: <PlayArrowIcon />,
      status: 'completed'
    },
    {
      label: 'Step 2: Deviation Report Generated',
      description: 'Rule-wise deviation reports created',
      icon: <AssessmentIcon />,
      status: 'completed'
    },
    {
      label: 'Step 3: Deviation Records Stored',
      description: 'Rule-wise & Publication-wise storage',
      icon: <StorageIcon />,
      status: 'completed'
    },
    {
      label: 'Step 4: Maker Logs In',
      description: 'Role-based access control',
      icon: <LoginIcon />,
      status: currentStep >= 3 ? 'completed' : 'active'
    },
    {
      label: 'Step 5: Maker Edits Fields',
      description: 'Edit allowed fields + add remarks',
      icon: <EditIcon />,
      status: currentStep >= 4 ? 'completed' : currentStep === 4 ? 'active' : 'pending'
    },
    {
      label: 'Step 6: Record to Authorizer',
      description: 'Submit for checker review',
      icon: <SendIcon />,
      status: currentStep >= 5 ? 'completed' : currentStep === 5 ? 'active' : 'pending'
    },
    {
      label: 'Step 7: Authorizer Reviews',
      description: 'Old vs New comparison + remarks',
      icon: <VisibilityIcon />,
      status: currentStep >= 6 ? 'completed' : currentStep === 6 ? 'active' : 'pending'
    },
    {
      label: 'Step 8: Final Decision',
      description: 'Approve → Permanent Update | Reject → Back to Maker',
      icon: currentStep >= 7 ? <CheckCircleIcon /> : <CancelIcon />,
      status: currentStep >= 7 ? 'completed' : currentStep === 7 ? 'active' : 'pending'
    }
  ];

  const getStepColor = (status) => {
    switch (status) {
      case 'completed': return 'success';
      case 'active': return 'primary';
      case 'pending': return 'default';
      default: return 'default';
    }
  };

  return (
    <Paper sx={{ mb: 4 }}>
      <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
        HLF Validation Workflow
      </Typography>
      <Box sx={{ p: 2 }}>
        <Stepper activeStep={currentStep} orientation="vertical">
          {workflowSteps.map((step, index) => (
            <Step key={index} completed={step.status === 'completed'}>
              <StepLabel
                StepIconComponent={() => (
                  <Box sx={{ display: 'flex', alignItems: 'center' }}>
                    {step.icon}
                    <Chip 
                      label={step.status === 'completed' ? 'Completed' : step.status === 'active' ? 'Active' : 'Pending'}
                      size="small"
                      color={getStepColor(step.status)}
                      sx={{ ml: 1 }}
                    />
                  </Box>
                )}
              >
                <Typography variant="subtitle1" fontWeight="medium">
                  {step.label}
                </Typography>
              </StepLabel>
              <StepContent>
                <Typography variant="body2" color="text.secondary">
                  {step.description}
                </Typography>
              </StepContent>
            </Step>
          ))}
        </Stepper>
      </Box>
    </Paper>
  );
};

export default WorkflowStatus;
