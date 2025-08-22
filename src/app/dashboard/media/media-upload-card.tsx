'use client';

import * as React from 'react';
import Box from '@mui/material/Box';
import Button from '@mui/material/Button';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardHeader from '@mui/material/CardHeader';
import CardActions from '@mui/material/CardActions';
import Divider from '@mui/material/Divider';
import Grid from '@mui/material/Grid';
import { styled } from '@mui/material/styles';

const ImageBox = styled(Box)<{ selected?: boolean }>(({ theme, selected }) => ({
  border: selected ? `2px solid ${theme.palette.primary.main}` : '1px solid #ddd',
  borderRadius: theme.shape.borderRadius,
  overflow: 'hidden',
  cursor: 'pointer',
  position: 'relative',
  width: '100%',
  height: 150,
  background: 'var(--mui-palette-background-level1)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  '& img': {
    width: '100%',
    height: '100%',
    objectFit: 'cover',
    display: 'block',
  },
  '&:hover': {
    opacity: 0.9,
  },
}));

// Generate a single random image URL
function generateRandomImage(width = 400, height = 300) {
  const seed = Math.random().toString(36).slice(2, 10);
  return `https://picsum.photos/seed/${seed}/${width}/${height}`;
}

// Initial set of images
function generateRandomImages(count = 9) {
  return Array.from({ length: count }, () => generateRandomImage());
}

export function MediaUploadCard(): React.JSX.Element {
  const [images, setImages] = React.useState<string[]>(() => generateRandomImages());
  const [selectedImages, setSelectedImages] = React.useState<string[]>([]);
  const [selectMode, setSelectMode] = React.useState(false);

  const toggleSelect = (src: string) => {
    if (!selectMode) return; // prevent selection unless mode is enabled
    setSelectedImages((prev) =>
      prev.includes(src) ? prev.filter((s) => s !== src) : [...prev, src]
    );
  };

  // Add one new random image
  const addImage = () => {
    setImages((prev) => [...prev, generateRandomImage()]);
  };

  return (
    <Card>
      <CardHeader
        title="Media Gallery"
        subheader="3-column grid (add new images)"
        action={
          <Button onClick={addImage} variant="outlined" size="small">
            Add Image
          </Button>
        }
      />
      <Divider />
      <CardContent>
        <Grid container spacing={2}>
          {images.map((src, idx) => {
            const isSelected = selectedImages.includes(src);
            return (
              <Grid item xs={4} key={src}>
                {/* xs={4} = 3 columns */}
                <ImageBox selected={isSelected} onClick={() => toggleSelect(src)}>
                  <img src={src} alt={`Random image ${idx + 1}`} loading="lazy" />
                  {selectMode && isSelected && (
                    <Box
                      sx={{
                        position: 'absolute',
                        top: 8,
                        right: 8,
                        bgcolor: 'primary.main',
                        color: 'white',
                        px: 1,
                        py: 0.5,
                        borderRadius: '4px',
                        fontSize: '0.7rem',
                      }}
                    >
                      ✓
                    </Box>
                  )}
                </ImageBox>
              </Grid>
            );
          })}
        </Grid>
      </CardContent>
      <Divider />
      <CardActions sx={{ justifyContent: 'flex-end' }}>
        <Button
          onClick={() => setSelectMode((prev) => !prev)}
          variant={selectMode ? 'contained' : 'outlined'}
          color={selectMode ? 'primary' : 'inherit'}
        >
          {selectMode ? 'Selection Enabled' : 'Select Images'}
        </Button>
      </CardActions>
    </Card>
  );
}