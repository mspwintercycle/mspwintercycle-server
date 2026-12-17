import express from "express";
import fs from "node:fs";
import nodemailer from "nodemailer";
const router = express.Router();

router.post('/', async (req, res) => {
    const { gpx, ...cond } = req.body;
    const date = new Date();
    const transporter = nodemailer.createTransport({
        service: process.env.SMTP_SERVICE,
        auth: {
            user: process.env.SMTP_USER,
            pass: process.env.SMTP_PASS
        }
    });

    const filename = date.toISOString().replace(/[:.]/g, '-');
    const emailtext = JSON.stringify(cond) + "\n" + "gpx: " + "\n" + gpx;

    const mailOptions = {
        from: process.env.SMTP_USER,
        to: 'mspwintercycle@gmail.com',
        subject: filename,
        text: emailtext
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            return console.log('Error sending email: ', error);
        }
        console.log('Email sent: ', info.response);
    });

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