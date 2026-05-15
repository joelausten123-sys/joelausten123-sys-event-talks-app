const express = require('express');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Placeholder talk data
const talks = [
    {
        id: 'talk1',
        title: 'The Future of AI in Everyday Life',
        speakers: ['Dr. Alice Smith'],
        category: ['AI', 'Innovation'],
        duration: 60, // minutes
        description: 'An insightful look into how AI is shaping our daily routines and what to expect next.'
    },
    {
        id: 'talk2',
        title: 'Cloud Native Architectures: Best Practices',
        speakers: ['Bob Johnson', 'Carol White'],
        category: ['Cloud', 'DevOps'],
        duration: 60,
        description: 'Deep dive into designing and implementing scalable cloud-native applications.'
    },
    {
        id: 'talk3',
        title: 'Modern JavaScript: Beyond the Basics',
        speakers: ['David Green'],
        category: ['Web Development', 'Frontend'],
        duration: 60,
        description: 'Explore advanced JavaScript concepts and features in ES2023 and beyond.'
    },
    {
        id: 'talk4',
        title: 'Effective CI/CD Pipelines with GitHub Actions',
        speakers: ['Eve Black'],
        category: ['DevOps', 'Automation'],
        duration: 60,
        description: 'Learn how to build robust and efficient CI/CD pipelines using GitHub Actions.'
    },
    {
        id: 'talk5',
        title: 'Machine Learning with TensorFlow.js',
        speakers: ['Frank Brown'],
        category: ['AI', 'Web Development'],
        duration: 60,
        description: 'Bringing machine learning directly to the browser with TensorFlow.js.'
    },
    {
        id: 'talk6',
        title: 'Securing Your Cloud Deployments',
        speakers: ['Grace Lee'],
        category: ['Cloud', 'Security'],
        duration: 60,
        description: 'Essential strategies and tools for securing your applications and data in the cloud.'
    }
];

// Serve static files from the 'public' directory
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get talk data
app.get('/api/talks', (req, res) => {
    res.json(talks);
});

// Start the server
app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});
