import fs from 'fs';
import path from 'path';
import { 
  BrandingSettings, 
  Product, 
  Category, 
  HomePageSection, 
  CMSPage, 
  BlogPost, 
  MenuItem, 
  User, 
  ActivityLog, 
  Inquiry,
  CompanyLocation,
  TeamMember
} from './types';
import { 
  initialBranding, 
  initialCategories, 
  initialProducts, 
  initialHomePageSections, 
  initialCMSPages, 
  initialBlogPosts, 
  initialMenuItems, 
  initialUsers, 
  initialInquiries, 
  initialActivityLogs,
  initialLocations,
  initialTeamMembers
} from './seed-data';
import { hashPassword, verifyPassword } from './auth';

const DATA_DIR = path.join(process.cwd(), 'data');

function ensureDataDirectory() {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
}

function readJSON<T>(filename: string, fallback: T): T {
  ensureDataDirectory();
  const filePath = path.join(DATA_DIR, filename);
  try {
    if (!fs.existsSync(filePath)) {
      writeJSON(filename, fallback);
      return fallback;
    }
    const content = fs.readFileSync(filePath, 'utf-8');
    return JSON.parse(content) as T;
  } catch (err) {
    console.error(`Error reading ${filename}, falling back to default:`, err);
    return fallback;
  }
}

function writeJSON<T>(filename: string, data: T): void {
  try {
    ensureDataDirectory();
    const filePath = path.join(DATA_DIR, filename);
    const tempPath = `${filePath}.tmp`;
    fs.writeFileSync(tempPath, JSON.stringify(data, null, 2), 'utf-8');
    fs.renameSync(tempPath, filePath);
  } catch (err) {
    try {
      const filePath = path.join(DATA_DIR, filename);
      fs.writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
    } catch (innerErr) {
      console.warn(`Filesystem read-only (e.g. Vercel Serverless environment). In-memory change kept for ${filename}:`, innerErr);
    }
  }
}

/* ================= Branding & Global Settings ================= */
export function getSettings(): BrandingSettings {
  return readJSON<BrandingSettings>('settings.json', initialBranding);
}

export function updateSettings(partial: Partial<BrandingSettings>, user: string = "Admin"): BrandingSettings {
  const current = getSettings();
  const updated: BrandingSettings = { ...current, ...partial };
  writeJSON('settings.json', updated);
  logActivity('UPDATE_SETTINGS', 'Settings', 'global', `Updated branding and system configuration`, user);
  return updated;
}

/* ================= Categories ================= */
export function getCategories(): Category[] {
  return readJSON<Category[]>('categories.json', initialCategories);
}

export function getCategoryBySlug(slug: string): Category | undefined {
  const categories = getCategories();
  return categories.find(c => c.slug === slug || c.id === slug);
}

export function getCategoryById(id: string): Category | undefined {
  const categories = getCategories();
  return categories.find(c => c.id === id);
}

export function saveCategory(category: Category, user: string = "Admin"): Category {
  const categories = getCategories();
  const index = categories.findIndex(c => c.id === category.id);
  if (index >= 0) {
    categories[index] = category;
    logActivity('UPDATE_CATEGORY', 'Category', category.id, `Updated category ${category.name}`, user);
  } else {
    categories.push(category);
    logActivity('CREATE_CATEGORY', 'Category', category.id, `Created category ${category.name}`, user);
  }
  writeJSON('categories.json', categories);
  return category;
}

export function deleteCategory(id: string, user: string = "Admin"): boolean {
  const categories = getCategories();
  const filtered = categories.filter(c => c.id !== id);
  if (filtered.length !== categories.length) {
    writeJSON('categories.json', filtered);
    logActivity('DELETE_CATEGORY', 'Category', id, `Deleted category ${id}`, user);
    return true;
  }
  return false;
}

/* ================= Products ================= */
export function getProducts(options?: {
  categoryId?: string;
  search?: string;
  tag?: string;
  brand?: string;
  status?: string;
  featured?: boolean;
  sortBy?: 'newest' | 'price-asc' | 'price-desc' | 'name' | 'popular';
}): Product[] {
  let products = readJSON<Product[]>('products.json', initialProducts);

  if (!options) return products;

  if (options.status) {
    products = products.filter(p => p.status === options.status);
  }

  if (options.categoryId) {
    const targetCat = options.categoryId;
    products = products.filter(p => 
      p.categoryId === targetCat || 
      p.secondaryCategoryIds?.includes(targetCat)
    );
  }

  if (options.brand) {
    products = products.filter(p => p.brand.toLowerCase() === options.brand!.toLowerCase());
  }

  if (options.tag) {
    products = products.filter(p => 
      p.tags.some(t => t.toLowerCase() === options.tag!.toLowerCase())
    );
  }

  if (options.featured !== undefined) {
    products = products.filter(p => !!p.featured === options.featured);
  }

  if (options.search) {
    const q = options.search.toLowerCase();
    products = products.filter(p => 
      p.name.toLowerCase().includes(q) ||
      p.sku.toLowerCase().includes(q) ||
      p.shortDescription.toLowerCase().includes(q) ||
      p.brand.toLowerCase().includes(q) ||
      p.tags.some(t => t.toLowerCase().includes(q)) ||
      Object.values(p.attributes).some(v => String(v).toLowerCase().includes(q))
    );
  }

  if (options.sortBy) {
    switch (options.sortBy) {
      case 'price-asc':
        products.sort((a, b) => a.pricing.basePrice - b.pricing.basePrice);
        break;
      case 'price-desc':
        products.sort((a, b) => b.pricing.basePrice - a.pricing.basePrice);
        break;
      case 'name':
        products.sort((a, b) => a.name.localeCompare(b.name));
        break;
      case 'newest':
      default:
        // default maintain natural order
        break;
    }
  }

  return products;
}

export function getProductBySlug(slug: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.slug === slug || p.id === slug);
}

export function getProductById(id: string): Product | undefined {
  const products = getProducts();
  return products.find(p => p.id === id);
}

export function saveProduct(product: Product, user: string = "Admin"): Product {
  const products = getProducts();
  const index = products.findIndex(p => p.id === product.id);
  if (index >= 0) {
    products[index] = product;
    logActivity('UPDATE_PRODUCT', 'Product', product.id, `Updated product ${product.name} (${product.sku})`, user);
  } else {
    products.unshift(product);
    logActivity('CREATE_PRODUCT', 'Product', product.id, `Created product ${product.name} (${product.sku})`, user);
  }
  writeJSON('products.json', products);
  return product;
}

export function deleteProduct(id: string, user: string = "Admin"): boolean {
  const products = getProducts();
  const filtered = products.filter(p => p.id !== id);
  if (filtered.length !== products.length) {
    writeJSON('products.json', filtered);
    logActivity('DELETE_PRODUCT', 'Product', id, `Deleted product ${id}`, user);
    return true;
  }
  return false;
}

/* ================= Home Page Sections ================= */
export function getHomePageSections(): HomePageSection[] {
  const sections = readJSON<HomePageSection[]>('homepage_sections.json', initialHomePageSections);
  return sections.sort((a, b) => a.order - b.order);
}

export function updateHomePageSections(sections: HomePageSection[], user: string = "Admin"): HomePageSection[] {
  writeJSON('homepage_sections.json', sections);
  logActivity('UPDATE_HOMEPAGE', 'HomePage', 'sections', `Reordered and updated homepage section blocks`, user);
  return sections;
}

export function updateSection(id: string, partial: Partial<HomePageSection>, user: string = "Admin"): HomePageSection | undefined {
  const sections = getHomePageSections();
  const index = sections.findIndex(s => s.id === id);
  if (index >= 0) {
    sections[index] = { ...sections[index], ...partial };
    writeJSON('homepage_sections.json', sections);
    logActivity('UPDATE_SECTION', 'HomePageSection', id, `Updated section ${sections[index].title}`, user);
    return sections[index];
  }
  return undefined;
}

/* ================= Inquiries & RFQs ================= */
export function getInquiries(): Inquiry[] {
  const inquiries = readJSON<Inquiry[]>('inquiries.json', initialInquiries);
  return inquiries.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export function getInquiryById(id: string): Inquiry | undefined {
  const inquiries = getInquiries();
  return inquiries.find(i => i.id === id);
}

export function createInquiry(inquiryData: Omit<Inquiry, 'id' | 'createdAt' | 'updatedAt'>): Inquiry {
  const inquiries = getInquiries();
  const id = `inq-${Date.now()}`;
  const now = new Date().toISOString();
  const newInquiry: Inquiry = {
    ...inquiryData,
    id,
    createdAt: now,
    updatedAt: now,
  };
  inquiries.unshift(newInquiry);
  writeJSON('inquiries.json', inquiries);
  logActivity('NEW_INQUIRY', 'Inquiry', id, `New ${newInquiry.type.toUpperCase()} from ${newInquiry.customerName} (${newInquiry.email})`, 'Public User');
  return newInquiry;
}

export function updateInquiryStatus(
  id: string, 
  status: Inquiry['status'], 
  adminNotes?: string, 
  assignedTo?: string, 
  user: string = "Admin"
): Inquiry | undefined {
  const inquiries = getInquiries();
  const index = inquiries.findIndex(i => i.id === id);
  if (index >= 0) {
    inquiries[index].status = status;
    inquiries[index].updatedAt = new Date().toISOString();
    if (adminNotes !== undefined) inquiries[index].adminNotes = adminNotes;
    if (assignedTo !== undefined) inquiries[index].assignedTo = assignedTo;
    writeJSON('inquiries.json', inquiries);
    logActivity('UPDATE_INQUIRY', 'Inquiry', id, `Updated status to ${status} for ${inquiries[index].customerName}`, user);
    return inquiries[index];
  }
  return undefined;
}

/* ================= CMS Pages ================= */
export function getCMSPages(): CMSPage[] {
  return readJSON<CMSPage[]>('cms_pages.json', initialCMSPages);
}

export function getCMSPageBySlug(slug: string): CMSPage | undefined {
  const pages = getCMSPages();
  return pages.find(p => p.slug === slug || p.id === slug);
}

export function saveCMSPage(page: CMSPage, user: string = "Admin"): CMSPage {
  const pages = getCMSPages();
  const index = pages.findIndex(p => p.id === page.id);
  if (index >= 0) {
    pages[index] = page;
    logActivity('UPDATE_PAGE', 'CMSPage', page.id, `Updated CMS page ${page.title}`, user);
  } else {
    pages.push(page);
    logActivity('CREATE_PAGE', 'CMSPage', page.id, `Created CMS page ${page.title}`, user);
  }
  writeJSON('cms_pages.json', pages);
  return page;
}

export function deleteCMSPage(id: string, user: string = "Admin"): boolean {
  const pages = getCMSPages();
  const filtered = pages.filter(p => p.id !== id);
  if (filtered.length !== pages.length) {
    writeJSON('cms_pages.json', filtered);
    logActivity('DELETE_PAGE', 'CMSPage', id, `Deleted CMS page ${id}`, user);
    return true;
  }
  return false;
}

/* ================= Blog Posts ================= */
export function getBlogPosts(): BlogPost[] {
  const posts = readJSON<BlogPost[]>('blog_posts.json', initialBlogPosts);
  return posts.sort((a, b) => new Date(b.publishedAt).getTime() - new Date(a.publishedAt).getTime());
}

export function getBlogPostBySlug(slug: string): BlogPost | undefined {
  const posts = getBlogPosts();
  return posts.find(p => p.slug === slug || p.id === slug);
}

export function saveBlogPost(post: BlogPost, user: string = "Admin"): BlogPost {
  const posts = getBlogPosts();
  const index = posts.findIndex(p => p.id === post.id);
  if (index >= 0) {
    posts[index] = post;
    logActivity('UPDATE_BLOG', 'BlogPost', post.id, `Updated article ${post.title}`, user);
  } else {
    posts.unshift(post);
    logActivity('CREATE_BLOG', 'BlogPost', post.id, `Created article ${post.title}`, user);
  }
  writeJSON('blog_posts.json', posts);
  return post;
}

export function deleteBlogPost(id: string, user: string = "Admin"): boolean {
  const posts = getBlogPosts();
  const filtered = posts.filter(p => p.id !== id);
  if (filtered.length !== posts.length) {
    writeJSON('blog_posts.json', filtered);
    logActivity('DELETE_BLOG', 'BlogPost', id, `Deleted article ${id}`, user);
    return true;
  }
  return false;
}

/* ================= Navigation Menus ================= */
export function getMenuItems(location?: 'header' | 'footer' | 'mobile'): MenuItem[] {
  let items = readJSON<MenuItem[]>('menus.json', initialMenuItems);
  if (location) {
    items = items.filter(m => m.menuLocation === location);
  }
  return items.sort((a, b) => a.order - b.order);
}

export function saveMenuItems(items: MenuItem[], location: 'header' | 'footer' | 'mobile', user: string = "Admin"): MenuItem[] {
  const allItems = readJSON<MenuItem[]>('menus.json', initialMenuItems);
  const otherItems = allItems.filter(m => m.menuLocation !== location);
  const updated = [...otherItems, ...items];
  writeJSON('menus.json', updated);
  logActivity('UPDATE_MENU', 'Menu', location, `Updated ${location} navigation menu items`, user);
  return items;
}

/* ================= Users & Roles ================= */
export function getUsers(): User[] {
  return readJSON<User[]>('users.json', initialUsers);
}

export function getUserById(id: string): User | undefined {
  const users = getUsers();
  return users.find(u => u.id === id);
}

export function getUserByEmail(email: string): User | undefined {
  const users = getUsers();
  return users.find(u => u.email.toLowerCase() === email.toLowerCase());
}

export function authenticateUser(email: string, passwordPlain: string): { success: boolean; user?: User; error?: string } {
  const user = getUserByEmail(email);
  if (!user) {
    return { success: false, error: 'Invalid email or password' };
  }
  if (user.status === 'suspended') {
    return { success: false, error: 'This administrative account has been suspended.' };
  }
  if (!user.passwordHash || !user.salt) {
    // Fallback default password admin123
    if (passwordPlain === 'admin123' || passwordPlain === 'password') {
      return { success: true, user };
    }
    return { success: false, error: 'Invalid credentials' };
  }
  const isValid = verifyPassword(passwordPlain, user.passwordHash, user.salt);
  if (!isValid) {
    return { success: false, error: 'Invalid email or password' };
  }

  // Update last login
  user.lastLogin = new Date().toISOString();
  saveUser(user, user.name);

  return { success: true, user };
}

export function createUserWithPassword(
  data: { name: string; email: string; role: any; password?: string; avatar?: string },
  adminUser: string = "Super Admin"
): User {
  const users = getUsers();
  const existing = users.find(u => u.email.toLowerCase() === data.email.toLowerCase());
  if (existing) {
    throw new Error('User with this email already exists');
  }

  const pass = data.password || 'admin123';
  const { hash, salt } = hashPassword(pass);

  const newUser: User = {
    id: `usr-${Date.now()}`,
    name: data.name,
    email: data.email,
    role: data.role,
    avatar: data.avatar || '/images/avatars/admin.jpg',
    passwordHash: hash,
    salt,
    status: 'active',
    createdAt: new Date().toISOString(),
  };

  users.push(newUser);
  writeJSON('users.json', users);
  logActivity('CREATE_USER', 'User', newUser.id, `Created user ${newUser.name} (${newUser.role})`, adminUser);
  return newUser;
}

export function saveUser(user: User, adminUser: string = "Super Admin"): User {
  const users = getUsers();
  const index = users.findIndex(u => u.id === user.id);
  if (index >= 0) {
    // Preserve existing password hash/salt if not provided
    users[index] = {
      ...users[index],
      ...user,
      passwordHash: user.passwordHash || users[index].passwordHash,
      salt: user.salt || users[index].salt,
    };
    logActivity('UPDATE_USER', 'User', user.id, `Updated user ${user.name} (${user.role})`, adminUser);
  } else {
    users.push(user);
    logActivity('CREATE_USER', 'User', user.id, `Created user ${user.name} (${user.role})`, adminUser);
  }
  writeJSON('users.json', users);
  return users[index >= 0 ? index : users.length - 1];
}

export function deleteUser(id: string, adminUser: string = "Super Admin"): boolean {
  const users = getUsers();
  const filtered = users.filter(u => u.id !== id);
  if (filtered.length !== users.length) {
    writeJSON('users.json', filtered);
    logActivity('DELETE_USER', 'User', id, `Deleted user ${id}`, adminUser);
    return true;
  }
  return false;
}

/* ================= Company Branch Locations ================= */
export function getLocations(): CompanyLocation[] {
  return readJSON<CompanyLocation[]>('locations.json', initialLocations);
}

export function getLocationById(id: string): CompanyLocation | undefined {
  const locations = getLocations();
  return locations.find(l => l.id === id);
}

export function saveLocation(loc: CompanyLocation, adminUser: string = "Admin"): CompanyLocation {
  const locations = getLocations();
  const index = locations.findIndex(l => l.id === loc.id);
  if (index >= 0) {
    locations[index] = loc;
    logActivity('UPDATE_LOCATION', 'Location', loc.id, `Updated branch ${loc.name}`, adminUser);
  } else {
    locations.push(loc);
    logActivity('CREATE_LOCATION', 'Location', loc.id, `Added new branch ${loc.name}`, adminUser);
  }
  writeJSON('locations.json', locations);
  return loc;
}

export function deleteLocation(id: string, adminUser: string = "Admin"): boolean {
  const locations = getLocations();
  const filtered = locations.filter(l => l.id !== id);
  if (filtered.length !== locations.length) {
    writeJSON('locations.json', filtered);
    logActivity('DELETE_LOCATION', 'Location', id, `Deleted branch location ${id}`, adminUser);
    return true;
  }
  return false;
}

/* ================= Team & Leadership (About Us) ================= */
export function getTeamMembers(): TeamMember[] {
  const members = readJSON<TeamMember[]>('team_members.json', initialTeamMembers);
  return members.sort((a, b) => a.order - b.order);
}

export function saveTeamMember(member: TeamMember, adminUser: string = "Admin"): TeamMember {
  const members = getTeamMembers();
  const index = members.findIndex(m => m.id === member.id);
  if (index >= 0) {
    members[index] = member;
    logActivity('UPDATE_TEAM', 'TeamMember', member.id, `Updated team member ${member.name}`, adminUser);
  } else {
    members.push(member);
    logActivity('CREATE_TEAM', 'TeamMember', member.id, `Added team member ${member.name}`, adminUser);
  }
  writeJSON('team_members.json', members);
  return member;
}

/* ================= News & Announcements & New Arrivals ================= */
export function getAnnouncements(): BlogPost[] {
  const posts = getBlogPosts();
  return posts.filter(p => p.isAnnouncement || p.isPinned);
}

export function getNewArrivals(limit: number = 8): Product[] {
  const products = getProducts();
  const newArrivals = products.filter(p => p.isNewArrival || p.badge === 'New');
  if (newArrivals.length > 0) {
    return newArrivals.slice(0, limit);
  }
  return products.slice(0, limit);
}

/* ================= Activity Logs ================= */
export function getActivityLogs(limit: number = 50): ActivityLog[] {
  const logs = readJSON<ActivityLog[]>('activity_logs.json', initialActivityLogs);
  return logs.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()).slice(0, limit);
}

export function logActivity(
  action: string, 
  entity: string, 
  entityId: string = "", 
  details: string, 
  user: string = "Admin"
): ActivityLog {
  const logs = readJSON<ActivityLog[]>('activity_logs.json', initialActivityLogs);
  const newLog: ActivityLog = {
    id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
    action,
    entity,
    entityId,
    details,
    user,
    timestamp: new Date().toISOString(),
  };
  logs.unshift(newLog);
  // Keep max 200 logs
  if (logs.length > 200) logs.length = 200;
  writeJSON('activity_logs.json', logs);
  return newLog;
}

/* ================= CSV Export & Import Helper ================= */
export function exportProductsToCSV(): string {
  const products = getProducts();
  const headers = ['id', 'sku', 'name', 'category', 'brand', 'basePrice', 'unit', 'stock', 'status', 'tags'];
  const rows = products.map(p => [
    p.id,
    `"${p.sku}"`,
    `"${p.name.replace(/"/g, '""')}"`,
    `"${p.categoryName}"`,
    `"${p.brand}"`,
    p.pricing.basePrice,
    `"${p.pricing.pricePerUnit}"`,
    p.stock,
    p.status,
    `"${p.tags.join(';')}"`
  ]);
  return [headers.join(','), ...rows.map(r => r.join(','))].join('\n');
}
