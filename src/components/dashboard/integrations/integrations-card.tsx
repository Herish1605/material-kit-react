'use client';

import * as React from 'react';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';

import type { Integration } from './integrations-card';

export interface IntegrationCardProps {
  integration: Integration;
}

export function IntegrationCard({ integration }: IntegrationCardProps): React.JSX.Element {
  const [open, setOpen] = React.useState(false);

  // Generate a random date within the last year
  const getRandomDate = () => {
    const start = new Date();
    start.setFullYear(start.getFullYear() - 1); // 1 year ago
    const end = new Date();
    const date = new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
    return date.toLocaleDateString();
  };

  const randomDate = React.useMemo(() => getRandomDate(), []);

  return (
    <>
      <Card sx={{ borderRadius: 2, overflow: 'hidden', boxShadow: 3 }}>
        {/* Image */}
        <CardMedia
          component="img"
          image={integration.logo}
          alt={integration.title}
          sx={{ height: 140, objectFit: 'contain', backgroundColor: '#f9f9f9' }}
        />

        <CardContent sx={{ position: 'relative' }}>
          {/* Event Name */}
          <Typography variant="h6" gutterBottom>
            {integration.title} Event
          </Typography>

          {/* Short description */}
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Join us for an exciting event about {integration.title}. Learn how it’s transforming
            workflows and boosting productivity.
          </Typography>

          {/* Know More button */}
          <Button variant="outlined" size="small" onClick={() => setOpen(true)}>
            Know More
          </Button>

          {/* Random Date at bottom-right */}
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ display: 'block', textAlign: 'right', mt: 2 }}
          >
            {randomDate}
          </Typography>
        </CardContent>
      </Card>

      {/* Modal/Dialog for detailed description */}
      <Dialog open={open} onClose={() => setOpen(false)} maxWidth="sm" fullWidth>
        <DialogTitle>{integration.title} – Detailed Description</DialogTitle>
        <DialogContent dividers>
          <Typography variant="body1" paragraph>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed non risus. Suspendisse
            lectus tortor, dignissim sit amet, adipiscing nec, ultricies sed, dolor. Cras elementum
            ultrices diam. Maecenas ligula massa, varius a, semper congue, euismod non, mi. 
          </Typography>
          <Typography variant="body1" paragraph>
            Proin porttitor, orci nec nonummy molestie, enim est eleifend mi, non fermentum diam
            nisl sit amet erat. Duis semper. Duis arcu massa, scelerisque vitae, consequat in,
            pretium a, enim. Pellentesque congue.
          </Typography>
        </DialogContent>
      </Dialog>
    </>
  );
}