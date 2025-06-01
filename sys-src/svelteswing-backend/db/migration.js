import { connection } from './db.js';
import fs from 'fs';

// Function to create the migration table if it does not exist
function createMigrationTable() {
    connection.query(`
        CREATE TABLE IF NOT EXISTS migration (
            id INT AUTO_INCREMENT PRIMARY KEY,
            name VARCHAR(255) NOT NULL,
            executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
        )`,
        (err, results) => {
        if (err) {
            console.error("Error creating migration table:", err);
            return;
        }
        console.log("Migration table created successfully");
    });
}

// Function to insert a migration record into the migration table
function insertMigration(file) {
    connection.query(`INSERT INTO migration (name) VALUES (?)`, [file],
        (err, results) => {
        if (err) {
            console.error("Error inserting migration:", err);
            return;
        }
        console.log(`Migration ${file} inserted successfully`);
    });
}

// Function to run a single migration file and save its name in the migration table
function runMigrationFile(migrationFile) {
    // check if migration already exists
    connection.query(`SELECT * FROM migration WHERE name = ?`, [migrationFile],
        (err, results) => {
            if (err) {
                console.error("Error checking migration existence:", err);
                return;
            }            
            // If the migration already exists, do nothing
            // Else run the migration
            if (results.length > 0) {
            console.log(`Migration ${migrationFile} already executed.`);
        } else {
            const migrationFilePath = `./db/migrations/${migrationFile}`;
            const migrationSQL = fs.readFileSync(migrationFilePath, 'utf8');

            connection.query(migrationSQL, (err, results) => {
                if (err) {
                    console.error(`Error running migration ${migrationFile}:`, err);
                    return;
                }
                console.log(`Migration ${migrationFile} executed successfully`);
                insertMigration(migrationFile);
            });
        }
    });
}

// Function to run all migration files in the migrations directory
function runMigrationFiles() {
    const migrationFiles = fs.readdirSync('./db/migrations').filter(file => file.endsWith('.sql'));

    migrationFiles.forEach(file => {
        console.log(`Running migration file: ${file}`);
        runMigrationFile(file);
    });
}

// Main function to prepare database and run all migrations
export function migrate() {
    createMigrationTable();
    runMigrationFiles();
}