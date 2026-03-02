import React, { useState, useEffect } from 'react';
import {
  Container,
  Paper,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Button,
  Chip,
  Box,
  Breadcrumbs,
  Link,
  IconButton,
  Tooltip,
  Grid,
  Card,
  CardContent
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import {
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  ArrowBack as ArrowBackIcon
} from '@mui/icons-material';
import loanApplicationMaster from '../data/loanApplicationMaster';
import deviationTable from '../data/deviationTable';
import rbacMapping from '../data/rbacMapping';

const LoanDeviationPage = () => {
  const navigate = useNavigate();
  const { loanId } = useParams();
  const [loan, setLoan] = useState(null);
  const [deviations, setDeviations] = useState([]);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    // Get user role from localStorage
    const role = localStorage.getItem('userRole');
    setUserRole(role);

    // Find loan details
    const loanData = loanApplicationMaster.find(l => l.loanId === loanId);
    setLoan(loanData);

    // Get deviations for this loan
    const loanDeviations = deviationTable.filter(d => d.loanId === loanId);
    setDeviations(loanDeviations);
  }, [loanId]);

  const handleViewDetails = (deviation) => {
    navigate(`/deviation/${deviation.deviationId}/details`);
  };

  const handleEdit = (deviation) => {
    // Check RBAC permissions
    if (!rbacMapping.canEditField(userRole, deviation.ruleId, deviation.failedField)) {
      alert('You do not have permission to edit this deviation.');
      return;
    }
    navigate(`/deviation/${deviation.deviationId}/edit`);
  };

  const handleBack = () => {
    navigate('/loans');
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'OPEN': 'error',
      'UNDER_REVIEW': 'warning',
      'PENDING_APPROVAL': 'info',
      'APPROVED': 'success',
      'REJECTED': 'default',
      'CLOSED': 'secondary'
    };
    return colorMap[status] || 'default';
  };

  const canEditDeviation = (deviation) => {
    return rbacMapping.canEditField(userRole, deviation.ruleId, deviation.failedField);
  };

  if (!loan) {
    return (
      <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h6">Loan not found</Typography>
      </Container>
    );
  }

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Box display="flex" alignItems="center">
          <IconButton onClick={handleBack} sx={{ mr: 2 }}>
            <ArrowBackIcon />
          </IconButton>
          <Typography variant="h4" component="h1">
            Loan Deviations - {loanId}
          </Typography>
        </Box>
        <Button variant="outlined" onClick={handleBack}>
          Back to Loans
        </Button>
      </Box>

      <Breadcrumbs separator="›" aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link component="button" variant="body1" onClick={() => navigate('/dashboard')} underline="hover">
          Dashboard
        </Link>
        <Link component="button" variant="body1" onClick={handleBack} underline="hover">
          Loan Applications
        </Link>
        <Typography color="text.primary">Deviations - {loanId}</Typography>
      </Breadcrumbs>

      {/* Loan Details Card */}
      <Paper sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Loan Application Details
        </Typography>
        <Box sx={{ p: 2 }}>
          <Grid container spacing={3}>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Applicant Name</Typography>
              <Typography variant="body1" fontWeight="medium">{loan.applicantName}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Email</Typography>
              <Typography variant="body1">{loan.applicantEmail}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Loan Amount</Typography>
              <Typography variant="body1" fontWeight="medium">₹{loan.loanAmount.toLocaleString('en-IN')}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Product Type</Typography>
              <Typography variant="body1">{loan.productType}</Typography>
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Status</Typography>
              <Chip
                label={loan.status.replace('_', ' ')}
                color={getStatusColor(loan.status)}
                size="small"
              />
            </Grid>
            <Grid item xs={12} sm={6} md={3}>
              <Typography variant="body2" color="text.secondary">Total Deviations</Typography>
              <Chip
                label={deviations.length}
                color={deviations.length > 0 ? 'error' : 'success'}
                size="small"
                variant={deviations.length > 0 ? "filled" : "outlined"}
              />
            </Grid>
          </Grid>
        </Box>
      </Paper>

      {/* RBAC Info */}
      {userRole && (
        <Paper sx={{ mb: 4 }}>
          <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
            Your Access Level - {userRole}
          </Typography>
          <Box sx={{ p: 2, bgcolor: 'info.light', color: 'info.contrastText' }}>
            <Typography variant="body2">
              {rbacMapping.roles[userRole]?.description}
            </Typography>
          </Box>
        </Paper>
      )}

      {/* Deviations Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Deviations for Loan {loanId}
        </Typography>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>Deviation ID</TableCell>
                <TableCell>Rule ID</TableCell>
                <TableCell>Rule Name</TableCell>
                <TableCell>Failed Field</TableCell>
                <TableCell>Current Value</TableCell>
                <TableCell>Failure Reason</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deviations.map((deviation) => (
                <TableRow key={deviation.deviationId} hover>
                  <TableCell component="th" scope="row">
                    <Typography variant="body2" fontWeight="medium">
                      {deviation.deviationId}
                    </Typography>
                  </TableCell>
                  <TableCell>{deviation.ruleId}</TableCell>
                  <TableCell>{deviation.ruleName}</TableCell>
                  <TableCell>
                    <Typography variant="body2" sx={{ fontWeight: 'medium', color: 'error.main' }}>
                      {deviation.failedField}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" noWrap title={deviation.currentValue}>
                      {deviation.currentValue}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Typography variant="body2" noWrap title={deviation.failureReason} sx={{ maxWidth: 200 }}>
                      {deviation.failureReason}
                    </Typography>
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={deviation.deviationStatus.replace('_', ' ')}
                      color={getStatusColor(deviation.deviationStatus)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        onClick={() => handleViewDetails(deviation)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    {(deviation.deviationStatus === 'OPEN' || deviation.deviationStatus === 'UNDER_REVIEW') && (
                      <Tooltip title={canEditDeviation(deviation) ? "Edit Deviation" : "No Permission to Edit"}>
                        <span>
                          <IconButton
                            size="small"
                            onClick={() => handleEdit(deviation)}
                            disabled={!canEditDeviation(deviation)}
                            sx={{ ml: 1 }}
                          >
                            <EditIcon />
                          </IconButton>
                        </span>
                      </Tooltip>
                    )}
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default LoanDeviationPage;
