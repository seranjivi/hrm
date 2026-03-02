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
  Chip
} from '@mui/material';
import { useNavigate, useParams, useLocation } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import ArrowBackIcon from '@mui/icons-material/ArrowBack';
import SaveIcon from '@mui/icons-material/Save';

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

const CorrectionPage = () => {
  const { ruleId, contractNo } = useParams();
  const navigate = useNavigate();
  const location = useLocation();
  const [contract, setContract] = useState(location.state?.contract || {});
  const [corrections, setCorrections] = useState({});
  const [remarks, setRemarks] = useState('');
  const [showAlert, setShowAlert] = useState(false);
  const [alertMessage, setAlertMessage] = useState('');
  const [alertSeverity, setAlertSeverity] = useState('success');
  const [errors, setErrors] = useState({});

  const editableFields = getEditableFields(ruleId);

  useEffect(() => {
    if (!location.state?.contract) {
      navigate(`/rule/${ruleId}`);
    }
    
    // Initialize corrections with current values
    if (location.state?.contract) {
      const initialCorrections = {};
      editableFields.forEach(field => {
        initialCorrections[field] = location.state.contract[field] || '';
      });
      setCorrections(initialCorrections);
    }
  }, [location.state, ruleId, navigate, editableFields]);

  const handleBack = () => {
    navigate(`/rule/${ruleId}`);
  };

  const handleCorrectionChange = (field, value) => {
    setCorrections(prev => ({
      ...prev,
      [field]: value
    }));
    
    // Clear error for this field
    if (errors[field]) {
      setErrors(prev => ({
        ...prev,
        [field]: ''
      }));
    }
  };

  const validateForm = () => {
    const newErrors = {};
    
    if (!remarks.trim()) {
      newErrors.remarks = 'Remarks are mandatory';
    }
    
    // Check if any corrections were made
    const hasChanges = editableFields.some(field => 
      corrections[field] !== contract[field]
    );
    
    if (!hasChanges) {
      newErrors.general = 'Please make at least one correction';
    }
    
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = () => {
    if (!validateForm()) {
      return;
    }

    // Simulate submission
    setAlertMessage('Correction submitted for approval successfully!');
    setAlertSeverity('success');
    setShowAlert(true);

    // Update contract status to PENDING APPROVAL
    const updatedContract = {
      ...contract,
      ...corrections,
      status: 'PENDING APPROVAL',
      makerRemarks: remarks,
      correctionMethod: 'MAKER_CORRECTION'
    };

    setContract(updatedContract);

    setTimeout(() => {
      navigate(`/rule/${ruleId}`);
    }, 2000);
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  const renderCorrectionTable = () => {
    return editableFields.map(field => {
      const originalValue = contract[field] || '';
      const newValue = corrections[field] || '';
      const isChanged = originalValue !== newValue;
      
      return (
        <TableRow key={field}>
          <TableCell>
            <Typography variant="body2" fontWeight="medium">
              {field.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase())}
            </Typography>
          </TableCell>
          <TableCell>
            <Typography variant="body2" color={isChanged ? 'error.main' : 'text.primary'}>
              {originalValue || '-'}
            </Typography>
          </TableCell>
          <TableCell>
            <TextField
              fullWidth
              size="small"
              value={newValue}
              onChange={(e) => handleCorrectionChange(field, e.target.value)}
              error={!!errors[field]}
              helperText={errors[field]}
              disabled={contract.status !== 'OPEN' && contract.status !== 'UNDER REVIEW'}
            />
          </TableCell>
        </TableRow>
      );
    });
  };

  const renderReadOnlyFields = () => {
    return Object.entries(contract).map(([key, value]) => {
      if (editableFields.includes(key) || key === 'status' || key === 'correctionMethod' || key === 'remarks') {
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
          <Link component="button" variant="body1" onClick={handleBack} underline="hover">
            {ruleId} - Deviation Listing
          </Link>
          <Typography color="text.primary">Correction</Typography>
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

      {/* Contract Details (Read-only) */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Contract Details (Read-only)
        </Typography>
        <Box sx={{ p: 2 }}>
          <Grid container spacing={2}>
            {renderReadOnlyFields()}
          </Grid>
        </Box>
      </Paper>

      {/* Correction Table */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Correction Fields
        </Typography>
        <TableContainer>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell>Field Name</TableCell>
                <TableCell>Existing Value</TableCell>
                <TableCell>New Value</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {renderCorrectionTable()}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>

      {/* Remarks Section */}
      <Paper sx={{ mb: 3 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Remarks (Mandatory)
        </Typography>
        <Box sx={{ p: 2 }}>
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Enter remarks for correction"
            value={remarks}
            onChange={(e) => setRemarks(e.target.value)}
            error={!!errors.remarks}
            helperText={errors.remarks}
            disabled={contract.status !== 'OPEN' && contract.status !== 'UNDER REVIEW'}
          />
        </Box>
      </Paper>

      {/* Error Message */}
      {errors.general && (
        <Alert severity="error" sx={{ mb: 2 }}>
          {errors.general}
        </Alert>
      )}

      {/* Submit Button */}
      <Paper>
        <Box sx={{ p: 2 }}>
          <Button
            variant="contained"
            startIcon={<SaveIcon />}
            onClick={handleSubmit}
            disabled={contract.status !== 'OPEN' && contract.status !== 'UNDER REVIEW'}
            size="large"
          >
            Submit for Approval
          </Button>
          {contract.status !== 'OPEN' && contract.status !== 'UNDER REVIEW' && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              Corrections can only be made for contracts with OPEN or UNDER REVIEW status
            </Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default CorrectionPage;
