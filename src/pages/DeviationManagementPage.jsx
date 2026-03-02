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
import { useNavigate } from 'react-router-dom';
import {
  Visibility as VisibilityIcon,
  Edit as EditIcon,
  FilterList as FilterIcon,
  Assignment as AssignmentIcon
} from '@mui/icons-material';
import loanApplicationMaster from '../data/loanApplicationMaster';
import deviationTable from '../data/deviationTable';
import rbacMapping from '../data/rbacMapping';

const DeviationManagementPage = () => {
  const navigate = useNavigate();
  const [deviations, setDeviations] = useState([]);
  const [contractors, setContractors] = useState([]);
  const [userRole, setUserRole] = useState('');

  useEffect(() => {
    // Get user role
    const role = localStorage.getItem('userRole');
    setUserRole(role);

    // Get all deviations
    setDeviations(deviationTable);

    // Get unique contractors from loan applications
    const uniqueContractors = [...new Set(loanApplicationMaster.map(loan => loan.applicantName))];
    setContractors(uniqueContractors);
  }, []);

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

  const handleDashboardClick = () => {
    navigate('/dashboard');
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

  const getDeviationStats = () => {
    return {
      total: deviations.length,
      open: deviations.filter(d => d.deviationStatus === 'OPEN').length,
      underReview: deviations.filter(d => d.deviationStatus === 'UNDER_REVIEW').length,
      pendingApproval: deviations.filter(d => d.deviationStatus === 'PENDING_APPROVAL').length,
      approved: deviations.filter(d => d.deviationStatus === 'APPROVED').length,
      rejected: deviations.filter(d => d.deviationStatus === 'REJECTED').length
    };
  };

  const stats = getDeviationStats();

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box display="flex" justifyContent="space-between" alignItems="center" mb={3}>
        <Typography variant="h4" component="h1">
          Deviation Management
        </Typography>
        <Button variant="outlined" onClick={handleDashboardClick}>
          Dashboard
        </Button>
      </Box>

      <Breadcrumbs separator="›" aria-label="breadcrumb" sx={{ mb: 3 }}>
        <Link component="button" variant="body1" onClick={handleDashboardClick} underline="hover">
          Dashboard
        </Link>
        <Typography color="text.primary">Deviation Management</Typography>
      </Breadcrumbs>

      {/* Stats Cards */}
      <Grid container spacing={3} mb={4}>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Total Deviations
              </Typography>
              <Typography variant="h4">
                {stats.total}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Open
              </Typography>
              <Typography variant="h4" color="error.main">
                {stats.open}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Under Review
              </Typography>
              <Typography variant="h4" color="warning.main">
                {stats.underReview}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Pending Approval
              </Typography>
              <Typography variant="h4" color="info.main">
                {stats.pendingApproval}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
        <Grid item xs={12} sm={6} md={2}>
          <Card>
            <CardContent>
              <Typography color="textSecondary" gutterBottom>
                Approved
              </Typography>
              <Typography variant="h4" color="success.main">
                {stats.approved}
              </Typography>
            </CardContent>
          </Card>
        </Grid>
      </Grid>

      {/* Contractor Summary */}
      <Paper sx={{ mb: 4 }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          Contractor Summary
        </Typography>
        <Box sx={{ p: 2 }}>
          <Grid container spacing={2}>
            {contractors.map((contractor, index) => (
              <Grid item xs={12} sm={6} md={4} key={index}>
                <Card variant="outlined">
                  <CardContent>
                    <Typography variant="h6" gutterBottom>
                      {contractor}
                    </Typography>
                    <Typography variant="body2" color="text.secondary">
                      {deviations.filter(d => {
                        const loan = loanApplicationMaster.find(l => l.loanId === d.loanId);
                        return loan && loan.applicantName === contractor;
                      }).length} deviations
                    </Typography>
                  </CardContent>
                </Card>
              </Grid>
            ))}
          </Grid>
        </Box>
      </Paper>

      {/* Deviations Table */}
      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', p: 2, borderBottom: 1, borderColor: 'divider' }}>
          <Typography variant="h6">
            Contract Deviation List
          </Typography>
          <Button
            variant="outlined"
            startIcon={<FilterIcon />}
            size="small"
          >
            Filter
          </Button>
        </Box>
        
        {userRole && (
          <Box sx={{ p: 2, bgcolor: 'info.light', color: 'info.contrastText' }}>
            <Typography variant="body2">
              🔐 Your Access Level: {userRole} - {rbacMapping.roles[userRole]?.description}
            </Typography>
          </Box>
        )}

        <TableContainer sx={{ maxHeight: 440 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                <TableCell>Deviation ID</TableCell>
                <TableCell>Loan ID</TableCell>
                <TableCell>Contractor</TableCell>
                <TableCell>Rule ID</TableCell>
                <TableCell>Failed Field</TableCell>
                <TableCell>Current Value</TableCell>
                <TableCell>Failure Reason</TableCell>
                <TableCell align="center">Status</TableCell>
                <TableCell align="center">Actions</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {deviations.map((deviation) => {
                const loan = loanApplicationMaster.find(l => l.loanId === deviation.loanId);
                return (
                  <TableRow key={deviation.deviationId} hover>
                    <TableCell component="th" scope="row">
                      <Typography variant="body2" fontWeight="medium">
                        {deviation.deviationId}
                      </Typography>
                    </TableCell>
                    <TableCell>{deviation.loanId}</TableCell>
                    <TableCell>{loan?.applicantName || 'Unknown'}</TableCell>
                    <TableCell>{deviation.ruleId}</TableCell>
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
                );
              })}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default DeviationManagementPage;
