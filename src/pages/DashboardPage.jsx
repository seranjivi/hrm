import React, { useState, useEffect } from 'react';
import {
  Container,
  Grid,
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
  Card,
  CardContent,
  Chip
} from '@mui/material';
import { useNavigate } from 'react-router-dom';
import loanApplicationMaster from '../data/loanApplicationMaster';
import deviationTable from '../data/deviationTable';

const DashboardPage = () => {
  const navigate = useNavigate();
  const [kpiData, setKpiData] = useState({
    totalLoans: 0,
    loansWithDeviations: 0,
    totalDeviations: 0,
    pendingApproval: 0,
    approved: 0,
    rejected: 0
  });

  useEffect(() => {
    // Calculate loan-centric KPIs
    const totalLoans = loanApplicationMaster.length;
    const loansWithDeviations = loanApplicationMaster.filter(loan => loan.deviationCount > 0).length;
    const totalDeviations = deviationTable.length;
    const pendingApproval = deviationTable.filter(d => d.deviationStatus === 'PENDING_APPROVAL').length;
    const approved = deviationTable.filter(d => d.deviationStatus === 'APPROVED').length;
    const rejected = deviationTable.filter(d => d.deviationStatus === 'REJECTED').length;

    setKpiData({
      totalLoans,
      loansWithDeviations,
      totalDeviations,
      pendingApproval,
      approved,
      rejected
    });
  }, []);

  // Create rule-wise summary from deviation data
  const getRuleSummary = () => {
    const ruleStats = {};
    deviationTable.forEach(deviation => {
      if (!ruleStats[deviation.ruleId]) {
        ruleStats[deviation.ruleId] = {
          ruleId: deviation.ruleId,
          ruleName: deviation.ruleName,
          totalRecords: deviationTable.filter(d => d.ruleId === deviation.ruleId).length,
          failedCount: deviationTable.filter(d => d.ruleId === deviation.ruleId).length
        };
      }
    });
    return Object.values(ruleStats);
  };

  const ruleSummaryData = getRuleSummary();

  const handleLoansClick = () => {
    navigate('/loans');
  };

  const handleApprovalQueueClick = () => {
    navigate('/approval-queue');
  };

  const handleLogout = () => {
    localStorage.removeItem('userRole');
    localStorage.removeItem('username');
    navigate('/');
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          HLF Loan Deviation Management System
        </Typography>
        <Button variant="outlined" onClick={handleLogout}>
          Logout
        </Button>
      </Box>
      <Box sx={{ mb: 3, p: 2, bgcolor: 'info.light', borderRadius: 1 }}>
        <Typography variant="body2" color="info.contrastText">
          🏦 Loan-centric system: Start from loan applications, validate rules, generate deviations only when rules fail.
        </Typography>
      </Box>

      {/* Quick Actions */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={4}>
          <Button
            variant="contained"
            size="large"
            fullWidth
            onClick={handleLoansClick}
            sx={{ py: 2 }}
          >
            📋 View All Loans
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Button
            variant="outlined"
            size="large"
            fullWidth
            onClick={handleApprovalQueueClick}
            sx={{ py: 2 }}
          >
            ⏳ Approval Queue
          </Button>
        </Grid>
        <Grid item xs={12} sm={6} md={4}>
          <Button
            variant="text"
            size="large"
            fullWidth
            onClick={() => navigate('/new-loan')}
            sx={{ py: 2 }}
          >
            ➕ New Loan Application
          </Button>
        </Grid>
      </Grid>

      {/* Loan-centric KPI Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Loans
              </Typography>
              <Typography variant="h4">
                {kpiData.totalLoans}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Loans with Deviations
              </Typography>
              <Typography variant="h4" color="error.main">
                {kpiData.loansWithDeviations}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Deviations
              </Typography>
              <Typography variant="h4" color="warning.main">
                {kpiData.totalDeviations}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Pending Approval
              </Typography>
              <Typography variant="h4" color="primary.main">
                {kpiData.pendingApproval}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="success.main" gutterBottom>
                Approved
              </Typography>
              <Typography variant="h4" color="success.main">
                {kpiData.approved}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card>
            <CardContent>
              <Typography color="text.secondary" gutterBottom>
                Rejected
              </Typography>
              <Typography variant="h4" color="text.secondary">
                {kpiData.rejected}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={3}>
          <Card sx={{ cursor: 'pointer' }} onClick={handleApprovalQueueClick}>
            <CardContent>
              <Typography color="primary" gutterBottom>
                Approval Queue
              </Typography>
              <Typography variant="h4" color="primary">
                {kpiData.pendingApproval}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Rule-wise Deviation Summary */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Rule-wise Deviation Summary (Failed Validations Only)
        </Typography>
        <Box sx={{ p: 2, bgcolor: 'warning.light', color: 'warning.contrastText' }}>
          <Typography variant="body2">
            ⚠️ Only rules with failures are shown. Each count represents a deviation that needs correction.
          </Typography>
        </Box>
        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>Rule ID</TableCell>
                <TableCell>Rule Name</TableCell>
                <TableCell align="right">Total Deviations</TableCell>
                <TableCell align="right">Failed Count</TableCell>
                <TableCell align="center">Action</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {ruleSummaryData.map((row) => (
                <TableRow key={row.ruleId} hover>
                  <TableCell component="th" scope="row">
                    {row.ruleId}
                  </TableCell>
                  <TableCell>{row.ruleName}</TableCell>
                  <TableCell align="right">{row.totalRecords}</TableCell>
                  <TableCell align="right">
                    <Chip 
                      label={row.failedCount} 
                      color="error" 
                      size="small" 
                      variant="outlined"
                    />
                  </TableCell>
                  <TableCell align="center">
                    <Button
                      variant="contained"
                      size="small"
                      onClick={() => navigate(`/rule/${row.ruleId}`)}
                    >
                      View Deviations
                    </Button>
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

export default DashboardPage;
