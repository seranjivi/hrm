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
  Chip,
  Grid,
  Breadcrumbs,
  Link,
  IconButton
} from '@mui/material';
import { useNavigate, useParams } from 'react-router-dom';
import NavigateNextIcon from '@mui/icons-material/NavigateNext';
import VisibilityIcon from '@mui/icons-material/Visibility';
import EditIcon from '@mui/icons-material/Edit';

// Import rule data
import rule03Data from '../data/rule03Data';
import rule11Data from '../data/rule11Data';
import rule17Data from '../data/rule17Data';
import rule25Data from '../data/rule25Data';
import rule26Data from '../data/rule26Data';
import rule27Data from '../data/rule27Data';
import rule30Data from '../data/rule30Data';
import rule31Data from '../data/rule31Data';

const ruleDataMap = {
  'Rule03': rule03Data,
  'Rule11': rule11Data,
  'Rule17': rule17Data,
  'Rule25': rule25Data,
  'Rule26': rule26Data,
  'Rule27': rule27Data,
  'Rule30': rule30Data,
  'Rule31': rule31Data
};

const getRuleColumns = (ruleId) => {
  // Deviation-wise columns showing failure information
  const deviationColumns = [
    { id: 'contractNo', label: 'Contract No' },
    { id: 'ruleId', label: 'Rule ID' },
    { id: 'ruleName', label: 'Rule Name' },
    { id: 'failedField', label: 'Failed Field' },
    { id: 'currentValue', label: 'Current Value' },
    { id: 'expectedCondition', label: 'Expected Condition' },
    { id: 'failureReason', label: 'Failure Reason' },
    { id: 'status', label: 'Status' },
    { id: 'action', label: 'Action' }
  ];
  
  return deviationColumns;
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

const RuleListingPage = () => {
  const { ruleId } = useParams();
  const navigate = useNavigate();
  const [data, setData] = useState([]);
  const [columns, setColumns] = useState([]);

  useEffect(() => {
    const ruleData = ruleDataMap[ruleId] || [];
    setData(ruleData);
    setColumns(getRuleColumns(ruleId));
  }, [ruleId]);

  const handleViewDetails = (contract) => {
    navigate(`/deviation-detail/${ruleId}/${contract.contractNo}`, { state: { contract } });
  };

  const handleEdit = (contract) => {
    navigate(`/correction/${ruleId}/${contract.contractNo}`, { state: { contract } });
  };

  const handleDashboardClick = () => {
    navigate('/dashboard');
  };

  return (
    <Container maxWidth="xl" sx={{ mt: 4, mb: 4 }}>
      <Box mb={3}>
        <Breadcrumbs separator={<NavigateNextIcon fontSize="small" />}>
          <Link component="button" variant="body1" onClick={handleDashboardClick} underline="hover">
            Dashboard
          </Link>
          <Typography color="text.primary">{ruleId} - Deviation Listing</Typography>
        </Breadcrumbs>
      </Box>

      <Paper sx={{ width: '100%', overflow: 'hidden' }}>
        <Typography variant="h6" sx={{ p: 2, borderBottom: 1, borderColor: 'divider' }}>
          {ruleId} - Deviation Records (Rule Failures Only)
        </Typography>
        <Box sx={{ p: 2, bgcolor: 'error.light', color: 'error.contrastText' }}>
          <Typography variant="body2">
            🔍 Showing only failed validations (deviations). Each record represents a rule failure that requires correction.
          </Typography>
        </Box>
        <TableContainer sx={{ maxHeight: 600 }}>
          <Table stickyHeader aria-label="sticky table">
            <TableHead>
              <TableRow>
                {columns.map((column) => (
                  <TableCell
                    key={column.id}
                    align={column.id === 'action' ? 'center' : 'left'}
                  >
                    {column.label}
                  </TableCell>
                ))}
              </TableRow>
            </TableHead>
            <TableBody>
              {data.map((row, index) => (
                <TableRow key={index} hover>
                  {columns.map((column) => {
                    let value = row[column.id];
                    
                    // Handle special columns for deviation display
                    if (column.id === 'ruleId') {
                      value = ruleId;
                    } else if (column.id === 'ruleName') {
                      const ruleNames = {
                        'Rule03': 'Flag validation',
                        'Rule11': 'DPD/POS/OD validation',
                        'Rule17': 'EMI Date validation',
                        'Rule25': 'POS Finance validation',
                        'Rule26': 'Default & NPA mapping',
                        'Rule27': 'NPA customer new business',
                        'Rule30': 'Last EMI alignment',
                        'Rule31': 'Duplicate contract validation'
                      };
                      value = ruleNames[ruleId] || ruleId;
                    } else if (column.id === 'failedField' && row.failureInfo) {
                      value = row.failureInfo.failedField;
                    } else if (column.id === 'currentValue' && row.failureInfo) {
                      value = row.failureInfo.currentValue;
                    } else if (column.id === 'expectedCondition' && row.failureInfo) {
                      value = row.failureInfo.expectedCondition;
                    } else if (column.id === 'failureReason' && row.failureInfo) {
                      value = row.failureInfo.failureReason;
                    }
                    
                    if (column.id === 'status') {
                      return (
                        <TableCell key={column.id}>
                          <Chip
                            label={value}
                            color={getStatusColor(value)}
                            size="small"
                          />
                        </TableCell>
                      );
                    }
                    if (column.id === 'action') {
                      return (
                        <TableCell key={column.id} align="center">
                          <IconButton
                            size="small"
                            onClick={() => handleViewDetails(row)}
                            title="View Details"
                          >
                            <VisibilityIcon />
                          </IconButton>
                          {row.status === 'OPEN' || row.status === 'UNDER REVIEW' ? (
                            <IconButton
                              size="small"
                              onClick={() => handleEdit(row)}
                              title="Edit"
                              sx={{ ml: 1 }}
                            >
                              <EditIcon />
                            </IconButton>
                          ) : null}
                        </TableCell>
                      );
                    }
                    return (
                      <TableCell key={column.id} sx={{ maxWidth: 200 }}>
                        <Typography variant="body2" noWrap title={value}>
                          {value || '-'}
                        </Typography>
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
      </Paper>
    </Container>
  );
};

export default RuleListingPage;
