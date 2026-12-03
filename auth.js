import { organizations, listings } from './mockData.js';

let currentOrg = null;

// 1. إنشاء حساب جديد للمنشأة
export function registerOrganization({ name, email, phone, city, region, logo_url = '', language = 'ar' }) {
const exists = organizations.some((org) => org.email.toLowerCase() === email.toLowerCase());
if (exists) {
throw new Error('البريد الإلكتروني مسجل مسبقًا');
}

const newOrg = {
id: org-${Date.now()},
name,
email,
phone,
city,
region,
logo_url,
language,
created_at: new Date().toISOString(),
};

organizations.push(newOrg);
currentOrg = newOrg;
return newOrg;
}

// 2. تسجيل الدخول
export function loginOrganization(email) {
const org = organizations.find((o) => o.email.toLowerCase() === email.toLowerCase());
if (!org) {
throw new Error('لم يتم العثور على منشأة بهذا البريد الإلكتروني');
}
currentOrg = org;
return org;
}

// 3. تسجيل الخروج وجلب الجلسة الحالية
export function logoutOrganization() {
currentOrg = null;
}

export function getCurrentOrganization() {
return currentOrg;
}

// 4. تحديث وحفظ تفضيل اللغة للمنشأة
export function updateOrganizationLanguage(orgId, language) {
const org = organizations.find((o) => o.id === orgId);
if (!org) {
throw new Error('المنشأة غير موجودة');
}
org.language = language === 'en' ? 'en' : 'ar';
return org;
}

// 5. جلب الملف العام للمنشأة وعروضها النشطة
export function getPublicOrganizationProfile(orgId) {
const org = organizations.find((o) => o.id === orgId);
if (!org) {
throw new Error('المنشأة غير موجودة');
}

const orgListings = listings.filter(
(item) => item.organization_id === orgId && item.status === 'available'
);

return {
id: org.id,
name: org.name,
city: org.city,
region: org.region,
phone: org.phone,
email: org.email,
logo_url: org.logo_url,
active_listings: orgListings,
};
}