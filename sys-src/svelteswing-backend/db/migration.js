import { connection } from './db.js';
import fs from 'fs/promises'; 
import path from 'path'; 
import { fileURLToPath } from 'url'; 

const __filename = fileURLToPath(import.meta.url); 
const __dirname = path.dirname(__filename); 

// Helper function to promisify connection.query
function queryAsync(sql, values) {
    return new Promise((resolve, reject) => {
        connection.query(sql, values, (err, results) => {
            if (err) {
                return reject(err);
            }
            resolve(results);
        });
    });
}

// Function to create the migration table if it does not exist
async function createMigrationTable() {
    try {
        await queryAsync(`
            CREATE TABLE IF NOT EXISTS migration (
                id INT AUTO_INCREMENT PRIMARY KEY,
                name VARCHAR(255) NOT NULL,
                executed_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
            )
        `);
        console.log("Migration table created successfully");
    } catch (err) {
        console.error("Error creating migration table:", err);
        throw err; // Re-throw to propagate the error
    }
}

// Function to insert a migration record into the migration table
async function insertMigration(file) {
    try {
        await queryAsync(`INSERT INTO migration (name) VALUES (?)`, [file]);
        console.log(`Migration ${file} inserted successfully`);
    } catch (err) {
        console.error("Error inserting migration:", err);
        throw err;
    }
}

// Function to run a single migration file and save its name in the migration table
async function runMigrationFile(migrationFile) {
    try {
        // Check if migration already exists
        const results = await queryAsync(`SELECT * FROM migration WHERE name = ?`, [migrationFile]);

        if (results.length > 0) {
            console.log(`Migration ${migrationFile} already executed.`);
        } else {
            const migrationFilePath = path.join(__dirname, 'migrations', migrationFile);
            const migrationSQL = await fs.readFile(migrationFilePath, 'utf8');

            await queryAsync(migrationSQL);
            console.log(`Migration ${migrationFile} executed successfully`);
            await insertMigration(migrationFile);
        }
    } catch (err) {
        console.error(`Error processing migration ${migrationFile}:`, err);
        throw err; // Re-throw to stop further migrations on error
    }
}

// Function to run all migration files in the migrations directory
async function runAllMigrationFiles() {
    try {
        const migrationDirPath = path.join(__dirname, 'migrations');
        const migrationFiles = (await fs.readdir(migrationDirPath))
            .filter(file => file.endsWith('.sql'))
            .sort(); // Sort to ensure consistent migration order

        for (const file of migrationFiles) {
            console.log(`Running migration file: ${file}`);
            await runMigrationFile(file); // Wait for each migration to complete
        }
    } catch (err) {
        console.error("Error running all migration files:", err);
        throw err;
    }
}

// Main function to prepare database and run all migrations
export async function migrate() {
    console.log("Starting database migration process...");
    try {
        await createMigrationTable();
        await runAllMigrationFiles();
        console.log("All migrations completed successfully.");
        
        // Close the database connection when done
        if (connection && typeof connection.end === 'function') {
            connection.end();
            console.log("Database connection closed.");
        } else if (connection && typeof connection.release === 'function') { // For connection pools
             connection.release(); // Or pool.end() if 'connection' is the pool itself
             console.log("Database connection released (or pool closed).");
        }

        process.exit(0); // Exit with success code
    } catch (error) {
        console.error("Database migration failed:", error);
        
        // Ensure connection is closed even on error
        if (connection && typeof connection.end === 'function') {
            connection.end();
        } else if (connection && typeof connection.release === 'function') {
             connection.release();
        }

        process.exit(1); // Exit with failure code
    }
}