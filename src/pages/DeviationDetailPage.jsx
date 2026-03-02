import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Grid,
  Button,
  Chip,
  Divider,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  TextField,
  Alert,
  Breadcrumbs,
  Link
} from '@mui/material';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';

const ruleDescriptions = {
  'Rule03': 'Flag validation - Validates contract flags for proper categorization',
  'Rule11': 'DPD/POS/OD validation - Validates Days Past Due, Point of Sale, and Overdraft amounts',
  'Rule17': 'EMI Date validation - Validates EMI due dates against expected schedule',
  'Rule25': 'POS Finance validation - Validates Point of Sale amounts against finance amounts',
  'Rule26': 'Default & NPA mapping - Validates Default Date and NPA Date mapping',
  'Rule27': 'NPA customer new business - Validates NPA status for new business customers',
  'Rule30': 'Last EMI alignment - Validates alignment of last EMI dates',
  'Rule31': 'Duplicate contract validation - Identifies and validates duplicate contracts'
};

const getFailedCondition = (ruleId, contract) => {
  const conditionMap = {
    'Rule03': `Flag "${contract.flag}" is invalid or missing for contract ${contract.contractNo}`,
    'Rule11': `DPD: ${contract.dpd}, POS: ${contract.pos}, OD: ${contract.od} values exceed thresholds for contract ${contract.contractNo}`,
    'Rule17': `EMI Date ${contract.emiDate} does not match expected date ${contract.expectedEmiDate}`,
    'Rule25': `POS Amount ${contract.posAmount} does not align with Finance Amount ${contract.financeAmount}`,
    'Rule26': `NPA Date ${contract.npaDate} is ${contract.differenceInDays} days after Default Date ${contract.defaultDate}`,
    'Rule27': `New business customer with NPA status: ${contract.npaStatus}`,
    'Rule30': `Last EMI Date ${contract.lastEmiDate} does not align with expected ${contract.expectedLastEmiDate}`,
    'Rule31': `Duplicate contract found: ${contract.duplicateContractNo}`
  };
  return conditionMap[ruleId] || 'Validation rule failed';
};

const getStatusColor = (status) => {
  const colorMap = {
    'OPEN': 'error',
    'UNDER REVIEW': 'warning',
    'PENDING APPROVAL': 'info',
    'APPROVED': 'success',
    'REJECTED': 'default',
    'CLOSED': 'secondary'
  };
  return colorMap[status] || 'default';
};

const DeviationDetailPage = () => {
  const { ruleId, contractNo } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [contract, setContract] = useState(location.state?.contract || {});
  const [openDialog, setOpenDialog] = useState(false);
  const [dialogType, setDialogType] = useState('');
  const [remarks, setRemarks] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');

  useEffect(() => {
    if (!location.state?.contract) {
      // If no contract data passed, navigate back
      navigate(`/rule/${ruleId}`);
    }
  }, [location.state, ruleId, navigate]);

  const handleBack = () => {
    navigate(`/rule/${ruleId}`);
  };

  const handleValidDeviation = () => {
    setAlertMessage('Marked as Valid Deviation');
    setAlertSeverity('success');
    setShowAlert(true);
    
    // Update status in local state
    const updatedContract = { ...contract, status: 'APPROVED' };
    setContract(updatedContract);
    
    setTimeout(() => {
      navigate(`/rule/${ruleId}`);
    }, 2000);
  };

  const handleFalseDeviation = () => {
    setDialogType('false');
    setOpenDialog(true);
  };

  const handleDialogConfirm = () => {
    if (dialogType === 'false' && !remarks.trim()) {
      setAlertMessage('Remarks are required for marking as False Deviation');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    if (dialogType === 'false') {
      setAlertMessage('Marked as False Deviation with remarks');
      setAlertSeverity('warning');
      setShowAlert(true);
      
      // Update status in local state
      const updatedContract = { ...contract, status: 'REJECTED', remarks };
      setContract(updatedContract);
    }

    setOpenDialog(false);
    setRemarks('');
    
    setTimeout(() => {
      navigate(`/rule/${ruleId}`);
    }, 2000);
  };

  const handleDialogCancel = () => {
    setOpenDialog(false);
    setRemarks('');
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  const renderContractDetails = () => {
    return Object.entries(contract).map(([key, value]) => {
      if (key === 'status' || key === 'correctionMethod' || key === 'remarks') return null;
      
      return (
        <Grid item xs={12} sm={6} md={4} key={key}>
          <Typography variant="body2" color="text.secondary">
            {key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
          </Typography>
          <Typography variant="body1" fontWeight="medium">
            {value || '-'}
          </Typography>
        </Grid>
      );
    });
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      {showAlert && (
        <Alert 
          severity={alertSeverity} 
          sx={{ mb: 2 }}
          onClose={() => setShowAlert(false)}
        >
          {alertMessage}
        </Alert>
      )}

      <Box mb={3}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
          <Link component="button" variant="body1" onClick={handleDashboardClick} underline="hover">
            Dashboard
          </Link>
          <Link component="button" variant="body1" onClick={handleBack} underline="hover">
            {ruleId} - Deviation Listing
          </Link>
          <Typography color="text.primary">Deviation Details</Typography>
        </Breadcrumbs>
      </Box>

      <Box mb={3}>
        <Button
          startIcon={<ArrowBackIcon />}
          onClick={handleBack}
          sx={{ mr: 2 }}
        >
          Back to Listing
        </Button>
        <Chip
          label={contract.status}
          color={getStatusColor(contract.status)}
          size="medium"
        />
      </Box>

      {/* Contract Snapshot */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Contract Snapshot
        </Typography>
        <Box sx={{ p: 2 }}>
          <Grid container spacing={2}>
            {renderContractDetails()}
          </Grid>
        </Box>
      </Paper>

      {/* Rule Information */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Rule Information
        </Typography>
        <Box sx={{ p: 2 }}>
          <Grid container spacing={2}>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Rule ID
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {ruleId}
              </Typography>
            </Grid>
            <Grid item xs={12} md={6}>
              <Typography variant="body2" color="text.secondary">
                Rule Description
              </Typography>
              <Typography variant="body1" fontWeight="medium">
                {ruleDescriptions[ruleId]}
              </Typography>
            </Grid>
            <Grid item xs={12}>
              <Typography variant="body2" color="text.secondary">
                Failed Condition
              </Typography>
              <Typography variant="body1" fontWeight="medium" color="error">
                {getFailedCondition(ruleId, contract)}
              </Typography>
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* Action Buttons */}
      <Paper>
        <Box sx={{ p: 2 }}>
          <Typography variant="h6" gutterBottom>
            Verification Actions
          </Typography>
          <Divider sx={{ mb: 2 }} />
          <Box>
            <Button
              variant="contained"
              color="success"
              onClick={handleValidDeviation}
              sx={{ mr: 2 }}
            >
              Mark as Valid Deviation
            </Button>
            <Button
              variant="outlined"
              color="error"
              onClick={handleFalseDeviation}
            >
              Mark as False Deviation
            </Button>
          </Box>
        </Box>
      </Paper>

      {/* Dialog for False Deviation Remarks */}
      <Dialog open={openDialog} onClose={handleDialogCancel} maxWidth="sm" fullWidth>
        <DialogTitle>Mark as False Deviation</DialogTitle>
        <DialogContent>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Please provide remarks for marking this deviation as false:
          </Typography>
          <TextField
            autoFocus
            margin="dense"
            label="Remarks"
            type="text"
            fullWidth
            multiline
            rows={4}
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            required
          />
        </DialogContent>
        <DialogActions>
          <Button onClick={handleDialogCancel}>Cancel</Button>
          <Button onClick={handleDialogConfirm} variant="contained">
            Confirm
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default DeviationDetailPage;
