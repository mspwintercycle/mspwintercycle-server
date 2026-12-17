import express from "express";
import fs from "node:fs";

const router = express.Router();

router.post('/', async (req, res) => {    
    const { gpx, ...cond } = req.body;
    const date = new Date();
    const buffer = Buffer.from(JSON.stringify(cond));
    const filename = date.toISOString().replace(/[:.]/g, '-');
    fs.writeFile(`./reports/${filename}.json`, buffer, {flag: "wx"}, err => {
        if (err) {
            console.error(err);
        } else {
            // file written successfully
        }
    });
    fs.writeFile(`./reports/${filename}.gpx`, Buffer.from(gpx), {flag: "wx"}, err => {
        if (err) {
            console.error(err);
        } else {
            // file written successfully
        }
    });
    res.sendStatus(200);
});

export default router;