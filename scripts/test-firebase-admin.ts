import { config } from 'dotenv';
import { resolve } from 'path';

// Load .env.local explicitly
const envPath = resolve(process.cwd(), '.env.local');
console.log(`Loading env from: ${envPath}`);
config({ path: envPath });

async function main() {
    console.log('Initializing Firebase Admin verification...');

    if (!process.env.FIREBASE_PRIVATE_KEY) {
        console.error('ERROR: FIREBASE_PRIVATE_KEY is missing from process.env');
        return;
    }

    try {
        // Dynamic import to ensure env vars are loaded first
        const { firebaseAdmin, db, adminAuth } = await import('../lib/firebase-admin');

        // 1. Check Auth (Verifies Service Account Credential validity)
        console.log('1. Checking Auth (Credential Validity)...');
        const listUsersResult = await adminAuth.listUsers(1);
        console.log(`✅ Auth connected! Found ${listUsersResult.users.length} users.`);

        // 2. Check Firestore (Verifies Project/DB existence)
        console.log('2. Checking Firestore Connection...');
        const collections = await db.listCollections();
        console.log(`✅ Firestore connected! Found collections: ${collections.map(c => c.id).join(', ') || 'None'}`);

        console.log('🎉 Server-side configuration is FULLY VALID.');
        process.exit(0);
    } catch (error: any) {
        console.error('❌ Error verifying Firebase Admin:', error);
        if (error.code === 'app/invalid-credential') {
            console.error('Hint: Check generated Private Key in .env.local');
        } else if (error.code === 5 || error.code === '5') { // NOT_FOUND
            console.error('Hint: Project ID or Database ID might be incorrect in service account or initialization.');
        }
        process.exit(1);
    }
}

main();
