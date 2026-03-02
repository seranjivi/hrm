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
  Tooltip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import {
  Visibility as VisibilityIcon,
  Add as AddIcon
} from '@mui/icons-material';
import loanApplicationMaster from '../data/loanApplicationMaster';
import { getStatusColor } from '../utils/statusUtils';

const LoanListPage = () => {
  const navigate = useNavigate();
  const [loans, setLoans] = useState([]);

  useEffect(() => {
    setLoans(loanApplicationMaster);
  }, []);

  const handleViewDeviations = (loanId) => {
    navigate(`/loan/${loanId}/deviations`);
  };

  const handleNewLoan = () => {
    navigate('/new-loan');
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  const getStatusColor = (status) => {
    const colorMap = {
      'SUBMITTED': 'info',
      'UNDER_REVIEW': 'warning',
      'PENDING_APPROVAL': 'primary',
      'APPROVED': 'success',
      'REJECTED': 'error'
    };
    return colorMap[status] || 'default';
  };

  const getDeviationCountColor = (count) => {
    if (count === 0) return 'success';
    if (count <= 2) return 'warning';
    return 'error';
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Loan Application Management
        </Typography>
        <Box>
          <Button
            variant="outlined"
            onClick={handleDashboardClick}
            sx={{ mr: 2 }}
          >
            Dashboard
          </Button>
          <Button
            variant="contained"
            startIcon={<AddIcon />}
            onClick={handleNewLoan}
          >
            New Loan Application
          </Button>
        </Box>
      </Box>

      <Box sx={{ mb: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
        <Typography variant="body2" color="info.contrastText">
          📋 Loan-centric view: Each loan application undergoes validation. Deviations are generated only when rules fail.
        </Typography>
      </Box>

      <Breadcrumbs separator="›" aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link component="button" variant="body1" onClick={handleDashboardClick} underline="hover">
          Dashboard
        </Link>
        <Typography color="text.primary">Loan Applications</Typography>
      </Breadcrumbs>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Loan Applications
        </Typography>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>Loan ID</TableCell>
                <TableCell>Applicant Name</TableCell>
                <TableCell>Email</TableCell>
                <TableCell>Loan Amount</TableCell>
                <TableCell>Product Type</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Deviation Count</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {loans.map((loan) => (
                <TableRow key={loan.loanId} hover>
                  <TableCell component="th" scope="row">
                    <Typography variant="body2" fontWeight="medium">
                      {loan.loanId}
                    </Typography>
                  </TableCell>
                  <TableCell>{loan.applicantName}</TableCell>
                  <TableCell>{loan.applicantEmail}</TableCell>
                  <TableCell>
                    <Typography variant="body2" fontWeight="medium">
                      ₹{loan.loanAmount.toLocaleString('en-IN')}
                    </Typography>
                  </TableCell>
                  <TableCell>{loan.productType}</TableCell>
                  <TableCell align="center">
                    <Chip
                      label={loan.status.replace('_', ' ')}
                      color={getStatusColor(loan.status)}
                      size="small"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Chip
                      label={loan.deviationCount}
                      color={getDeviationCountColor(loan.deviationCount)}
                      size="small"
                      variant={loan.deviationCount > 0 ? "filled" : "outlined"}
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Tooltip title="View Details">
                      <IconButton
                        size="small"
                        onClick={() => handleViewDeviations(loan.loanId)}
                      >
                        <VisibilityIcon />
                      </IconButton>
                    </Tooltip>
                    {loan.deviationCount > 0 && (
                      <Button
                        variant="contained"
                        size="small"
                        onClick={() => handleViewDeviations(loan.loanId)}
                        sx={{ ml: 1 }}
                      >
                        View Deviations
                      </Button>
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

export default LoanListPage;
