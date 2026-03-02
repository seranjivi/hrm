import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  TextField,
  Alert,
  Breadcrumbs,
  Link,
  Grid,
  Chip,
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions
} from '@mui/material';
import { useNavigate, useLocation } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import CheckCircleIcon from '@mui/icons-material/CheckCircle';
import CancelIcon from '@mui/icons-material/Cancel';

// Import all rule data to get pending approvals
import rule03Data from '../data/rule03Data';
import rule11Data from '../data/rule11Data';
import rule17Data from '../data/rule17Data';
import rule25Data from '../data/rule25Data';
import rule26Data from '../data/rule26Data';
import rule27Data from '../data/rule27Data';
import rule30Data from '../data/rule30Data';
import rule31Data from '../data/rule31Data';

const getEditableFields = (ruleId) => {
  const fieldMap = {
    'Rule03': ['flag'],
    'Rule11': ['dpd', 'pos', 'od', 'flag'],
    'Rule17': ['emiDate'],
    'Rule25': ['posAmount', 'financeAmount'],
    'Rule26': ['defaultDate', 'npaDate'],
    'Rule27': ['customerType', 'npaStatus'],
    'Rule30': ['lastEmiDate'],
    'Rule31': ['duplicateContractNo']
  };
  return fieldMap[ruleId] || [];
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

const ApprovalPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [pendingApprovals, setPendingApprovals] = useState([]);
  const [selectedContract, setSelectedContract] = useState(null);
  const [authorizerRemarks, setAuthorizerRemarks] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');
  const [confirmDialog, setConfirmDialog] = useState(false);
  const [actionType, setActionType] = useState('');

  useEffect(() => {
    // Collect all pending approvals from all rules
    const allRuleData = [
      { ruleId: 'Rule03', data: rule03Data },
      { ruleId: 'Rule11', data: rule11Data },
      { ruleId: 'Rule17', data: rule17Data },
      { ruleId: 'Rule25', data: rule25Data },
      { ruleId: 'Rule26', data: rule26Data },
      { ruleId: 'Rule27', data: rule27Data },
      { ruleId: 'Rule30', data: rule30Data },
      { ruleId: 'Rule31', data: rule31Data }
    ];

    const pending = allRuleData.flatMap(rule => 
      rule.data
        .filter(contract => contract.status === 'PENDING APPROVAL')
        .map(contract => ({ ...contract, ruleId: rule.ruleId }))
    );

    setPendingApprovals(pending);

    // If contract data passed from location, set it as selected
    if (location.state?.contract) {
      setSelectedContract(location.state.contract);
    }
  }, [location.state]);

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  const handleContractSelect = (contract) => {
    setSelectedContract(contract);
    setAuthorizerRemarks('');
  };

  const handleApprove = () => {
    if (!authorizerRemarks.trim()) {
      setAlertMessage('Authorizer remarks are required for approval');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    setActionType('approve');
    setConfirmDialog(true);
  };

  const handleReject = () => {
    if (!authorizerRemarks.trim()) {
      setAlertMessage('Authorizer remarks are required for rejection');
      setAlertSeverity('error');
      setShowAlert(true);
      return;
    }

    setActionType('reject');
    setConfirmDialog(true);
  };

  const handleConfirmAction = () => {
    if (!selectedContract) return;

    // Update the contract status
    const updatedContract = {
      ...selectedContract,
      status: actionType === 'approve' ? 'APPROVED' : 'REJECTED',
      authorizerRemarks: authorizerRemarks
    };

    // Update the pending approvals list
    setPendingApprovals(prev => 
      prev.map(contract => 
        contract.contractNo === selectedContract.contractNo && contract.ruleId === selectedContract.ruleId
          ? updatedContract
          : contract
      )
    );

    // Show success message
    setAlertMessage(`Correction ${actionType === 'approve' ? 'approved' : 'rejected'} successfully!`);
    setAlertSeverity('success');
    setShowAlert(true);

    // Clear selection
    setSelectedContract(null);
    setAuthorizerRemarks('');
    setConfirmDialog(false);

    // Navigate back after delay
    setTimeout(() => {
      navigate('/approval-queue');
    }, 2000);
  };

  const handleCancelAction = () => {
    setConfirmDialog(false);
    setActionType('');
  };

  const renderComparisonTable = () => {
    if (!selectedContract) return null;

    const editableFields = getEditableFields(selectedContract.ruleId);
    
    return editableFields.map(field => {
      const oldValue = selectedContract[field] || '';
      const newValue = selectedContract[field] || ''; // In real app, this would come from correction data
      
      return (
        <TableRow key={field}>
          <TableCell>
            <Typography variant="body2" fontWeight="medium">
              {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </Typography>
          </TableCell>
          <TableCell>
            <Typography variant="body2" color="text.primary">
              {oldValue || '-'}
            </Typography>
          </TableCell>
          <TableCell>
            <Typography variant="body2" color="primary.main" fontWeight="medium">
              {newValue || '-'}
            </Typography>
          </TableCell>
        </TableRow>
      );
    });
  };

  const renderContractDetails = () => {
    if (!selectedContract) return null;

    return Object.entries(selectedContract).map(([key, value]) => {
      if (key === 'status' || key === 'correctionMethod' || key === 'makerRemarks' || key === 'authorizerRemarks' || key === 'ruleId') {
        return null;
      }
      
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
          <Typography color="text.primary">Approval Queue</Typography>
        </Breadcrumbs>
      </Box>

      <Typography variant="h4" component="h1" gutterBottom>
        Approval Queue
      </Typography>

      <Grid container spacing={3}>
        {/* Pending Approvals List */}
        <Grid item xs={12} md={selectedContract ? 6 : 12}>
          <Paper sx={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
            <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
              Pending Approvals ({pendingApprovals.length})
            </Typography>
            <TableContainer sx={{ flex: 1, overflow: 'auto' }}>
              <Table stickyHeader>
                <TableHead>
                  <TableRow>
                    <TableCell>Contract No</TableCell>
                    <TableCell>Rule</TableCell>
                    <TableCell>Status</TableCell>
                    <TableCell>Action</TableCell>
                  </TableRow>
                </TableHead>
                <TableBody>
                  {pendingApprovals.map((contract, index) => (
                    <TableRow 
                      key={index} 
                      hover
                      selected={selectedContract?.contractNo === contract.contractNo && selectedContract?.ruleId === contract.ruleId}
                      sx={{ cursor: 'pointer' }}
                      onClick={() => handleContractSelect(contract)}
                    >
                      <TableCell>{contract.contractNo}</TableCell>
                      <TableCell>{contract.ruleId}</TableCell>
                      <TableCell>
                        <Chip
                          label={contract.status}
                          color={getStatusColor(contract.status)}
                          size="small"
                        />
                      </TableCell>
                      <TableCell>
                        <Button size="small" variant="outlined">
                          Review
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </Paper>
        </Grid>

        {/* Approval Details */}
        {selectedContract && (
          <Grid item xs={12} md={6}>
            <Paper sx={{ height: '600px', display: 'flex', flexDirection: 'column' }}>
              <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
                Approval Details - {selectedContract.contractNo}
              </Typography>
              <Box sx={{ flex: 1, overflow: 'auto', p: 2 }}>
                {/* Contract Details */}
                <Typography variant="subtitle1" gutterBottom>
                  Contract Information
                </Typography>
                <Grid container spacing={2} sx={{ mb: 3 }}>
                  {renderContractDetails()}
                </Grid>

                {/* Field Comparison */}
                <Typography variant="subtitle1" gutterBottom>
                  Field Comparison
                </Typography>
                <TableContainer sx={{ mb: 3 }}>
                  <Table size="small">
                    <TableHead>
                      <TableRow>
                        <TableCell>Field</TableCell>
                        <TableCell>Old Value</TableCell>
                        <TableCell>Proposed Value</TableCell>
                      </TableRow>
                    </TableHead>
                    <TableBody>
                      {renderComparisonTable()}
                    </TableBody>
                  </Table>
                </TableContainer>

                {/* Maker Remarks */}
                {selectedContract.makerRemarks && (
                  <Box sx={{ mb: 3 }}>
                    <Typography variant="subtitle1" gutterBottom>
                      Maker Remarks
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {selectedContract.makerRemarks}
                    </Typography>
                  </Box>
                )}

                {/* Authorizer Remarks */}
                <Box sx={{ mb: 3 }}>
                  <Typography variant="subtitle1" gutterBottom>
                    Authorizer Remarks (Required)
                  </Typography>
                  <TextField
                    fullWidth
                    multiline
                    rows={3}
                    label="Enter your remarks"
                    value={authorizerRemarks}
                    onChange={(e) => setAuthorizerRemarks(e.target.value)}
                  />
                </Box>

                {/* Action Buttons */}
                <Box sx={{ display: 'flex', gap: 2, mt: 3 }}>
                  <Button
                    variant="contained"
                    color="success"
                    startIcon={<CheckCircleIcon />}
                    onClick={handleApprove}
                    disabled={!authorizerRemarks.trim()}
                  >
                    Approve
                  </Button>
                  <Button
                    variant="outlined"
                    color="error"
                    startIcon={<CancelIcon />}
                    onClick={handleReject}
                    disabled={!authorizerRemarks.trim()}
                  >
                    Reject
                  </Button>
                </Box>
              </Box>
            </Paper>
          </Grid>
        )}
      </Grid>

      {/* Confirmation Dialog */}
      <Dialog open={confirmDialog} onClose={handleCancelAction}>
        <DialogTitle>
          Confirm {actionType === 'approve' ? 'Approval' : 'Rejection'}
        </DialogTitle>
        <DialogContent>
          <Typography>
            Are you sure you want to {actionType === 'approve' ? 'approve' : 'reject'} this correction?
          </Typography>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleCancelAction}>Cancel</Button>
          <Button onClick={handleConfirmAction} variant="contained" color={actionType === 'approve' ? 'success' : 'error'}>
            {actionType === 'approve' ? 'Approve' : 'Reject'}
          </Button>
        </DialogActions>
      </Dialog>
    </Container>
  );
};

export default ApprovalPage;
