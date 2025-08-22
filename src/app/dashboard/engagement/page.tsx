'use client';

import * as React from 'react';
import Stack from '@mui/material/Stack';
import Typography from '@mui/material/Typography';
import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardActions from '@mui/material/CardActions';
import Button from '@mui/material/Button';
import Dialog from '@mui/material/Dialog';
import DialogTitle from '@mui/material/DialogTitle';
import DialogContent from '@mui/material/DialogContent';
import DialogActions from '@mui/material/DialogActions';

// Mock blog posts
const blogPosts = [
  {
    id: 1,
    title: 'Understanding React Hooks',
    author: 'Herish Patel',
    date: 'August 22, 2025',
    excerpt: 'Learn how React Hooks can simplify your component logic and state management...',
    content: `React Hooks are functions that let you "hook into" React state and lifecycle features from function components. They allow you to reuse stateful logic without changing your component hierarchy. Some commonly used hooks are useState, useEffect, and useContext.`
  },
  {
    id: 2,
    title: 'Getting Started with Material-UI',
    author: 'Herish Patel',
    date: 'August 20, 2025',
    excerpt: 'Material-UI provides a robust set of React components for faster and easier web development...',
    content: `Material-UI (MUI) is a popular React UI framework with ready-to-use components. It helps in building consistent, responsive, and accessible UIs quickly. You can customize themes, colors, and components as per your needs.`
  },
  {
    id: 3,
    title: 'Introduction to Next.js 14',
    author: 'Herish Patel',
    date: 'August 18, 2025',
    excerpt: 'Next.js 14 introduces new features that enhance performance, routing, and SEO...',
    content: `Next.js 14 is a React framework that enables server-side rendering, static site generation, and API routes. It optimizes performance and SEO and introduces new features like improved routing, streaming, and image optimization.`
  },
];

export default function BlogPage(): React.JSX.Element {
  const [openPost, setOpenPost] = React.useState<number | null>(null);

  const handleOpen = (id: number) => {
    setOpenPost(id);
  };

  const handleClose = () => {
    setOpenPost(null);
  };

  const currentPost = blogPosts.find(post => post.id === openPost);

  return (
    <Stack spacing={3}>
      <div>
        <Typography variant="h4">Blog</Typography>
        <Typography variant="subtitle1" color="text.secondary">
          Latest articles and insights
        </Typography>
      </div>

      <Stack spacing={2}>
        {blogPosts.map((post) => (
          <Card key={post.id} variant="outlined">
            <CardContent>
              <Typography variant="h6">{post.title}</Typography>
              <Typography variant="body2" color="text.secondary">
                By {post.author} | {post.date}
              </Typography>
              <Typography variant="body1" sx={{ mt: 1 }}>
                {post.excerpt}
              </Typography>
            </CardContent>
            <CardActions>
              <Button size="small" onClick={() => handleOpen(post.id)}>Read More</Button>
            </CardActions>
          </Card>
        ))}
      </Stack>

      {/* Dialog for full blog post */}
      {currentPost && (
        <Dialog open={true} onClose={handleClose} maxWidth="sm" fullWidth>
          <DialogTitle>{currentPost.title}</DialogTitle>
          <DialogContent dividers>
            <Typography variant="body2" color="text.secondary" gutterBottom>
              By {currentPost.author} | {currentPost.date}
            </Typography>
            <Typography variant="body1">
              {currentPost.content}
            </Typography>
          </DialogContent>
          <DialogActions>
            <Button onClick={handleClose}>Close</Button>
          </DialogActions>
        </Dialog>
      )}
    </Stack>
  );
}