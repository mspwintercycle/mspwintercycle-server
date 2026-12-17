import express from "express";
import fs from "node:fs";
import { Resend } from "resend";
const router = express.Router();

router.post('/', async (req, res) => {
    const { gpx, ...cond } = req.body;
    const date = new Date();
    const filename = date.toISOString().replace(/[:.]/g, '-');
    const resend = new Resend(process.env.RESEND_API_KEY);    

    const { data, error } = await resend.emails.send({
        from: 'reports@mspwintercycle.bike',
        to: 'mspwintercycle@gmail.com',
        subject: date.toLocaleString(),
        html: `<p>${JSON.stringify(cond)}</p>`,
        attachments: [
            {
                content: Buffer.from(gpx),
                filename: "route.gpx",
            },
        ],
    });
    if (error) {
        console.error("Resend email failed:", error);
    } else {
        console.log("Resend email sent:", data?.id);
    }

    const buffer = Buffer.from(JSON.stringify(cond));

    fs.writeFile(`./reports/${filename}.json`, buffer, { flag: "wx" }, err => {
        if (err) {
            console.error(err);
        } else {
            // file written successfully
        }
    });
    fs.writeFile(`./reports/${filename}.gpx`, Buffer.from(gpx), { flag: "wx" }, err => {
        if (err) {
            console.error(err);
        } else {
            // file written successfully
        }
    });
    res.sendStatus(200);
});

export default router;