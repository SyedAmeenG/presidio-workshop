const express = require('express');
const router = express.Router();
const { protect } = require('../middleware/auth');

const sampleCourses = [
  {
    id: 'c1',
    title: 'Full-Stack Modern Web Engineering',
    category: 'Development',
    level: 'Intermediate',
    duration: '8 Weeks',
    rating: 4.9,
    studentsCount: 1420,
    instructor: 'Dr. Aris Thorne',
    image: 'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=600&q=80',
    description: 'Master Express, React, Node.js, and MongoDB with production-grade architecture and JWT auth systems.',
    modules: ['RESTful API Design', 'MongoDB Atlas Schema Modeling', 'State Management & JWT', 'Deployment Strategies']
  },
  {
    id: 'c2',
    title: 'Minimalist UX/UI & Interface Design',
    category: 'Design',
    level: 'Beginner to Advanced',
    duration: '6 Weeks',
    rating: 4.8,
    studentsCount: 980,
    instructor: 'Elena Rostova',
    image: 'https://images.unsplash.com/photo-1581291518857-4e27b48ff24e?auto=format&fit=crop&w=600&q=80',
    description: 'Learn the principles of clean typographic layout, monochrome aesthetics, and elegant visual hierarchy without relying on heavy gradients.',
    modules: ['Grid Systems & Spacing', 'Typography Pairs', 'Light Theme Aesthetics', 'Micro-interactions']
  },
  {
    id: 'c3',
    title: 'Cloud Architecture & Microservices',
    category: 'Cloud & DevOps',
    level: 'Advanced',
    duration: '10 Weeks',
    rating: 4.95,
    studentsCount: 2150,
    instructor: 'Marcus Vance',
    image: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?auto=format&fit=crop&w=600&q=80',
    description: 'Deploy scalable microservices using Docker, Kubernetes, and managed cloud database providers.',
    modules: ['Container Orchestration', 'Serverless Functions', 'CI/CD Pipelines', 'Database Sharding']
  },
  {
    id: 'c4',
    title: 'Data Structures & Algorithmic Thinking',
    category: 'Computer Science',
    level: 'Intermediate',
    duration: '12 Weeks',
    rating: 4.9,
    studentsCount: 3400,
    instructor: 'Prof. Jonathan Wei',
    image: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?auto=format&fit=crop&w=600&q=80',
    description: 'Deep dive into fundamental algorithms, graph theory, dynamic programming, and technical interview mastery.',
    modules: ['Arrays & Hash Maps', 'Trees & Graph Traversal', 'Dynamic Programming', 'Complexity Optimization']
  }
];

const sampleWorkshops = [
  {
    id: 'w1',
    title: 'Building Secure JWT Authentication Systems',
    date: 'August 18, 2026',
    time: '4:00 PM EST',
    speaker: 'Sarah Jenkins (Senior Security Architect)',
    availableSeats: 14,
    totalSeats: 50,
    badge: 'Live Interactive',
    description: 'Hands-on live coding workshop building refresh token rotation, HttpOnly cookies, and password hashing primitives.'
  },
  {
    id: 'w2',
    title: 'High-Performance MongoDB Atlas Indexing',
    date: 'August 22, 2026',
    time: '6:30 PM EST',
    speaker: 'Devon Miles (Lead Database Administrator)',
    availableSeats: 8,
    totalSeats: 40,
    badge: 'Hands-On Lab',
    description: 'Optimize query throughput, explain plans, compound indexes, and aggregation pipelines on MongoDB Atlas.'
  },
  {
    id: 'w3',
    title: 'Clean Code Architecture in JavaScript & Node',
    date: 'September 2, 2026',
    time: '5:00 PM EST',
    speaker: 'Alex Rivera (Staff Engineer)',
    availableSeats: 22,
    totalSeats: 60,
    badge: 'Masterclass',
    description: 'Refactoring messy Express codebases into modular, testable, dependency-injected enterprise software.'
  }
];

// @route   GET /api/courses
// @desc    Get all courses (Protected route requirement check)
// @access  Protected
router.get('/courses', protect, (req, res) => {
  res.json({
    success: true,
    courses: sampleCourses
  });
});

// @route   GET /api/workshops
// @desc    Get all workshops (Protected route requirement check)
// @access  Protected
router.get('/workshops', protect, (req, res) => {
  res.json({
    success: true,
    workshops: sampleWorkshops
  });
});

module.exports = router;
