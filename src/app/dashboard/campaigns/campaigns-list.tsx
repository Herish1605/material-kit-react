'use client';

import * as React from 'react';
import { Plus as PlusIcon } from '@phosphor-icons/react/dist/ssr/Plus';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardHeader from '@mui/material/CardHeader';
import Divider from '@mui/material/Divider';
import Paper from '@mui/material/Paper';
import Table from '@mui/material/Table';
import TableBody from '@mui/material/TableBody';
import TableCell from '@mui/material/TableCell';
import TableHead from '@mui/material/TableHead';
import TableRow from '@mui/material/TableRow';
import TablePagination from '@mui/material/TablePagination';

// Sample mock data
const requests = [
  { id: 'REQ001', name: 'John Doe', mobile: '9876543210', request: 'Medical Aid', amount: 5000 },
  { id: 'REQ002', name: 'Jane Smith', mobile: '9123456789', request: 'Education Support', amount: 10000 },
  { id: 'REQ003', name: 'Amit Patel', mobile: '9988776655', request: 'Food Donation', amount: 3000 },
  { id: 'REQ004', name: 'Priya Sharma', mobile: '9090909090', request: 'Disaster Relief', amount: 15000 },
  { id: 'REQ005', name: 'Rahul Verma', mobile: '9812345678', request: 'Shelter Support', amount: 7000 },
  { id: 'REQ006', name: 'Sneha Iyer', mobile: '9876501234', request: 'Medical Aid', amount: 2000 },
  { id: 'REQ007', name: 'Arjun Nair', mobile: '9012345678', request: 'Education Support', amount: 8500 },
  { id: 'REQ008', name: 'Simran Kaur', mobile: '9123098765', request: 'Food Donation', amount: 4000 },
  { id: 'REQ009', name: 'Karan Mehta', mobile: '9801234567', request: 'Disaster Relief', amount: 12000 },
  { id: 'REQ010', name: 'Meera Joshi', mobile: '9098765432', request: 'Shelter Support', amount: 6500 },
];

export function RequestsList(): React.JSX.Element {
  // Pagination state
  const [page, setPage] = React.useState(0);
  const [rowsPerPage, setRowsPerPage] = React.useState(5);

  const handleChangePage = (event: unknown, newPage: number) => {
    setPage(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    setRowsPerPage(parseInt(event.target.value, 10));
    setPage(0);
  };

  // Slice data for pagination
  const paginatedRequests = requests.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);

  return (
    <Card>
      <CardHeader
        action={
          <Button color="primary" startIcon={<PlusIcon />} variant="contained">
            New Request
          </Button>
        }
        title="Requests"
      />
      <Divider />
      <Box component={Paper} sx={{ overflowX: 'auto' }}>
        <Table sx={{ minWidth: 900 }}>
          <TableHead>
            <TableRow>
              <TableCell>Sr. No</TableCell>
              <TableCell>Name</TableCell>
              <TableCell>ID</TableCell>
              <TableCell>Mobile</TableCell>
              <TableCell>Request</TableCell>
              <TableCell>Amount (₹)</TableCell>
              <TableCell>Action</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedRequests.map((req, index) => (
              <TableRow hover key={req.id}>
                <TableCell>{page * rowsPerPage + index + 1}</TableCell>
                <TableCell>{req.name}</TableCell>
                <TableCell>{req.id}</TableCell>
                <TableCell>{req.mobile}</TableCell>
                <TableCell>{req.request}</TableCell>
                <TableCell>{req.amount.toLocaleString()}</TableCell>
                <TableCell>
                  <Button size="small" variant="outlined" color="primary" sx={{ mr: 1 }}>
                    View
                  </Button>
                  <Button size="small" variant="outlined" color="secondary" sx={{ mr: 1 }}>
                    Edit
                  </Button>
                  <Button size="small" variant="outlined" color="error">
                    Delete
                  </Button>
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </Box>
      <TablePagination
        component="div"
        count={requests.length}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={rowsPerPage}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[5, 10, 25]}
      />
    </Card>
  );
}