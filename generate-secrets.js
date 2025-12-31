/**
 * سكريبت لإنشاء رموز سرية آمنة باستخدام crypto.randomBytes(32)
 * مثال عملي لمشروع وكالتي الطبي
 */

const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

console.log('🔐 مولد الرموز السرية الآمنة لمشروع وكالتي\n');

// دالة لإنشاء رمز سري عشوائي
function generateSecureKey(bytes = 32) {
  return crypto.randomBytes(bytes).toString('hex');
}

// دالة لإنشاء رمز سري بتنسيق base64
function generateSecureKeyBase64(bytes = 32) {
  return crypto.randomBytes(bytes).toString('base64');
}

// دالة للتحقق من قوة الرمز
function validateKeyStrength(key) {
  const checks = {
    length: key.length >= 64, // 32 بايت = 64 حرف hex
    hasUpperCase: /[A-Z]/.test(key),
    hasLowerCase: /[a-z]/.test(key),
    hasNumbers: /\d/.test(key),
    hasSymbols: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(key),
  };

  return {
    isStrong: checks.length && (checks.hasUpperCase || checks.hasLowerCase) && checks.hasNumbers,
    checks
  };
}

// إنشاء الرموز المطلوبة لمشروع وكالتي
console.log('📝 إنشاء الرموز السرية:\n');

const secrets = {
  JWT_SECRET: generateSecureKey(32),
  CSRF_SECRET: generateSecureKey(32),
  ENCRYPTION_KEY: generateSecureKey(32),
  NEXTAUTH_SECRET: generateSecureKey(32),
  API_SECRET: generateSecureKey(32)
};

// عرض الرموز وعرض قوتها
Object.entries(secrets).forEach(([name, key]) => {
  const validation = validateKeyStrength(key);
  console.log(`${name}:`);
  console.log(`  الرمز: ${key}`);
  console.log(`  القوة: ${validation.isStrong ? '✅ قوي' : '❌ ضعيف'}`);
  console.log(`  الطول: ${key.length} حرف`);
  console.log('');
});

// إنشاء ملف .env
const envContent = `# رموز سرية آمنة لمشروع وكالتي الطبي
# تم إنشاؤها بتاريخ: ${new Date().toISOString()}

# JWT Token Secret (للمصادقة)
JWT_SECRET=${secrets.JWT_SECRET}

# CSRF Protection Secret (لحماية النماذج)
CSRF_SECRET=${secrets.CSRF_SECRET}

# Encryption Key (للتشفير)
ENCRYPTION_KEY=${secrets.ENCRYPTION_KEY}

# NextAuth Secret (للمصادقة)
NEXTAUTH_SECRET=${secrets.NEXTAUTH_SECRET}

# API Secret (للواجهات البرمجية)
API_SECRET=${secrets.API_SECRET}

# قاعدة البيانات
DATABASE_URL=postgresql://username:password@localhost:5432/wakalti_db

# إعدادات أخرى
NODE_ENV=development
NEXT_PUBLIC_APP_URL=http://localhost:3000
`;

// كتابة ملف .env
const envPath = path.join(__dirname, '.env.example');
fs.writeFileSync(envPath, envContent);

console.log('✅ تم إنشاء ملف .env.example بنجاح!');
console.log(`📁 الموقع: ${envPath}`);
console.log('\n⚠️  تحذير مهم:');
console.log('1. لا تشارك هذه الرموز مع أي شخص');
console.log('2. استخدم .env.example كقالب وانسخ إلى .env');
console.log('3. أضف .env إلى .gitignore لتجنب رفعه للـ Git');
console.log('4. غير هذه الرموز عند النشر للإنتاج');

// مثال على كيفية استخدام الرموز في الكود
console.log('\n💡 مثال على استخدام الرموز في الكود:');
console.log(`
// في ملف auth.js
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET;

export function generateToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: '24h' });
}

export function verifyToken(token) {
  return jwt.verify(token, JWT_SECRET);
}
`);

console.log('\n🎉 انتهى إنشاء الرموز السرية!');
console.log('الآن يمكنك نسخ الرموز إلى ملف .env الخاص بك.');
