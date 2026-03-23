const db = require('./db');
const bcrypt = require('bcryptjs');

async function seed() {
    try {
        console.log('Seeding data...');

        // 1. Create Admin User
        const hashedPassword = await bcrypt.hash('admin123', 10);
        await db.query('INSERT IGNORE INTO users (name, email, password, role) VALUES (?, ?, ?, ?)',
            ['Admin User', 'admin@codepulse.com', hashedPassword, 'admin']);



        // 4. Add Problems
        const problems = [
            ['Two Sum', 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.', 'nums = [2,7,11,15], target = 9', '[0,1]', '[0,1]', '[0,1]', 'Easy'],
            ['Reverse Integer', 'Given a signed 32-bit integer x, return x with its digits reversed. If reversing x causes the value to go outside the signed 32-bit integer range [-2^31, 2^31 - 1], then return 0.', 'x = 123', '321', '123', '321', 'Easy'],
            ['Palindrome Number', 'Given an integer x, return true if x is a palindrome, and false otherwise.', 'x = 121', 'true', '121', 'true', 'Easy']
        ];
        for (const p of problems) {
            await db.query('INSERT INTO problems (title, description, input_format, output_format, sample_input, sample_output, difficulty) VALUES (?, ?, ?, ?, ?, ?, ?)', p);
        }

        console.log('Seeding completed successfully!');
        process.exit();
    } catch (err) {
        console.error('Error seeding:', err);
        process.exit(1);
    }
}

seed();
