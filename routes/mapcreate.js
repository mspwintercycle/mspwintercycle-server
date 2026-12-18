// routes/mapcreate.js
import express from "express";
const router = express.Router();
import crypto from 'node:crypto';
import Client from "facilmap-client";
import timers from "node:timers";

let createdMaps = new Map();

timers.setInterval(async function deleteMaps() {
    for (const [mapid, timestamp] of createdMaps) {
        if (timestamp <= Date.now() - 10000) {
            const client = new Client("https://facilmap.org/");
            try {
                await client.setPadId(mapid);   
            } catch (error) {
                createdMaps.delete(mapid);
                console.error("setPadId failure:", error.message);
                // exit early
                return;
            }            
            await client.deletePad();
            console.log(mapid, "deleted");
            createdMaps.delete(mapid);
        }
    }
}, 5000);

// Define a route
router.get('/', (req, res) => {    
    const userData = {
        readMapId: crypto.randomBytes(16).toString('hex'),
        writeMapId: crypto.randomBytes(16).toString('hex'),
        adminMapId: crypto.randomBytes(16).toString('hex')
    };

    console.log("Create user data:", userData);    
    
    createdMaps.set(userData.adminMapId, Date.now());

    // Converts the object to JSON and sends it
    res.json(userData);
});

router.post('/heartbeat', async (req, res) => {
    console.log("heartbeat", req.body);
    const { timestamp, adminId } = req.body;
    createdMaps.set(adminId, timestamp);
    res.sendStatus(200);
});

export default router;