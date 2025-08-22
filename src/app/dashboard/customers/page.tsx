import * as React from 'react';
import type { Metadata } from 'next';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import dayjs from 'dayjs';

import { config } from '@/config';
import { CustomersFilters } from '@/components/dashboard/customer/customers-filters';
import { CustomersTable, Customer } from '@/components/dashboard/customer/customers-table';

export const metadata = { title: `Puja | Dashboard | ${config.site.name}` } satisfies Metadata;

const customers: Customer[] = [
  {
    id: 'PUJ-001',
    name: 'Ganesh Puja',
    amount: 500,
    type: 'Online',
    date: dayjs().subtract(1, 'day').toDate(),
  },
  {
    id: 'PUJ-002',
    name: 'Lakshmi Puja',
    amount: 1000,
    type: 'Offline',
    date: dayjs().subtract(2, 'days').toDate(),
  },
  {
    id: 'PUJ-003',
    name: 'Durga Puja',
    amount: 1500,
    type: 'Online',
    date: dayjs().subtract(3, 'days').toDate(),
  },
  {
    id: 'PUJ-004',
    name: 'Kali Puja',
    amount: 800,
    type: 'Offline',
    date: dayjs().subtract(4, 'days').toDate(),
  },
  {
    id: 'PUJ-005',
    name: 'Saraswati Puja',
    amount: 1200,
    type: 'Online',
    date: dayjs().subtract(5, 'days').toDate(),
  },
];

export default function Page(): React.JSX.Element {
  const page = 0;
  const rowsPerPage = 5;

  const paginatedCustomers = applyPagination(customers, page, rowsPerPage);

  return (
    <Stack spacing={3}>
      {/* Header Row */}
      <Stack direction="row" spacing={2} sx={{ alignItems: 'center', justifyContent: 'space-between' }}>
        <Typography variant="h4">All Donations</Typography>
        {/* <CustomersFilters /> */}
      </Stack>

      {/* Table */}
      <CustomersTable
        count={customers.length}
        page={page}
        rows={paginatedCustomers}
        rowsPerPage={rowsPerPage}
      />
    </Stack>
  );
}

function applyPagination(rows: Customer[], page: number, rowsPerPage: number): Customer[] {
  return rows.slice(page * rowsPerPage, page * rowsPerPage + rowsPerPage);
}