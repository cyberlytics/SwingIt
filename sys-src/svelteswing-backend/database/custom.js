import mysql from 'mysql2';
import { connection } from '../db/db.js';

export function testSel(){

    connection.query("SELECT 1", (err, results) => {
        if (err) {
            console.error("Error selecting 1:", err);
            return;
        }
        console.log("selecting 1 erfolgreichs:", results);
    });
}