#!/usr/bin/env node

/**
 * AI Quiz Generator - Troubleshooting Tool
 * 
 * This script checks for common issues and validates your setup
 * 
 * Usage: node troubleshoot.js
 */

const fs = require('fs');
const path = require('path');

console.log('\n🔍 AI Quiz Generator - System Check\n');
console.log('=' .repeat(50));

let passCount = 0;
let failCount = 0;
let warnCount = 0;

// Helper functions
function pass(message, details = '') {
    console.log(`✅ ${message}`);
    if (details) console.log(`   ${details}`);
    passCount++;
}

function fail(message, fix = '') {
    console.log(`❌ ${message}`);
    if (fix) console.log(`   FIX: ${fix}`);
    failCount++;
}

function warn(message, suggestion = '') {
    console.log(`⚠️  ${message}`);
    if (suggestion) console.log(`   TRY: ${suggestion}`);
    warnCount++;
}

function section(title) {
    console.log(`\n📋 ${title}`);
    console.log('-'.repeat(50));
}

// Check 1: Node.js
section('Node.js & npm');
try {
    const nodeVersion = process.version;
    const major = parseInt(nodeVersion.split('.')[0].substring(1));
    if (major >= 14) {
        pass(`Node.js version: ${nodeVersion}`);
    } else {
        fail(`Node.js version ${nodeVersion} is too old`, 'Update to Node.js 14 or higher');
    }
} catch (e) {
    fail('Could not detect Node.js version');
}

// Check 2: Files
section('Required Files');
const requiredFiles = [
    'index.html',
    'server.js',
    'package.json'
];

requiredFiles.forEach(file => {
    if (fs.existsSync(file)) {
        const stats = fs.statSync(file);
        pass(`${file} exists (${stats.size} bytes)`);
    } else {
        fail(`${file} is missing`, `Create the ${file} file or restore from backup`);
    }
});

// Check 3: package.json contents
section('Dependencies');
try {
    const packageJson = JSON.parse(fs.readFileSync('package.json', 'utf8'));
    
    // Check for required dependencies
    const requiredDeps = ['express', 'groq-sdk'];
    requiredDeps.forEach(dep => {
        if (packageJson.dependencies && packageJson.dependencies[dep]) {
            pass(`Dependency: ${dep} (${packageJson.dependencies[dep]})`);
        } else {
            warn(`Missing dependency: ${dep}`, `Run: npm install ${dep}`);
        }
    });
} catch (e) {
    fail('Could not read package.json', 'Ensure package.json is valid JSON');
}

// Check 4: node_modules
section('Installation');
if (fs.existsSync('node_modules')) {
    const moduleCount = fs.readdirSync('node_modules').length;
    if (moduleCount > 0) {
        pass(`node_modules exists with ${moduleCount} packages`);
    } else {
        fail('node_modules is empty', 'Run: npm install');
    }
} else {
    fail('node_modules directory not found', 'Run: npm install');
}

// Check 5: Groq SDK
section('Groq SDK');
try {
    require.resolve('groq-sdk');
    pass('groq-sdk is installed');
} catch (e) {
    fail('groq-sdk is not installed', 'Run: npm install groq-sdk');
}

// Check 6: Express
section('Express.js');
try {
    require.resolve('express');
    pass('express is installed');
} catch (e) {
    fail('express is not installed', 'Run: npm install express');
}

// Check 7: Server configuration
section('Server Configuration');
try {
    const serverContent = fs.readFileSync('server.js', 'utf8');
    
    if (serverContent.includes('groq')) {
        pass('Groq API integration found');
    } else {
        warn('Groq API integration not found');
    }
    
    if (serverContent.includes('express')) {
        pass('Express configuration found');
    } else {
        fail('Express not configured in server.js');
    }
    
    if (serverContent.includes('/api/generate-quiz')) {
        pass('API endpoint /api/generate-quiz is defined');
    } else {
        fail('API endpoint not found', 'Check server.js configuration');
    }
} catch (e) {
    fail('Could not read server.js', 'Ensure server.js exists');
}

// Check 8: Frontend
section('Frontend (HTML)');
try {
    const htmlContent = fs.readFileSync('index.html', 'utf8');
    
    if (htmlContent.includes('file') && htmlContent.includes('input')) {
        pass('File upload UI found');
    } else {
        warn('File upload element not visible');
    }
    
    if (htmlContent.includes('/api/generate-quiz')) {
        pass('Frontend connects to correct API');
    } else {
        warn('API endpoint not visible');
    }
} catch (e) {
    fail('Could not read index.html', 'Ensure index.html exists');
}

// Check 9: Example file
section('Example Data');
if (fs.existsSync('example.json')) {
    try {
        const example = JSON.parse(fs.readFileSync('example.json', 'utf8'));
        pass('example.json is valid JSON');
    } catch (e) {
        fail('example.json is invalid JSON');
    }
} else {
    warn('example.json not found');
}

// Summary
section('Summary');
console.log(`
✅ Passed: ${passCount}
❌ Failed: ${failCount}
⚠️  Warnings: ${warnCount}
`);

if (failCount === 0 && warnCount <= 2) {
    console.log('🎉 All checks passed! Ready to go.\n');
} else if (failCount > 0) {
    console.log('❌ Please fix the failed checks above.\n');
} else {
    console.log('⚠️  Some warnings found. Please review.\n');
}
