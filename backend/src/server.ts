import express from 'express';
import cors from 'cors';
import path from 'path';
import { v4 as uuidv4 } from 'uuid';
import { BuildService } from './services/BuildService';
import { FileManager } from './services/FileManager';

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '10mb' }));

// Serve static files from builds directory
app.use('/api/sandbox/:id/static', (req, res, next) => {
    const { id } = req.params;
    const buildsDir = path.join(process.cwd(), 'builds', id);
    express.static(buildsDir)(req, res, next);
});

const buildService = new BuildService();
const fileManager = new FileManager();

// Create a new sandbox
app.post('/api/sandbox', async (req, res) => {
    try {
        const sandboxId = uuidv4();
        await fileManager.createSandbox(sandboxId);
        res.json({ sandboxId });
    } catch (error) {
        console.error('Error creating sandbox:', error);
        res.status(500).json({ error: 'Failed to create sandbox' });
    }
});

// Get sandbox files
app.get('/api/sandbox/:id/files', async (req, res) => {
    try {
        const { id } = req.params;
        const files = await fileManager.getSandboxFiles(id);
        res.json({ files });
    } catch (error) {
        console.error('Error getting files:', error);
        res.status(500).json({ error: 'Failed to get files' });
    }
});

// Update sandbox files
app.put('/api/sandbox/:id/files', async (req, res) => {
    try {
        const { id } = req.params;
        const { files } = req.body;
        await fileManager.updateSandboxFiles(id, files);
        res.json({ success: true });
    } catch (error) {
        console.error('Error updating files:', error);
        res.status(500).json({ error: 'Failed to update files' });
    }
});

// Build and serve sandbox
app.post('/api/sandbox/:id/build', async (req, res) => {
    try {
        const { id } = req.params;
        const buildResult = await buildService.buildSandbox(id);
        res.json(buildResult);
    } catch (error) {
        console.error('Error building sandbox:', error);
        res.status(500).json({ error: 'Failed to build sandbox' });
    }
});

// Serve built sandbox
app.get('/api/sandbox/:id/preview', async (req, res) => {
    try {
        const { id } = req.params;
        const html = await buildService.getBuiltSandbox(id);
        res.setHeader('Content-Type', 'text/html');
        res.send(html);
    } catch (error) {
        console.error('Error serving sandbox:', error);
        res.status(500).json({ error: 'Failed to serve sandbox' });
    }
});

// Serve individual static files (bundle.js, etc.)
app.get('/api/sandbox/:id/:filename', async (req, res) => {
    try {
        const { id, filename } = req.params;
        const filePath = path.join(process.cwd(), 'builds', id, filename);

        // Set appropriate content type
        if (filename.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        } else if (filename.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }

        res.sendFile(filePath);
    } catch (error) {
        console.error('Error serving static file:', error);
        res.status(404).json({ error: 'File not found' });
    }
});

app.listen(PORT, () => {
    console.log(`Backend server running on port ${PORT}`);
});