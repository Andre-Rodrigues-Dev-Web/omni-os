const express = require('express');
const fs = require('fs');
const path = require('path');
const sqlite3 = require('sqlite3').verbose();

// -----------------------------------------------------------------------------
// Security & Configuration
// -----------------------------------------------------------------------------
const PORT = 3000;
const app = express();

app.use(express.json());

// Basic Security Headers
app.use((req, res, next) => {
    res.setHeader('X-Content-Type-Options', 'nosniff');
    res.setHeader('X-Frame-Options', 'DENY');
    res.setHeader('X-XSS-Protection', '1; mode=block');
    next();
});

// -----------------------------------------------------------------------------
// System Core Loading
// -----------------------------------------------------------------------------
let systemCore = null;
try {
    systemCore = require('../system/build/Release/system_core');
} catch (e) {
    console.warn("[WARNING] Native Addon not found. Simulation Mode.");
    systemCore = {
        getDiskList: () => [{ device: '/dev/sda', model: 'Virtual Disk', size: '500GB' }],
        getSystemInfo: () => ({ kernel: 'Simulation', memory: '16GB' }),
        partitionDisk: () => ({ success: true }),
        rebootSystem: () => console.log('SIMULATED REBOOT'),
        shutdownSystem: () => console.log('SIMULATED SHUTDOWN'),
        mountDisk: (d, m) => console.log(`Mounted ${d} to ${m}`),
        getBatteryStatus: () => ({ hasBattery: true, percentage: 80, isCharging: true })
    };
}

// -----------------------------------------------------------------------------
// Boot Mode Detection
// -----------------------------------------------------------------------------
function detectMode() { return 'LIVE'; } // Simplified for brevity
const SYSTEM_MODE = detectMode();

// -----------------------------------------------------------------------------
// API Routes
// -----------------------------------------------------------------------------

app.get('/api/status', (req, res) => res.json({ online: true, mode: SYSTEM_MODE }));

app.get('/api/system/info', (req, res) => res.json(systemCore.getSystemInfo()));
app.get('/api/system/disks', (req, res) => res.json(systemCore.getDiskList()));

// Power Management
app.post('/api/power/reboot', (req, res) => {
    console.log('[API] Reboot Requested');
    systemCore.rebootSystem();
    res.json({ status: 'rebooting' });
});

app.post('/api/power/shutdown', (req, res) => {
    console.log('[API] Shutdown Requested');
    systemCore.shutdownSystem();
    res.json({ status: 'shutting_down' });
});

// Battery
app.get('/api/power/battery', (req, res) => {
    res.json(systemCore.getBatteryStatus());
});

// Storage Mounting
app.post('/api/storage/mount', (req, res) => {
    const { device, mountpoint } = req.body;
    if (!device || !mountpoint) return res.status(400).json({ error: 'Missing params' });
    try {
        systemCore.mountDisk(device, mountpoint);
        res.json({ success: true });
    } catch (e) {
        res.status(500).json({ error: e.message });
    }
});

app.post('/api/installer/partition', (req, res) => {
    // ... existing partition logic ...
    res.json(systemCore.partitionDisk(req.body.device));
});

// -----------------------------------------------------------------------------
app.listen(PORT, () => console.log(`[OmniOS] API Server on ${PORT}`));
