import { organizations as initialOrganizations, listings } from './mockData.js';

const ORGS_STORAGE_KEY = 'faed_organizations';
const CURRENT_ORG_KEY = 'faed_current_org';

// تحميل المنشآت المحفوظة أو تهيئتها من البيانات التجريبية أول مرة
function loadOrganizations() {
const saved = localStorage.getItem(ORGS_STORAGE_KEY);
if (saved) {
try {
return JSON.parse(saved);
} catch {
return [...initialOrganizations];
}
}
localStorage.setItem(ORGS_STORAGE_KEY, JSON.stringify(initialOrganizations));
return [...initialOrganizations];
}

function saveOrganizations(orgs) {
localStorage.setItem(ORGS_STORAGE_KEY, JSON.stringify(orgs));
}

// 1. إنشاء حساب جديد للمنشأة وحفظه بشكل دائم
export function registerOrganization({
name,
email,
phone,
city,
region,
logo_url = '',
language = 'ar',
}) {
const orgs = loadOrganizations();
const exists = orgs.some((org) => org.email.toLowerCase() === email.toLowerCase());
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

orgs.push(newOrg);
saveOrganizations(orgs);
localStorage.setItem(CURRENT_ORG_KEY, JSON.stringify(newOrg));
return newOrg;
}

// 2. تسجيل الدخول وحفظ الجلسة
export function loginOrganization(email) {
const orgs = loadOrganizations();
const org = orgs.find((o) => o.email.toLowerCase() === email.toLowerCase());
if (!org) {
throw new Error('لم يتم العثور على منشأة بهذا البريد الإلكتروني');
}
localStorage.setItem(CURRENT_ORG_KEY, JSON.stringify(org));
return org;
}

// 3. تسجيل الخروج وجلب الجلسة الحالية
export function logoutOrganization() {
localStorage.removeItem(CURRENT_ORG_KEY);
}

export function getCurrentOrganization() {
const saved = localStorage.getItem(CURRENT_ORG_KEY);
if (!saved) return null;
try {
return JSON.parse(saved);
} catch {
return null;
}
}

// 4. تحديث وحفظ تفضيل اللغة للمنشأة
export function updateOrganizationLanguage(orgId, language) {
const orgs = loadOrganizations();
const index = orgs.findIndex((o) => o.id === orgId);
if (index === -1) {
throw new Error('المنشأة غير موجودة');
}

const normalizedLang = language === 'en' ? 'en' : 'ar';
orgs[index].language = normalizedLang;
saveOrganizations(orgs);

const current = getCurrentOrganization();
if (current && current.id === orgId) {
localStorage.setItem(CURRENT_ORG_KEY, JSON.stringify(orgs[index]));
}

return orgs[index];
}

// 5. جلب جميع المنشآت والملف العام للمنشأة وعروضها النشطة
export function getAllOrganizations() {
return loadOrganizations();
}

export function getPublicOrganizationProfile(orgId) {
const orgs = loadOrganizations();
const org = orgs.find((o) => o.id === orgId);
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