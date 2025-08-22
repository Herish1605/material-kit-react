'use client';

import * as React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import { RequestsList } from '@/app/dashboard/campaigns/campaigns-list';

export default function RequestsPage(): React.JSX.Element {
  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">Clients Requests</Typography>
      </div>
      <RequestsList />
    </Stack>
  );
}