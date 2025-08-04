import express from 'express';
import cors from 'cors';
import path from 'path';
import { createServer } from 'http';
import { v4 as uuidv4 } from 'uuid';
import { BuildService } from './services/BuildService';
import { FileManager } from './services/FileManager';
import { SocketService } from './services/SocketService';
import { logger, createRequestLogger } from './utils/logger';
import dotenv from 'dotenv';

// Load environment variables
dotenv.config();

const app = express();
const server = createServer(app);
const PORT = process.env.PORT || 3001;

// Initialize services
const buildService = new BuildService();
const fileManager = new FileManager();
const socketService = new SocketService(server);

app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json({ limit: '10mb' }));

// Request logging middleware
app.use((req, res, next) => {
  const requestId = uuidv4();
  const reqLogger = createRequestLogger(requestId);
  
  reqLogger.info('Incoming request', {
    method: req.method,
    url: req.url,
    userAgent: req.get('User-Agent'),
    ip: req.ip
  });
  
  // Add logger to request for use in routes
  (req as any).logger = reqLogger;
  next();
});

// Serve static files from builds directory
app.use('/api/sandbox/:id/static', (req, res, next) => {
    const { id } = req.params;
    const buildsDir = path.join(process.cwd(), 'builds', id);
    express.static(buildsDir)(req, res, next);
});



// Create a new sandbox
app.post('/api/sandbox', async (req, res) => {
    const reqLogger = (req as any).logger;
    
    try {
        const sandboxId = uuidv4();
        reqLogger.info('Creating new sandbox', { sandboxId });
        
        await fileManager.createSandbox(sandboxId);
        
        reqLogger.info('Sandbox created successfully', { sandboxId });
        res.json({ sandboxId });
    } catch (error) {
        reqLogger.error('Error creating sandbox', { 
            error: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        res.status(500).json({ error: 'Failed to create sandbox' });
    }
});

// Get sandbox files
app.get('/api/sandbox/:id/files', async (req, res) => {
    const reqLogger = (req as any).logger;
    const { id } = req.params;
    
    try {
        reqLogger.info('Getting sandbox files', { sandboxId: id });
        
        const files = await fileManager.getSandboxFiles(id);
        
        reqLogger.info('Retrieved sandbox files', { 
            sandboxId: id, 
            filesCount: files.length 
        });
        res.json({ files });
    } catch (error) {
        reqLogger.error('Error getting files', { 
            sandboxId: id,
            error: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        res.status(500).json({ error: 'Failed to get files' });
    }
});

// Update sandbox files
app.put('/api/sandbox/:id/files', async (req, res) => {
    const reqLogger = (req as any).logger;
    const { id } = req.params;
    const { files } = req.body;
    
    try {
        reqLogger.info('Updating sandbox files', { 
            sandboxId: id, 
            filesCount: files?.length || 0 
        });
        
        await fileManager.updateSandboxFiles(id, files);
        
        reqLogger.info('Sandbox files updated successfully', { sandboxId: id });
        res.json({ success: true });
    } catch (error) {
        reqLogger.error('Error updating files', { 
            sandboxId: id,
            error: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        res.status(500).json({ error: 'Failed to update files' });
    }
});

// Build and serve sandbox
app.post('/api/sandbox/:id/build', async (req, res) => {
    const reqLogger = (req as any).logger;
    const { id } = req.params;
    
    try {
        reqLogger.info('Starting sandbox build', { sandboxId: id });
        
        const buildResult = await buildService.buildSandbox(id);
        
        if (buildResult.success) {
            reqLogger.info('Sandbox build completed successfully', { sandboxId: id });
        } else {
            reqLogger.warn('Sandbox build failed', { 
                sandboxId: id, 
                error: buildResult.error 
            });
        }
        
        res.json(buildResult);
    } catch (error) {
        reqLogger.error('Error building sandbox', { 
            sandboxId: id,
            error: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        res.status(500).json({ error: 'Failed to build sandbox' });
    }
});

// Serve built sandbox
app.get('/api/sandbox/:id/preview', async (req, res) => {
    const reqLogger = (req as any).logger;
    const { id } = req.params;
    
    try {
        reqLogger.info('Serving sandbox preview', { sandboxId: id });
        
        const html = await buildService.getBuiltSandbox(id);
        
        reqLogger.info('Sandbox preview served successfully', { sandboxId: id });
        res.setHeader('Content-Type', 'text/html');
        res.send(html);
    } catch (error) {
        reqLogger.error('Error serving sandbox', { 
            sandboxId: id,
            error: error instanceof Error ? error.message : 'Unknown error',
            stack: error instanceof Error ? error.stack : undefined
        });
        res.status(500).json({ error: 'Failed to serve sandbox' });
    }
});

// Serve individual static files (bundle.js, etc.)
app.get('/api/sandbox/:id/:filename', async (req, res) => {
    const reqLogger = (req as any).logger;
    const { id, filename } = req.params;
    
    try {
        reqLogger.debug('Serving static file', { 
            sandboxId: id, 
            filename 
        });
        
        const filePath = path.join(process.cwd(), 'builds', id, filename);

        // Set appropriate content type
        if (filename.endsWith('.js')) {
            res.setHeader('Content-Type', 'application/javascript');
        } else if (filename.endsWith('.css')) {
            res.setHeader('Content-Type', 'text/css');
        }

        res.sendFile(filePath);
    } catch (error) {
        reqLogger.error('Error serving static file', { 
            sandboxId: id,
            filename,
            error: error instanceof Error ? error.message : 'Unknown error'
        });
        res.status(404).json({ error: 'File not found' });
    }
});

// Health check endpoint
app.get('/health', (req, res) => {
    res.json({ 
        status: 'healthy', 
        timestamp: new Date().toISOString(),
        version: '1.0.0'
    });
});

// Start server
server.listen(PORT, () => {
    logger.info('Backend server started', { 
        port: PORT,
        environment: process.env.NODE_ENV || 'development',
        hasGeminiKey: !!process.env.GEMINI_API_KEY
    });
    console.log(`Backend server running on port ${PORT}`);
});