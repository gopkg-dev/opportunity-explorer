import { readdirSync, renameSync } from 'fs';
import { join, dirname } from 'path';
import { fileURLToPath } from 'url';
import packageJson from '../package.json' with { type: 'json' };

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const version = packageJson.version;
const name = packageJson.name;
const buildDir = join(__dirname, '..', '.output');

// Find the zip file in the build directory
const files = readdirSync(buildDir);
const zipFile = files.find(file => file.endsWith('.zip'));

if (zipFile) {
    const oldPath = join(buildDir, zipFile);
    const newName = `${name}-v${version}.zip`;
    const newPath = join(buildDir, newName);
    
    // Rename the file
    renameSync(oldPath, newPath);
    console.log(`Renamed ${zipFile} to ${newName}`);
} else {
    console.error('No zip file found in build directory');
    process.exit(1);
}