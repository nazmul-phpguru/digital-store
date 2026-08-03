'use client';

import React, { useState } from 'react';
import { 
  ShieldCheck, 
  BarChart3, 
  Package, 
  KeyRound, 
  Users, 
  HelpCircle, 
  Settings, 
  Plus, 
  Trash2, 
  Edit3, 
  Check, 
  Search, 
  DollarSign, 
  Tag, 
  CheckCircle2, 
  AlertCircle,
  UserCheck,
  UserX,
  Lock,
  Unlock,
  Shield,
  Layers,
  Percent,
  Briefcase,
  UserPlus,
  X,
  User,
  ArrowRight,
  Sparkles,
  Bot,
  Wand2,
  FileText,
  Globe,
  Eye,
  Loader2
} from 'lucide-react';
import { 
  Product, 
  Order, 
  LicenseRecord, 
  SupportTicket, 
  ProductCategory, 
  RoleDefinition, 
  UserAccount, 
  PermissionKey 
} from '../lib/types';
import { StorageService } from '../lib/storage';

interface AdminDashboardProps {
  products: Product[];
  orders: Order[];
  licenses: LicenseRecord[];
  tickets: SupportTicket[];
  roles: RoleDefinition[];
  users: UserAccount[];
  onAddProduct: (product: Product) => void;
  onUpdateProduct: (product: Product) => void;
  onUpdateLicense: (license: LicenseRecord) => void;
  onUpdateOrder: (order: Order) => void;
  onUpdateTicket: (ticket: SupportTicket) => void;
  onAddRole: (role: RoleDefinition) => void;
  onUpdateRole: (role: RoleDefinition) => void;
  onDeleteRole: (roleId: string) => void;
  onAddUser: (user: UserAccount) => void;
  onUpdateUser: (user: UserAccount) => void;
  onDeleteUser: (userId: string) => void;
  currentUser: any;
  setCurrentUser: (user: any) => void;
}

function generateUniqueId(prefix: string) {
  return `${prefix}-${Date.now()}`;
}

const ALL_PERMISSIONS: { key: PermissionKey; label: string; description: string; category: string }[] = [
  { key: 'manage_products', label: 'Manage Products & Scripts', description: 'Publish, edit, and archive digital items & versions', category: 'Catalog' },
  { key: 'manage_orders', label: 'Manage Orders & Refunds', description: 'View transaction records, invoice logs, and process refunds', category: 'Financials' },
  { key: 'manage_licenses', label: 'Manage License Keys & Domains', description: 'Inspect purchase keys, reset domain activations, and revoke access', category: 'Licensing' },
  { key: 'manage_users', label: 'Manage User Accounts', description: 'Create, edit, assign roles, activate, or suspend user accounts', category: 'Users & RBAC' },
  { key: 'manage_roles', label: 'Manage Roles & Permissions', description: 'Create custom system roles, modify matrices, and set permissions', category: 'Users & RBAC' },
  { key: 'manage_tickets', label: 'Manage Customer Support Desk', description: 'Reply to technical inquiries and issue resolution tickets', category: 'Support' },
  { key: 'view_analytics', label: 'View Analytics & Reports', description: 'Access financial summaries, gross sales, and store growth logs', category: 'Analytics' },
  { key: 'manage_affiliates', label: 'Manage Affiliates & Rates', description: 'Configure referral rates, track affiliate links, and process payouts', category: 'Affiliates' },
  { key: 'manage_payouts', label: 'Approve Payout Withdrawals', description: 'Authorize payout transfers for script authors & affiliates', category: 'Financials' },
  { key: 'author_submissions', label: 'Submit Author Scripts', description: 'Upload new digital products and release version updates', category: 'Catalog' },
  { key: 'manage_settings', label: 'Manage Store Settings', description: 'Configure store currencies, APIs, SMTP, and maintenance mode', category: 'System' }
];

export const AdminDashboard: React.FC<AdminDashboardProps> = ({
  products,
  orders,
  licenses,
  tickets,
  roles,
  users,
  onAddProduct,
  onUpdateProduct,
  onUpdateLicense,
  onUpdateOrder,
  onUpdateTicket,
  onAddRole,
  onUpdateRole,
  onDeleteRole,
  onAddUser,
  onUpdateUser,
  onDeleteUser,
  currentUser,
  setCurrentUser
}) => {
  const [activeAdminTab, setActiveAdminTab] = useState<'overview' | 'roles' | 'users' | 'products' | 'licenses' | 'orders' | 'support' | 'affiliates' | 'system' | 'aiCopilot'>('overview');

  // AI Store Copilot State
  const [aiPrompt, setAiPrompt] = useState('');
  const [isGeneratingAiProduct, setIsGeneratingAiProduct] = useState(false);
  const [aiDraftProduct, setAiDraftProduct] = useState<Product | null>(null);
  const [aiError, setAiError] = useState<string | null>(null);

  const handleGenerateAiProduct = async (promptToUse?: string) => {
    const query = promptToUse || aiPrompt;
    if (!query.trim()) return;

    setIsGeneratingAiProduct(true);
    setAiError(null);
    setAiDraftProduct(null);

    try {
      const res = await fetch('/api/admin/ai-create-product', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ prompt: query })
      });

      const data = await res.json();

      if (!res.ok || !data.success) {
        throw new Error(data.error || 'Failed to generate product via AI');
      }

      setAiDraftProduct(data.product);
      triggerToast(`AI generated draft for "${data.product.name}"!`);
    } catch (err: any) {
      setAiError(err.message || 'Error communicating with AI service.');
    } finally {
      setIsGeneratingAiProduct(false);
    }
  };

  const handleApproveAiDraft = (publishImmediately: boolean) => {
    if (!aiDraftProduct) return;

    const finalProduct: Product = {
      ...aiDraftProduct,
      status: publishImmediately ? 'published' : 'draft'
    };

    onAddProduct(finalProduct);
    triggerToast(
      publishImmediately 
        ? `Product "${finalProduct.name}" approved & PUBLISHED to store!`
        : `Product "${finalProduct.name}" saved to store as DRAFT!`
    );
    setAiDraftProduct(null);
    setAiPrompt('');
    setActiveAdminTab('products');
  };

  // Notification Toast
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const triggerToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  // Search and Filter states
  const [licenseSearchQuery, setLicenseSearchQuery] = useState('');
  const [orderSearchQuery, setOrderSearchQuery] = useState('');
  const [userSearchQuery, setUserSearchQuery] = useState('');
  const [userRoleFilter, setUserRoleFilter] = useState<string>('all');
  const [userStatusFilter, setUserStatusFilter] = useState<string>('all');

  // Role Creation / Editing Modal State
  const [isCreatingRole, setIsCreatingRole] = useState(false);
  const [editingRole, setEditingRole] = useState<RoleDefinition | null>(null);
  const [roleFormName, setRoleFormName] = useState('');
  const [roleFormDesc, setRoleFormDesc] = useState('');
  const [roleFormPermissions, setRoleFormPermissions] = useState<PermissionKey[]>([]);

  // User Creation / Editing Modal State
  const [isCreatingUser, setIsCreatingUser] = useState(false);
  const [editingUser, setEditingUser] = useState<UserAccount | null>(null);
  const [userFormName, setUserFormName] = useState('');
  const [userFormEmail, setUserFormEmail] = useState('');
  const [userFormRoleId, setUserFormRoleId] = useState('customer');
  const [userFormStatus, setUserFormStatus] = useState<'active' | 'inactive' | 'suspended'>('active');
  const [userFormCompany, setUserFormCompany] = useState('');
  const [userFormCommission, setUserFormCommission] = useState(15);
  const [userFormAffiliateCode, setUserFormAffiliateCode] = useState('');

  // New Product Modal State
  const [isCreatingProduct, setIsCreatingProduct] = useState(false);
  const [newProductName, setNewProductName] = useState('');
  const [newProductCategory, setNewProductCategory] = useState<ProductCategory>('php-scripts');
  const [newProductPrice, setNewProductPrice] = useState(49);
  const [newProductTagline, setNewProductTagline] = useState('');

  // Selected Ticket for Admin Reply
  const [adminTicket, setAdminTicket] = useState<SupportTicket | null>(null);
  const [adminReply, setAdminReply] = useState('');

  const totalSalesCount = orders.reduce((acc, o) => acc + o.items.length, 0);
  const grossRevenue = orders.reduce((acc, o) => acc + o.totalAmount, 0);

  // Filtered Users
  const filteredUsers = users.filter(u => {
    const matchesSearch = userSearchQuery.trim() === '' || 
      u.name.toLowerCase().includes(userSearchQuery.toLowerCase()) || 
      u.email.toLowerCase().includes(userSearchQuery.toLowerCase()) ||
      (u.company && u.company.toLowerCase().includes(userSearchQuery.toLowerCase()));
    
    const matchesRole = userRoleFilter === 'all' || u.roleId === userRoleFilter;
    const matchesStatus = userStatusFilter === 'all' || u.status === userStatusFilter;

    return matchesSearch && matchesRole && matchesStatus;
  });

  const filteredLicenses = licenseSearchQuery.trim()
    ? licenses.filter(l => l.licenseKey.toLowerCase().includes(licenseSearchQuery.toLowerCase()) || l.purchaseCode.toLowerCase().includes(licenseSearchQuery.toLowerCase()) || l.productName.toLowerCase().includes(licenseSearchQuery.toLowerCase()))
    : licenses;

  const filteredOrders = orderSearchQuery.trim()
    ? orders.filter(o => o.orderNumber.toLowerCase().includes(orderSearchQuery.toLowerCase()) || o.customerEmail.toLowerCase().includes(orderSearchQuery.toLowerCase()))
    : orders;

  // Role Form Handlers
  const handleOpenCreateRole = () => {
    setEditingRole(null);
    setRoleFormName('');
    setRoleFormDesc('');
    setRoleFormPermissions(['view_analytics']);
    setIsCreatingRole(true);
  };

  const handleOpenEditRole = (role: RoleDefinition) => {
    setEditingRole(role);
    setRoleFormName(role.name);
    setRoleFormDesc(role.description);
    setRoleFormPermissions([...role.permissions]);
    setIsCreatingRole(true);
  };

  const togglePermissionInForm = (permKey: PermissionKey) => {
    if (roleFormPermissions.includes(permKey)) {
      setRoleFormPermissions(roleFormPermissions.filter(p => p !== permKey));
    } else {
      setRoleFormPermissions([...roleFormPermissions, permKey]);
    }
  };

  const handleSaveRoleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!roleFormName.trim()) return;

    if (editingRole) {
      const updatedRole: RoleDefinition = {
        ...editingRole,
        name: roleFormName.trim(),
        description: roleFormDesc.trim(),
        permissions: roleFormPermissions
      };
      onUpdateRole(updatedRole);
      triggerToast(`Role "${updatedRole.name}" updated successfully.`);
    } else {
      const newRole: RoleDefinition = {
        id: 'role_' + roleFormName.toLowerCase().replace(/[^a-z0-9]+/g, '_'),
        name: roleFormName.trim(),
        description: roleFormDesc.trim(),
        permissions: roleFormPermissions,
        isSystem: false,
        createdAt: new Date().toISOString().substring(0, 10)
      };
      onAddRole(newRole);
      triggerToast(`New Role "${newRole.name}" created with ${roleFormPermissions.length} permissions.`);
    }

    setIsCreatingRole(false);
  };

  const handleDeleteRoleClick = (role: RoleDefinition) => {
    if (role.isSystem) {
      alert(`System role "${role.name}" cannot be deleted.`);
      return;
    }
    if (confirm(`Are you sure you want to delete role "${role.name}"? Users with this role will default to Customer.`)) {
      onDeleteRole(role.id);
      triggerToast(`Role "${role.name}" removed.`);
    }
  };

  // User Form Handlers
  const handleOpenCreateUser = () => {
    setEditingUser(null);
    setUserFormName('');
    setUserFormEmail('');
    setUserFormRoleId('customer');
    setUserFormStatus('active');
    setUserFormCompany('');
    setUserFormCommission(15);
    setUserFormAffiliateCode('');
    setIsCreatingUser(true);
  };

  const handleOpenEditUser = (u: UserAccount) => {
    setEditingUser(u);
    setUserFormName(u.name);
    setUserFormEmail(u.email);
    setUserFormRoleId(u.roleId);
    setUserFormStatus(u.status);
    setUserFormCompany(u.company || '');
    setUserFormCommission(u.commissionRate || 15);
    setUserFormAffiliateCode(u.affiliateCode || '');
    setIsCreatingUser(true);
  };

  const handleSaveUserSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userFormName.trim() || !userFormEmail.trim()) return;

    const matchedRole = roles.find(r => r.id === userFormRoleId);
    const roleName = matchedRole ? matchedRole.name : userFormRoleId;

    if (editingUser) {
      const updatedUser: UserAccount = {
        ...editingUser,
        name: userFormName.trim(),
        email: userFormEmail.trim(),
        roleId: userFormRoleId,
        roleName: roleName,
        status: userFormStatus,
        company: userFormCompany.trim() || undefined,
        commissionRate: userFormCommission,
        affiliateCode: userFormAffiliateCode.trim() || undefined
      };
      onUpdateUser(updatedUser);
      triggerToast(`User "${updatedUser.name}" details updated.`);
    } else {
      const newUser: UserAccount = {
        id: generateUniqueId('usr'),
        name: userFormName.trim(),
        email: userFormEmail.trim(),
        roleId: userFormRoleId,
        roleName: roleName,
        status: userFormStatus,
        company: userFormCompany.trim() || undefined,
        memberSince: new Date().toISOString().substring(0, 10),
        isVerified: true,
        lastLogin: 'Just now',
        commissionRate: userFormCommission,
        affiliateCode: userFormAffiliateCode.trim() || (userFormRoleId === 'affiliate' ? generateUniqueId('AFF') : undefined)
      };
      onAddUser(newUser);
      triggerToast(`User "${newUser.name}" added with role "${roleName}".`);
    }

    setIsCreatingUser(false);
  };

  const handleQuickAssignRole = (user: UserAccount, newRoleId: string) => {
    const matchedRole = roles.find(r => r.id === newRoleId);
    const updatedUser: UserAccount = {
      ...user,
      roleId: newRoleId,
      roleName: matchedRole ? matchedRole.name : newRoleId
    };
    onUpdateUser(updatedUser);
    triggerToast(`Role for ${user.name} changed to ${matchedRole ? matchedRole.name : newRoleId}`);
  };

  const handleToggleUserStatus = (user: UserAccount) => {
    const nextStatus: 'active' | 'suspended' = user.status === 'active' ? 'suspended' : 'active';
    const updatedUser: UserAccount = {
      ...user,
      status: nextStatus
    };
    onUpdateUser(updatedUser);
    triggerToast(
      nextStatus === 'suspended' 
        ? `Account for ${user.name} is now SUSPENDED.`
        : `Account for ${user.name} is RE-ACTIVATED.`
    );
  };

  const handleDeleteUserClick = (user: UserAccount) => {
    if (confirm(`Permanently delete account for "${user.name}" (${user.email})? This action cannot be undone.`)) {
      onDeleteUser(user.id);
      triggerToast(`Account for "${user.name}" deleted.`);
    }
  };

  // Product Creation
  const handleCreateProductSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newProductName.trim()) return;

    const slugClean = newProductName.toLowerCase().replace(/[^a-z0-9]+/g, '-');

    const createdProduct: Product = {
      id: generateUniqueId('prod'),
      slug: slugClean,
      name: newProductName,
      category: newProductCategory,
      categoryName: newProductCategory.replace('-', ' ').toUpperCase(),
      tagline: newProductTagline || 'High-performance digital item with clean code and full documentation.',
      description: 'Full source code package with installation wizard.',
      fullOverview: 'Comprehensive PHP & Vanilla JS digital application.',
      features: ['PHP 8.3 Ready', '100% Unencrypted Source Code', 'REST API Support'],
      includedFiles: ['PHP Files', 'SQL Database Schema', 'Documentation PDF'],
      requirements: ['PHP 8.1+', 'MySQL 5.7+'],
      compatibility: { php: 'PHP 8.1 - 8.3' },
      price: Number(newProductPrice),
      rating: 5.0,
      reviewCount: 0,
      salesCount: 0,
      lastUpdated: new Date().toISOString().substring(0, 10),
      currentVersion: '1.0.0',
      thumbnail: 'https://picsum.photos/seed/' + slugClean + '/800/500',
      gallery: ['https://picsum.photos/seed/' + slugClean + '-1/1200/800'],
      demoUrl: 'https://demo.codemarket.io/' + slugClean,
      tags: [newProductCategory, 'php', 'script'],
      isNewRelease: true,
      licenseOptions: [
        { id: 'single', name: 'Single License', priceMultiplier: 1, basePrice: 0, allowedActivations: 1, supportMonths: 6, updateMonths: -1, commercialUse: true, resaleRights: false, description: '1 domain' },
        { id: 'extended', name: 'Extended License', priceMultiplier: 4.5, basePrice: 0, allowedActivations: 10, supportMonths: 12, updateMonths: -1, commercialUse: true, resaleRights: true, description: '10 domains' }
      ],
      versions: [
        { version: '1.0.0', releaseDate: new Date().toISOString().substring(0, 10), changelog: ['Initial Store Release'], fileSize: '18.0 MB', downloadFilename: `${slugClean}-v1.0.0.zip` }
      ],
      reviews: []
    };

    onAddProduct(createdProduct);
    setIsCreatingProduct(false);
    setNewProductName('');
    setNewProductTagline('');
    triggerToast(`Product "${createdProduct.name}" published to catalog.`);
  };

  const handleAdminTicketReply = (e: React.FormEvent) => {
    e.preventDefault();
    if (!adminTicket || !adminReply.trim()) return;

    const updatedTicket: SupportTicket = {
      ...adminTicket,
      status: 'in_progress',
      updatedAt: new Date().toISOString(),
      messages: [
        ...adminTicket.messages,
        {
          id: generateUniqueId('msg'),
          senderName: 'CodeMarket Staff Author (Admin)',
          isStaff: true,
          content: adminReply,
          createdAt: new Date().toISOString()
        }
      ]
    };

    onUpdateTicket(updatedTicket);
    StorageService.updateCustomTicket(updatedTicket);
    setAdminTicket(updatedTicket);
    setAdminReply('');
    triggerToast('Author reply sent to customer.');
  };

  const handleResetDomains = (lic: LicenseRecord) => {
    const updatedLic: LicenseRecord = {
      ...lic,
      activatedDomains: []
    };
    onUpdateLicense(updatedLic);
    StorageService.updateCustomLicense(updatedLic);
    triggerToast(`Reset all domain activations for key ${lic.licenseKey}`);
  };

  const handleRefundOrder = (ord: Order) => {
    if (confirm(`Are you sure you want to refund order #${ord.orderNumber}? This will revoke access and deactivate all associated domain licenses.`)) {
      const updatedOrd: Order = {
        ...ord,
        paymentStatus: 'refunded'
      };
      onUpdateOrder(updatedOrd);
      triggerToast(`Order #${ord.orderNumber} refunded.`);
    }
  };

  return (
    <div className="bg-slate-50 text-slate-900 min-h-screen py-8 text-xs relative">
      {/* Toast Banner */}
      {toastMessage && (
        <div className="fixed top-20 right-4 z-50 bg-slate-900 text-white px-4 py-3 rounded-2xl shadow-2xl border border-slate-700 text-xs flex items-center gap-3 animate-fadeIn">
          <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
          <span className="font-semibold">{toastMessage}</span>
          <button onClick={() => setToastMessage(null)} className="text-slate-400 hover:text-white ml-2">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Admin Header Banner */}
        <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-indigo-600 text-white flex items-center justify-center font-bold shadow-lg shadow-indigo-500/20 shrink-0">
              <ShieldCheck className="w-8 h-8" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-900">
                  CodeMarket Administration & Role Suite
                </h1>
                <span className="bg-indigo-50 text-indigo-700 border border-indigo-200 text-[10px] font-bold px-2.5 py-0.5 rounded-full uppercase">
                  RBAC Multi-Level Enabled
                </span>
              </div>
              <p className="text-slate-500 text-xs mt-1">
                Full role management, permission assignment, user activation/suspension, digital catalog, orders, and tickets.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-stretch lg:self-auto flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setActiveAdminTab('aiCopilot')}
              className="flex-1 sm:flex-none bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 hover:from-emerald-500 hover:to-indigo-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-all flex items-center justify-center gap-1.5"
            >
              <Sparkles className="w-4 h-4 text-amber-300 animate-pulse" />
              <span>AI Store Copilot</span>
            </button>

            <button
              onClick={handleOpenCreateUser}
              className="flex-1 sm:flex-none bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs px-3.5 py-2.5 rounded-xl border border-slate-200 transition-colors flex items-center justify-center gap-1.5"
            >
              <UserPlus className="w-4 h-4 text-indigo-600" />
              <span>Add User</span>
            </button>

            <button
              onClick={handleOpenCreateRole}
              className="flex-1 sm:flex-none bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Shield className="w-4 h-4" />
              <span>Create Role</span>
            </button>

            <button
              onClick={() => setIsCreatingProduct(true)}
              className="flex-1 sm:flex-none bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs px-3.5 py-2.5 rounded-xl shadow-md transition-colors flex items-center justify-center gap-1.5"
            >
              <Plus className="w-4 h-4" />
              <span>Publish Script</span>
            </button>
          </div>
        </div>

        {/* Quick Role Switcher Simulation Strip */}
        <div className="bg-slate-900 text-white p-4 rounded-2xl shadow-md border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-indigo-500/20 text-indigo-400 rounded-xl border border-indigo-500/30">
              <Layers className="w-4 h-4" />
            </div>
            <div>
              <span className="text-xs font-bold text-white block">Role Switcher Tester</span>
              <span className="text-[11px] text-slate-400">Current Login Session: <strong className="text-emerald-400">{currentUser ? currentUser.name : 'Master Administrator'}</strong> ({currentUser ? currentUser.roleId || 'admin' : 'admin'})</span>
            </div>
          </div>

          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto no-scrollbar">
            <span className="text-[10px] text-slate-400 uppercase font-bold shrink-0">Switch Perspective:</span>
            {users.slice(0, 5).map((u) => (
              <button
                key={u.id}
                onClick={() => {
                  setCurrentUser({
                    id: u.id,
                    name: u.name,
                    email: u.email,
                    roleId: u.roleId,
                    roleName: u.roleName
                  });
                  StorageService.setAuthUser({
                    id: u.id,
                    name: u.name,
                    email: u.email,
                    roleId: u.roleId,
                    roleName: u.roleName
                  });
                  triggerToast(`Switched active session user to: ${u.name} (${u.roleId.toUpperCase()})`);
                }}
                className={`px-2.5 py-1 rounded-lg text-[10px] font-bold whitespace-nowrap transition-colors border ${
                  currentUser && currentUser.id === u.id
                    ? 'bg-blue-600 text-white border-blue-500'
                    : 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-slate-700'
                }`}
              >
                {u.name} ({u.roleId})
              </button>
            ))}
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-200 pb-2 overflow-x-auto no-scrollbar">
          {[
            { id: 'overview', label: 'Overview', icon: BarChart3 },
            { id: 'aiCopilot', label: '🤖 AI Store Copilot', icon: Sparkles, badge: 'AUTO-GEN' },
            { id: 'roles', label: `Roles & Permissions (${roles.length})`, icon: ShieldCheck, badge: 'RBAC' },
            { id: 'users', label: `User Accounts (${users.length})`, icon: Users },
            { id: 'products', label: `Digital Catalog (${products.length})`, icon: Package },
            { id: 'licenses', label: `License Keys (${licenses.length})`, icon: KeyRound },
            { id: 'orders', label: `Orders (${orders.length})`, icon: DollarSign },
            { id: 'support', label: `Support Desk (${tickets.length})`, icon: HelpCircle },
            { id: 'affiliates', label: 'Affiliates & Rates', icon: Percent },
            { id: 'system', label: 'System Health', icon: Settings }
          ].map((tab) => {
            const Icon = tab.icon;
            const isActive = activeAdminTab === tab.id;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveAdminTab(tab.id as any)}
                className={`px-4 py-2.5 rounded-xl font-bold flex items-center gap-2 whitespace-nowrap transition-all ${
                  isActive 
                    ? 'bg-blue-600 text-white shadow-md' 
                    : 'text-slate-600 hover:bg-slate-200/70 hover:text-slate-900'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
                {tab.badge && (
                  <span className={`text-[9px] font-black px-1.5 py-0.2 rounded ${isActive ? 'bg-white/20 text-white' : 'bg-indigo-100 text-indigo-800'}`}>
                    {tab.badge}
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* AI STORE COPILOT TAB */}
        {activeAdminTab === 'aiCopilot' && (
          <div className="space-y-6">
            {/* Copilot Header Card */}
            <div className="bg-gradient-to-br from-slate-900 via-indigo-950 to-slate-900 text-white p-6 sm:p-8 rounded-3xl border border-indigo-900/50 shadow-xl relative overflow-hidden">
              <div className="absolute top-0 right-0 w-96 h-96 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
              <div className="relative z-10 space-y-4">
                <div className="flex items-center gap-3">
                  <div className="p-3 bg-gradient-to-tr from-emerald-500 to-teal-400 rounded-2xl text-slate-950 font-black shadow-lg shadow-emerald-500/20">
                    <Bot className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-extrabold uppercase tracking-widest px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                      Gemini 3.6 Flash Server-Side AI
                    </span>
                    <h2 className="text-xl sm:text-2xl font-black text-white mt-1">
                      AI Store Product Generator & Technical SEO Agent
                    </h2>
                  </div>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm max-w-3xl leading-relaxed">
                  Send natural language instructions to automatically construct full digital product listings. The AI agent generates product specs, feature lists, system requirements, stock thumbnail imagery, and complete target SEO meta tags. Created products are saved in <strong>Draft status</strong> for your final admin review.
                </p>

                {/* Quick Presets */}
                <div className="space-y-2 pt-2">
                  <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                    ⚡ Quick Sample Prompts (Click to Auto-Fill):
                  </span>
                  <div className="flex flex-wrap gap-2">
                    {[
                      'Create a PHP script called "CyberPanel Auto-SSL Cron Tool" priced at $29 in php-scripts category with full SEO',
                      'Create a SaaS starter template called "Next.js AI Content Generator" priced at $59 with SEO keywords',
                      'Create a WordPress plugin called "WooCommerce Live Sales Notification" priced at $24',
                      'Create a Developer Tool called "PostgreSQL Real-Time Database Inspector" priced at $39'
                    ].map((preset, idx) => (
                      <button
                        key={idx}
                        onClick={() => {
                          setAiPrompt(preset);
                          handleGenerateAiProduct(preset);
                        }}
                        disabled={isGeneratingAiProduct}
                        className="text-[11px] bg-slate-800/80 hover:bg-indigo-900/60 text-slate-200 border border-slate-700/80 hover:border-indigo-500/50 px-3 py-1.5 rounded-xl transition-all text-left flex items-center gap-1.5 disabled:opacity-50"
                      >
                        <Wand2 className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                        <span className="line-clamp-1">{preset}</span>
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Prompt Command Box */}
            <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-xs space-y-4">
              <label className="block text-sm font-bold text-slate-900">
                💬 Enter AI Instruction / Prompt:
              </label>

              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="text"
                  value={aiPrompt}
                  onChange={(e) => setAiPrompt(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && !isGeneratingAiProduct && handleGenerateAiProduct()}
                  placeholder="e.g. Create a product named AI Email Cleaner priced at $35 in developer-tools category with full SEO metadata..."
                  disabled={isGeneratingAiProduct}
                  className="flex-1 bg-slate-50 border border-slate-300 rounded-2xl px-4 py-3 text-sm text-slate-900 focus:bg-white focus:border-indigo-600 focus:outline-none transition-colors"
                />

                <button
                  onClick={() => handleGenerateAiProduct()}
                  disabled={isGeneratingAiProduct || !aiPrompt.trim()}
                  className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold text-sm px-6 py-3 rounded-2xl shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50 shrink-0"
                >
                  {isGeneratingAiProduct ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin text-white" />
                      <span>Generating Product & SEO...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 text-amber-300" />
                      <span>Generate Draft</span>
                    </>
                  )}
                </button>
              </div>

              {aiError && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center gap-3 text-rose-800 text-xs font-medium">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{aiError}</span>
                </div>
              )}
            </div>

            {/* AI Generated Draft Product & SEO Inspector Card */}
            {aiDraftProduct && (
              <div className="bg-white rounded-3xl border-2 border-indigo-500/40 shadow-xl overflow-hidden space-y-0">
                {/* Draft Status Banner */}
                <div className="bg-gradient-to-r from-amber-500 via-indigo-600 to-purple-600 text-white px-6 py-3 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div className="flex items-center gap-2">
                    <Sparkles className="w-5 h-5 text-amber-200 animate-bounce" />
                    <span className="font-extrabold text-xs uppercase tracking-wider">
                      AI Generated Draft Review (Status: DRAFT)
                    </span>
                  </div>
                  <span className="text-[11px] bg-black/30 px-3 py-1 rounded-full font-mono text-amber-200 border border-white/10">
                    ID: {aiDraftProduct.id}
                  </span>
                </div>

                <div className="p-6 sm:p-8 space-y-8">
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    {/* Left 7 Columns: Product Specs */}
                    <div className="lg:col-span-7 space-y-6">
                      <div className="flex flex-col sm:flex-row gap-4 items-start">
                        <img
                          src={aiDraftProduct.thumbnail}
                          alt={aiDraftProduct.name}
                          referrerPolicy="no-referrer"
                          className="w-full sm:w-44 h-32 object-cover rounded-2xl border border-slate-200 shadow-sm shrink-0 bg-slate-100"
                        />
                        <div className="space-y-1.5">
                          <span className="bg-indigo-50 text-indigo-700 text-[10px] font-bold px-2.5 py-0.5 rounded-full border border-indigo-200 uppercase">
                            {aiDraftProduct.categoryName}
                          </span>
                          <h3 className="text-xl font-black text-slate-900 leading-tight">
                            {aiDraftProduct.name}
                          </h3>
                          <p className="text-xs text-indigo-600 font-bold">
                            {aiDraftProduct.tagline}
                          </p>
                          <div className="flex items-center gap-3 pt-1">
                            <span className="text-2xl font-black text-emerald-600">
                              ${aiDraftProduct.price}
                            </span>
                            {aiDraftProduct.originalPrice && (
                              <span className="text-xs text-slate-400 line-through font-bold">
                                ${aiDraftProduct.originalPrice}
                              </span>
                            )}
                            <span className="text-[10px] bg-amber-100 text-amber-800 px-2 py-0.5 rounded-md font-bold uppercase">
                              Draft Mode
                            </span>
                          </div>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Short Description</h4>
                        <p className="text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200 leading-relaxed">
                          {aiDraftProduct.description}
                        </p>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Generated Features</h4>
                          <ul className="space-y-1 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                            {aiDraftProduct.features.map((f, i) => (
                              <li key={i} className="flex items-center gap-1.5">
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div className="space-y-2">
                          <h4 className="text-xs font-bold uppercase text-slate-400 tracking-wider">Requirements & Files</h4>
                          <div className="space-y-2 text-xs text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                            <div>
                              <strong className="block text-[10px] text-slate-500 uppercase">Requirements:</strong>
                              <span>{aiDraftProduct.requirements.join(', ')}</span>
                            </div>
                            <div>
                              <strong className="block text-[10px] text-slate-500 uppercase">Included:</strong>
                              <span>{aiDraftProduct.includedFiles.join(', ')}</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Right 5 Columns: SEO Inspector */}
                    <div className="lg:col-span-5 bg-slate-50 p-6 rounded-2xl border border-slate-200 space-y-5">
                      <div className="flex items-center gap-2 border-b border-slate-200 pb-3">
                        <Globe className="w-5 h-5 text-indigo-600" />
                        <div>
                          <h4 className="font-extrabold text-sm text-slate-900">SEO & Metadata Inspector</h4>
                          <span className="text-[10px] text-slate-500">Auto-generated search engine parameters</span>
                        </div>
                      </div>

                      <div className="space-y-3 text-xs">
                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-slate-700">Meta Title:</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {aiDraftProduct.metaTitle?.length || 0}/60 chars
                            </span>
                          </div>
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200 font-medium text-slate-800">
                            {aiDraftProduct.metaTitle || aiDraftProduct.name}
                          </div>
                        </div>

                        <div>
                          <div className="flex justify-between items-center mb-1">
                            <span className="font-bold text-slate-700">Meta Description:</span>
                            <span className="text-[10px] text-slate-400 font-mono">
                              {aiDraftProduct.metaDescription?.length || 0}/160 chars
                            </span>
                          </div>
                          <div className="p-2.5 bg-white rounded-xl border border-slate-200 text-slate-600 leading-relaxed">
                            {aiDraftProduct.metaDescription || aiDraftProduct.description}
                          </div>
                        </div>

                        <div>
                          <span className="font-bold text-slate-700 block mb-1.5">Target Focus Keywords:</span>
                          <div className="flex flex-wrap gap-1.5">
                            {aiDraftProduct.focusKeywords?.map((kw, i) => (
                              <span key={i} className="bg-indigo-100 text-indigo-800 text-[10px] font-bold px-2 py-0.5 rounded-md border border-indigo-200">
                                #{kw}
                              </span>
                            )) || <span className="text-slate-400">No keywords specified</span>}
                          </div>
                        </div>

                        <div>
                          <span className="font-bold text-slate-700 block mb-1">URL Slug:</span>
                          <code className="text-[11px] bg-slate-200 text-slate-800 px-2 py-1 rounded-md font-mono block">
                            /product/{aiDraftProduct.slug}
                          </code>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Actions Bar */}
                  <div className="pt-4 border-t border-slate-200 flex flex-col sm:flex-row items-center justify-between gap-4">
                    <button
                      onClick={() => {
                        setAiDraftProduct(null);
                        setAiError(null);
                      }}
                      className="text-xs font-bold text-rose-600 hover:text-rose-700 px-4 py-2.5 rounded-xl hover:bg-rose-50 transition-colors flex items-center gap-1.5"
                    >
                      <Trash2 className="w-4 h-4" />
                      <span>Discard AI Draft</span>
                    </button>

                    <div className="flex items-center gap-3 w-full sm:w-auto">
                      <button
                        onClick={() => handleApproveAiDraft(false)}
                        className="flex-1 sm:flex-none bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs px-5 py-3 rounded-2xl shadow-sm transition-all flex items-center justify-center gap-2"
                      >
                        <FileText className="w-4 h-4 text-amber-400" />
                        <span>Save as Draft in Catalog</span>
                      </button>

                      <button
                        onClick={() => handleApproveAiDraft(true)}
                        className="flex-1 sm:flex-none bg-emerald-600 hover:bg-emerald-500 text-white font-black text-xs px-6 py-3 rounded-2xl shadow-lg shadow-emerald-600/20 transition-all flex items-center justify-center gap-2"
                      >
                        <CheckCircle2 className="w-4 h-4 text-white" />
                        <span>Approve & Publish Live</span>
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* OVERVIEW TAB */}
        {activeAdminTab === 'overview' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-500 uppercase text-[10px] font-bold tracking-wider">Gross Sales</span>
                <p className="text-2xl font-black text-emerald-600 mt-1">${grossRevenue.toFixed(2)}</p>
                <span className="text-slate-400 text-[10px]">Verified lifetime store sales</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-500 uppercase text-[10px] font-bold tracking-wider">Total Users</span>
                <p className="text-2xl font-black text-slate-900 mt-1">{users.length} Accounts</p>
                <span className="text-emerald-600 text-[10px] font-semibold">{users.filter(u => u.status === 'active').length} Active • {users.filter(u => u.status === 'suspended').length} Suspended</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-500 uppercase text-[10px] font-bold tracking-wider">System Roles</span>
                <p className="text-2xl font-black text-indigo-600 mt-1">{roles.length} Defined</p>
                <span className="text-slate-400 text-[10px]">{roles.filter(r => !r.isSystem).length} Custom Roles created</span>
              </div>

              <div className="bg-white p-5 rounded-2xl border border-slate-200 shadow-xs">
                <span className="text-slate-500 uppercase text-[10px] font-bold tracking-wider">Domain Activations</span>
                <p className="text-2xl font-black text-blue-600 mt-1">
                  {licenses.reduce((acc, l) => acc + l.activatedDomains.length, 0)} Active
                </p>
                <span className="text-slate-400 text-[10px]">Registered client domains</span>
              </div>
            </div>

            {/* Quick RBAC Role Distribution */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-900">User Role Distribution</h3>
                  <button onClick={() => setActiveAdminTab('roles')} className="text-blue-600 font-bold hover:underline text-xs">
                    Manage Roles →
                  </button>
                </div>
                <div className="space-y-3">
                  {roles.map((r) => {
                    const count = users.filter(u => u.roleId === r.id).length;
                    return (
                      <div key={r.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
                        <div>
                          <div className="flex items-center gap-2">
                            <span className="font-bold text-slate-900">{r.name}</span>
                            {r.isSystem && (
                              <span className="bg-slate-200 text-slate-700 text-[9px] font-bold px-1.5 py-0.2 rounded uppercase">System</span>
                            )}
                          </div>
                          <p className="text-slate-500 text-[11px] mt-0.5 line-clamp-1">{r.description}</p>
                        </div>
                        <span className="bg-indigo-50 text-indigo-700 font-bold px-2.5 py-1 rounded-lg border border-indigo-100 text-xs">
                          {count} {count === 1 ? 'User' : 'Users'}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Recent User Registrations */}
              <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
                <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                  <h3 className="text-sm font-bold text-slate-900">Recent User Accounts</h3>
                  <button onClick={() => setActiveAdminTab('users')} className="text-blue-600 font-bold hover:underline text-xs">
                    View All Users →
                  </button>
                </div>
                <div className="space-y-3">
                  {users.slice(0, 5).map((u) => (
                    <div key={u.id} className="p-3 bg-slate-50 rounded-xl border border-slate-200/80 flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-xs">
                          {u.name.charAt(0)}
                        </div>
                        <div>
                          <p className="font-bold text-slate-900">{u.name}</p>
                          <p className="text-slate-500 text-[11px]">{u.email}</p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="bg-slate-200 text-slate-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">
                          {u.roleName || u.roleId}
                        </span>
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          u.status === 'active' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                        }`}>
                          {u.status}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ROLES & PERMISSIONS (RBAC) TAB */}
        {activeAdminTab === 'roles' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
              <div>
                <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  Role-Based Access Control (RBAC) Engine
                </h2>
                <p className="text-slate-500 text-xs mt-0.5">
                  Define custom roles, set permission matrices, and enforce access restrictions across the application.
                </p>
              </div>

              <button
                onClick={handleOpenCreateRole}
                className="bg-indigo-600 hover:bg-indigo-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-colors flex items-center gap-1.5"
              >
                <Plus className="w-4 h-4" />
                <span>Create New Role</span>
              </button>
            </div>

            {/* Roles Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {roles.map((role) => (
                <div key={role.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4 flex flex-col justify-between hover:shadow-md transition-shadow">
                  <div>
                    <div className="flex justify-between items-start gap-2 mb-2">
                      <div className="flex items-center gap-2">
                        <h3 className="font-extrabold text-slate-900 text-base">{role.name}</h3>
                        {role.isSystem ? (
                          <span className="bg-slate-100 text-slate-700 border border-slate-200 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            System Default
                          </span>
                        ) : (
                          <span className="bg-indigo-100 text-indigo-800 border border-indigo-200 text-[9px] font-bold px-2 py-0.5 rounded uppercase">
                            Custom Role
                          </span>
                        )}
                      </div>

                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => handleOpenEditRole(role)}
                          className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                          title="Edit Role & Permissions"
                        >
                          <Edit3 className="w-3.5 h-3.5" />
                        </button>
                        {!role.isSystem && (
                          <button
                            onClick={() => handleDeleteRoleClick(role)}
                            className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"
                            title="Delete Role"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </div>

                    <p className="text-slate-600 text-xs mb-4">{role.description}</p>

                    <div className="border-t border-slate-100 pt-3">
                      <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block mb-2">
                        Granted Permissions ({role.permissions.length}):
                      </span>
                      {role.permissions.length === 0 ? (
                        <p className="text-slate-400 italic text-[11px]">No elevated administrative permissions (Standard Customer Buyer Access).</p>
                      ) : (
                        <div className="flex flex-wrap gap-1.5">
                          {role.permissions.map((pKey) => {
                            const pObj = ALL_PERMISSIONS.find(ap => ap.key === pKey);
                            return (
                              <span key={pKey} className="bg-slate-100 text-slate-800 border border-slate-200 text-[10px] font-medium px-2 py-0.5 rounded-md">
                                {pObj ? pObj.label : pKey}
                              </span>
                            );
                          })}
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-slate-100 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Assigned Users:</span>
                    <span className="font-bold text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded border border-indigo-100">
                      {users.filter(u => u.roleId === role.id).length} Users
                    </span>
                  </div>
                </div>
              ))}
            </div>

            {/* Permission Matrix Table */}
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <h3 className="text-sm font-bold text-slate-900 border-b border-slate-100 pb-3">
                Full System Role & Permission Matrix
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200">
                      <th className="p-3 font-bold text-slate-700">Permission Module</th>
                      {roles.map(r => (
                        <th key={r.id} className="p-3 font-bold text-center text-slate-900">{r.name}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {ALL_PERMISSIONS.map(p => (
                      <tr key={p.key} className="hover:bg-slate-50/60">
                        <td className="p-3">
                          <span className="font-semibold text-slate-900 block">{p.label}</span>
                          <span className="text-slate-400 text-[10px]">{p.description}</span>
                        </td>
                        {roles.map(r => {
                          const hasPerm = r.permissions.includes(p.key);
                          return (
                            <td key={r.id} className="p-3 text-center">
                              {hasPerm ? (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-emerald-100 text-emerald-700">
                                  <Check className="w-3.5 h-3.5 stroke-[3]" />
                                </span>
                              ) : (
                                <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-slate-100 text-slate-300">
                                  -
                                </span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* USER MANAGEMENT TAB */}
        {activeAdminTab === 'users' && (
          <div className="space-y-6">
            <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
              <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-100 pb-4">
                <div>
                  <h2 className="text-base font-bold text-slate-900 flex items-center gap-2">
                    <Users className="w-5 h-5 text-blue-600" />
                    User Account & Access Management ({users.length})
                  </h2>
                  <p className="text-slate-500 text-xs mt-0.5">
                    Assign roles, activate/suspend user accounts, edit profile metadata, or remove accounts.
                  </p>
                </div>

                <button
                  onClick={handleOpenCreateUser}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl text-xs shadow-md transition-colors flex items-center gap-1.5 self-start lg:self-auto"
                >
                  <UserPlus className="w-4 h-4" />
                  <span>Create New User</span>
                </button>
              </div>

              {/* Filters Bar */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
                <div className="relative">
                  <input
                    type="text"
                    placeholder="Search by name, email, or company..."
                    value={userSearchQuery}
                    onChange={(e) => setUserSearchQuery(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl pl-9 pr-3 py-2 text-slate-900 text-xs focus:bg-white focus:outline-none"
                  />
                  <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
                </div>

                <div>
                  <select
                    value={userRoleFilter}
                    onChange={(e) => setUserRoleFilter(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-slate-900 text-xs focus:bg-white focus:outline-none"
                  >
                    <option value="all">All Roles</option>
                    {roles.map(r => (
                      <option key={r.id} value={r.id}>{r.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <select
                    value={userStatusFilter}
                    onChange={(e) => setUserStatusFilter(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2 text-slate-900 text-xs focus:bg-white focus:outline-none"
                  >
                    <option value="all">All Statuses</option>
                    <option value="active">Active Accounts</option>
                    <option value="suspended">Suspended Accounts</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Users List Table */}
            <div className="bg-white rounded-2xl border border-slate-200 shadow-xs overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-slate-50 border-b border-slate-200 text-slate-700">
                      <th className="p-3.5 font-bold">User Account</th>
                      <th className="p-3.5 font-bold">Assigned Role</th>
                      <th className="p-3.5 font-bold">Status</th>
                      <th className="p-3.5 font-bold">Joined / Last Login</th>
                      <th className="p-3.5 font-bold text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredUsers.length === 0 ? (
                      <tr>
                        <td colSpan={5} className="p-8 text-center text-slate-400 italic">
                          No user accounts found matching query.
                        </td>
                      </tr>
                    ) : (
                      filteredUsers.map((u) => (
                        <tr key={u.id} className="hover:bg-slate-50/80 transition-colors">
                          <td className="p-3.5">
                            <div className="flex items-center gap-3">
                              <div className="w-9 h-9 rounded-full bg-blue-600 text-white font-bold flex items-center justify-center text-sm shadow-xs shrink-0">
                                {u.name.charAt(0)}
                              </div>
                              <div>
                                <span className="font-extrabold text-slate-900 block">{u.name}</span>
                                <span className="text-slate-500 text-[11px] block">{u.email}</span>
                                {u.company && <span className="text-[10px] text-indigo-600 font-medium">{u.company}</span>}
                              </div>
                            </div>
                          </td>

                          <td className="p-3.5">
                            <div className="flex items-center gap-2">
                              <select
                                value={u.roleId}
                                onChange={(e) => handleQuickAssignRole(u, e.target.value)}
                                className="bg-slate-50 border border-slate-200 text-slate-900 text-xs font-semibold rounded-lg px-2 py-1 focus:bg-white focus:outline-none"
                              >
                                {roles.map(r => (
                                  <option key={r.id} value={r.id}>{r.name}</option>
                                ))}
                              </select>
                            </div>
                          </td>

                          <td className="p-3.5">
                            <span className={`inline-flex items-center gap-1 text-[10px] font-bold px-2.5 py-1 rounded-full uppercase border ${
                              u.status === 'active'
                                ? 'bg-emerald-50 text-emerald-800 border-emerald-200'
                                : 'bg-rose-50 text-rose-800 border-rose-200'
                            }`}>
                              {u.status === 'active' ? <Check className="w-3 h-3" /> : <UserX className="w-3 h-3" />}
                              <span>{u.status}</span>
                            </span>
                          </td>

                          <td className="p-3.5 text-[11px]">
                            <span className="text-slate-700 block font-medium">Joined: {u.memberSince}</span>
                            <span className="text-slate-400 block text-[10px]">Last: {u.lastLogin || 'N/A'}</span>
                          </td>

                          <td className="p-3.5 text-right">
                            <div className="flex items-center justify-end gap-1.5">
                              {/* Toggle Active / Reactive / Suspend Button */}
                              <button
                                onClick={() => handleToggleUserStatus(u)}
                                className={`px-2.5 py-1 rounded-lg font-bold text-[11px] transition-colors border ${
                                  u.status === 'active'
                                    ? 'bg-amber-50 text-amber-800 border-amber-200 hover:bg-amber-100'
                                    : 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                                }`}
                                title={u.status === 'active' ? 'Suspend Account' : 'Re-activate Account'}
                              >
                                {u.status === 'active' ? 'Suspend' : 'Re-activate'}
                              </button>

                              {/* Edit Button */}
                              <button
                                onClick={() => handleOpenEditUser(u)}
                                className="p-1.5 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-lg transition-colors"
                                title="Edit Details"
                              >
                                <Edit3 className="w-3.5 h-3.5" />
                              </button>

                              {/* Delete Button */}
                              <button
                                onClick={() => handleDeleteUserClick(u)}
                                className="p-1.5 bg-rose-50 hover:bg-rose-100 text-rose-600 rounded-lg transition-colors"
                                title="Delete Account"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* PRODUCTS TAB */}
        {activeAdminTab === 'products' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Store Digital Products Catalog ({products.length})</h2>
                <p className="text-slate-500 text-xs">Manage published PHP scripts, WordPress plugins, themes, and version packages.</p>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => setActiveAdminTab('aiCopilot')}
                  className="bg-gradient-to-r from-purple-600 to-indigo-600 hover:from-purple-500 hover:to-indigo-500 text-white font-bold px-3 py-2 rounded-xl text-xs shadow-xs flex items-center gap-1.5"
                >
                  <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                  <span>Generate with AI</span>
                </button>

                <button
                  onClick={() => setIsCreatingProduct(true)}
                  className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-3.5 py-2 rounded-xl text-xs shadow-xs"
                >
                  + Publish New Script
                </button>
              </div>
            </div>

            <div className="space-y-3">
              {products.map((p) => (
                <div key={p.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200/80 flex items-center justify-between gap-4">
                  <div className="flex items-center gap-3">
                    <img src={p.thumbnail} alt={p.name} referrerPolicy="no-referrer" className="w-14 h-10 object-cover rounded-lg bg-slate-200 shrink-0" />
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="font-bold text-slate-900">{p.name}</h4>
                        {p.status === 'draft' ? (
                          <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 border border-amber-300">
                            Draft
                          </span>
                        ) : (
                          <span className="text-[9px] font-black uppercase px-2 py-0.5 rounded-md bg-emerald-100 text-emerald-800 border border-emerald-300">
                            Published
                          </span>
                        )}
                      </div>
                      <span className="text-slate-500 text-[11px]">{p.categoryName} • v{p.currentVersion} • Price: ${p.price}</span>
                      {p.metaTitle && (
                        <span className="block text-[10px] text-indigo-600 font-medium">
                          SEO: {p.metaTitle}
                        </span>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => alert(`Editing product ${p.name}`)}
                      className="p-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-200 rounded-lg shadow-2xs"
                      title="Edit Item"
                    >
                      <Edit3 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* LICENSES TAB */}
        {activeAdminTab === 'licenses' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-100 pb-4">
              <div>
                <h2 className="text-base font-bold text-slate-900">Domain License & Purchase Key Inspector</h2>
                <p className="text-slate-500 text-xs">Inspect client keys, reset domain activations, or revoke purchase credentials.</p>
              </div>

              <div className="relative w-full sm:w-64">
                <input
                  type="text"
                  placeholder="Search license key or domain..."
                  value={licenseSearchQuery}
                  onChange={(e) => setLicenseSearchQuery(e.target.value)}
                  className="w-full bg-slate-50 text-slate-900 placeholder-slate-400 rounded-xl pl-9 pr-3 py-2 border border-slate-200 text-xs focus:bg-white focus:outline-none"
                />
                <Search className="w-3.5 h-3.5 text-slate-400 absolute left-3 top-2.5" />
              </div>
            </div>

            <div className="space-y-4">
              {filteredLicenses.map((lic) => (
                <div key={lic.licenseKey} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-3 font-mono">
                  <div className="flex justify-between items-center font-sans">
                    <span className="font-bold text-slate-900">{lic.productName}</span>
                    <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-0.5 rounded uppercase">{lic.status}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-[11px]">
                    <p><span className="text-slate-500">Key:</span> <span className="text-blue-600 font-semibold">{lic.licenseKey}</span></p>
                    <p><span className="text-slate-500">Code:</span> <span className="text-amber-700 font-semibold">{lic.purchaseCode}</span></p>
                  </div>

                  <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center pt-2 border-t border-slate-200 font-sans text-[11px] gap-2">
                    <span className="text-slate-600">
                      Activations: {lic.activatedDomains.length} / {lic.maxActivations === -1 ? 'Unlimited' : lic.maxActivations} domains
                    </span>

                    <button
                      onClick={() => handleResetDomains(lic)}
                      className="bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 px-3 py-1 rounded-lg font-bold transition-colors"
                    >
                      Reset Domain Activations
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ORDERS TAB */}
        {activeAdminTab === 'orders' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Order Transactions & Refund Processing</h2>
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-bold text-slate-900">#{ord.orderNumber}</span>
                      <span className="text-slate-500">({ord.customerEmail})</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                        ord.paymentStatus === 'paid' ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}>
                        {ord.paymentStatus}
                      </span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-1">{ord.items.map(i => i.productName).join(', ')}</p>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="font-bold text-emerald-600 text-sm">${ord.totalAmount.toFixed(2)}</span>
                    {ord.paymentStatus === 'paid' && (
                      <button
                        onClick={() => handleRefundOrder(ord)}
                        className="bg-rose-50 text-rose-700 hover:bg-rose-100 border border-rose-200 px-3 py-1.5 rounded-lg font-bold text-[11px] transition-colors"
                      >
                        Refund Order
                      </button>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SUPPORT TICKETS TAB */}
        {activeAdminTab === 'support' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">Author & Staff Support Helpdesk ({tickets.length})</h2>
            
            {adminTicket ? (
              <div className="space-y-4 pt-2">
                <button onClick={() => setAdminTicket(null)} className="text-blue-600 font-bold hover:underline">← Back to All Tickets</button>
                <div className="p-4 bg-slate-50 rounded-2xl border border-slate-200 space-y-2">
                  <p className="font-bold text-amber-700">{adminTicket.ticketNumber} • {adminTicket.productName}</p>
                  <h3 className="text-base font-extrabold text-slate-900">{adminTicket.subject}</h3>
                </div>

                <div className="space-y-3 max-h-80 overflow-y-auto p-2">
                  {adminTicket.messages.map((m) => (
                    <div key={m.id} className={`p-3.5 rounded-xl ${m.isStaff ? 'bg-indigo-50 border border-indigo-200' : 'bg-slate-50 border border-slate-200'}`}>
                      <p className="font-bold text-indigo-900">{m.senderName}:</p>
                      <p className="text-slate-800 mt-1">{m.content}</p>
                    </div>
                  ))}
                </div>

                <form onSubmit={handleAdminTicketReply} className="flex gap-2">
                  <input
                    type="text"
                    required
                    placeholder="Write author technical response..."
                    value={adminReply}
                    onChange={(e) => setAdminReply(e.target.value)}
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-slate-900 focus:bg-white focus:outline-none"
                  />
                  <button type="submit" className="bg-blue-600 hover:bg-blue-500 text-white font-bold px-4 py-2 rounded-xl">Send Reply</button>
                </form>
              </div>
            ) : (
              <div className="space-y-3">
                {tickets.map((t) => (
                  <div key={t.id} onClick={() => setAdminTicket(t)} className="p-4 bg-slate-50 hover:bg-slate-100 rounded-2xl border border-slate-200 cursor-pointer flex justify-between items-center transition-colors">
                    <div>
                      <p className="font-bold text-slate-900">{t.ticketNumber} - {t.subject}</p>
                      <p className="text-slate-500">{t.productName}</p>
                    </div>
                    <span className="text-blue-600 font-bold uppercase bg-blue-50 px-2.5 py-1 rounded-lg border border-blue-100">{t.status}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* AFFILIATES & PAYOUTS TAB */}
        {activeAdminTab === 'affiliates' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-6">
            <div className="flex justify-between items-center border-b border-slate-100 pb-3">
              <div>
                <h2 className="text-base font-bold text-slate-900">Affiliate Marketing & Commission Management</h2>
                <p className="text-slate-500 text-xs">Track affiliate conversion links, set global commission rates, and review payouts.</p>
              </div>

              <span className="bg-emerald-50 text-emerald-800 text-xs font-bold px-3 py-1 rounded-full border border-emerald-200">
                Default Commission: 15%
              </span>
            </div>

            <div className="space-y-4">
              {users.filter(u => u.roleId === 'affiliate' || u.affiliateCode).map((aff) => (
                <div key={aff.id} className="p-4 bg-slate-50 rounded-2xl border border-slate-200 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
                  <div>
                    <div className="flex items-center gap-2">
                      <span className="font-extrabold text-slate-900">{aff.name}</span>
                      <span className="bg-blue-100 text-blue-800 text-[10px] font-bold px-2 py-0.5 rounded font-mono">
                        Ref Code: {aff.affiliateCode || 'N/A'}
                      </span>
                    </div>
                    <p className="text-slate-500 text-[11px] mt-0.5">{aff.email} • Rate: {aff.commissionRate || 15}%</p>
                  </div>

                  <div className="flex items-center gap-4">
                    <div>
                      <span className="text-[10px] text-slate-400 block uppercase">Total Commissions</span>
                      <span className="font-black text-emerald-600 text-sm">${aff.totalEarned ? aff.totalEarned.toFixed(2) : '0.00'}</span>
                    </div>

                    <button
                      onClick={() => handleOpenEditUser(aff)}
                      className="bg-white hover:bg-slate-100 text-slate-800 border border-slate-200 px-3 py-1.5 rounded-xl font-bold text-xs"
                    >
                      Update Rate
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* SYSTEM HEALTH TAB */}
        {activeAdminTab === 'system' && (
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-xs space-y-4">
            <h2 className="text-base font-bold text-slate-900 border-b border-slate-100 pb-3">System Architecture & Server Diagnostic Log</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 font-medium">PHP Engine Version:</span>
                <p className="font-mono font-bold text-emerald-700">PHP 8.3.8 (OPcache Enabled)</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 font-medium">Database Connection:</span>
                <p className="font-mono font-bold text-blue-700">PDO MySQL Prepared Statements</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 font-medium">RBAC Security Guard:</span>
                <p className="font-mono font-bold text-indigo-700">Strict Permission Matrix Enforcement</p>
              </div>
              <div className="p-4 bg-slate-50 rounded-xl border border-slate-200 space-y-1">
                <span className="text-slate-500 font-medium">Active Session State:</span>
                <p className="font-mono font-bold text-slate-900">Encrypted LocalStorage Persistence</p>
              </div>
            </div>
          </div>
        )}

        {/* CREATE / EDIT ROLE MODAL */}
        {isCreatingRole && (
          <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white text-slate-900 rounded-3xl p-6 max-w-2xl w-full space-y-4 border border-slate-200 shadow-2xl my-8">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-indigo-600" />
                  {editingRole ? `Edit Role: ${editingRole.name}` : 'Create New Custom System Role'}
                </h3>
                <button onClick={() => setIsCreatingRole(false)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveRoleSubmit} className="space-y-4">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Role Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Support Desk Manager, Content Editor, Financial Auditor..."
                    value={roleFormName}
                    onChange={(e) => setRoleFormName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 text-xs focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Description</label>
                  <input
                    type="text"
                    placeholder="Describe role responsibilities and boundaries..."
                    value={roleFormDesc}
                    onChange={(e) => setRoleFormDesc(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 text-xs focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-2">Select Granted Permissions ({roleFormPermissions.length}):</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 max-h-64 overflow-y-auto p-2 bg-slate-50 rounded-2xl border border-slate-200">
                    {ALL_PERMISSIONS.map((perm) => {
                      const isChecked = roleFormPermissions.includes(perm.key);
                      return (
                        <div
                          key={perm.key}
                          onClick={() => togglePermissionInForm(perm.key)}
                          className={`p-2.5 rounded-xl border cursor-pointer transition-all flex items-start gap-2.5 ${
                            isChecked
                              ? 'bg-indigo-50 border-indigo-300 text-indigo-950 shadow-2xs'
                              : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                          }`}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            onChange={() => {}} // handled by div click
                            className="mt-0.5 rounded text-indigo-600 focus:ring-indigo-500"
                          />
                          <div>
                            <span className="font-bold text-xs block">{perm.label}</span>
                            <span className="text-[10px] opacity-75 block">{perm.description}</span>
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCreatingRole(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl transition-colors text-xs"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl shadow-md transition-colors text-xs"
                  >
                    Save Role Definition
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* CREATE / EDIT USER MODAL */}
        {isCreatingUser && (
          <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 backdrop-blur-xs overflow-y-auto">
            <div className="bg-white text-slate-900 rounded-3xl p-6 max-w-lg w-full space-y-4 border border-slate-200 shadow-2xl my-8">
              <div className="flex justify-between items-center border-b border-slate-100 pb-3">
                <h3 className="text-base font-extrabold text-slate-900 flex items-center gap-2">
                  <User className="w-5 h-5 text-blue-600" />
                  {editingUser ? `Edit Account: ${editingUser.name}` : 'Create New User Account'}
                </h3>
                <button onClick={() => setIsCreatingUser(false)} className="text-slate-400 hover:text-slate-700">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSaveUserSubmit} className="space-y-3 text-xs">
                <div>
                  <label className="text-slate-700 font-bold block mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. John Doe"
                    value={userFormName}
                    onChange={(e) => setUserFormName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="user@example.com"
                    value={userFormEmail}
                    onChange={(e) => setUserFormEmail(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Assigned Role</label>
                    <select
                      value={userFormRoleId}
                      onChange={(e) => setUserFormRoleId(e.target.value)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                    >
                      {roles.map(r => (
                        <option key={r.id} value={r.id}>{r.name}</option>
                      ))}
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-700 font-bold block mb-1">Account Status</label>
                    <select
                      value={userFormStatus}
                      onChange={(e) => setUserFormStatus(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                    >
                      <option value="active">Active</option>
                      <option value="suspended">Suspended</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 font-bold block mb-1">Company / Organization</label>
                  <input
                    type="text"
                    placeholder="Optional company name..."
                    value={userFormCompany}
                    onChange={(e) => setUserFormCompany(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                {userFormRoleId === 'affiliate' && (
                  <div className="grid grid-cols-2 gap-3 p-3 bg-blue-50/60 rounded-xl border border-blue-100">
                    <div>
                      <label className="text-blue-900 font-bold block mb-1">Affiliate Code</label>
                      <input
                        type="text"
                        placeholder="e.g. MARK2026"
                        value={userFormAffiliateCode}
                        onChange={(e) => setUserFormAffiliateCode(e.target.value)}
                        className="w-full bg-white border border-blue-200 rounded-xl p-2 text-slate-900 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="text-blue-900 font-bold block mb-1">Commission Rate (%)</label>
                      <input
                        type="number"
                        value={userFormCommission}
                        onChange={(e) => setUserFormCommission(Number(e.target.value))}
                        className="w-full bg-white border border-blue-200 rounded-xl p-2 text-slate-900 focus:outline-none"
                      />
                    </div>
                  </div>
                )}

                <div className="flex justify-end gap-2 pt-3 border-t border-slate-100">
                  <button
                    type="button"
                    onClick={() => setIsCreatingUser(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-bold rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-md transition-colors"
                  >
                    Save User Account
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}

        {/* CREATE PRODUCT MODAL */}
        {isCreatingProduct && (
          <div className="fixed inset-0 bg-slate-900/60 flex items-center justify-center p-4 z-50 backdrop-blur-xs">
            <div className="bg-white text-slate-900 rounded-3xl p-6 max-w-lg w-full space-y-4 border border-slate-200 shadow-2xl">
              <h3 className="text-base font-bold text-slate-900">Publish New Digital Item</h3>
              <form onSubmit={handleCreateProductSubmit} className="space-y-3">
                <div>
                  <label className="text-slate-700 font-medium block mb-1">Product Title *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. LaraInvoice Pro - Automated Billing Engine"
                    value={newProductName}
                    onChange={(e) => setNewProductName(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Category</label>
                    <select
                      value={newProductCategory}
                      onChange={(e) => setNewProductCategory(e.target.value as any)}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                    >
                      <option value="php-scripts">PHP Scripts</option>
                      <option value="wordpress-plugins">WP Plugins</option>
                      <option value="wordpress-themes">WP Themes</option>
                      <option value="prestashop-modules">PrestaShop</option>
                      <option value="website-templates">HTML Templates</option>
                      <option value="developer-tools">Developer Tools</option>
                    </select>
                  </div>

                  <div>
                    <label className="text-slate-700 font-medium block mb-1">Base Price ($ USD)</label>
                    <input
                      type="number"
                      required
                      value={newProductPrice}
                      onChange={(e) => setNewProductPrice(Number(e.target.value))}
                      className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-slate-700 font-medium block mb-1">Tagline</label>
                  <input
                    type="text"
                    placeholder="Short description..."
                    value={newProductTagline}
                    onChange={(e) => setNewProductTagline(e.target.value)}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl p-2.5 text-slate-900 focus:bg-white focus:outline-none"
                  />
                </div>

                <div className="flex justify-end gap-2 pt-2">
                  <button
                    type="button"
                    onClick={() => setIsCreatingProduct(false)}
                    className="px-4 py-2 bg-slate-100 text-slate-700 hover:bg-slate-200 font-semibold rounded-xl transition-colors"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white font-bold rounded-xl shadow-xs transition-colors"
                  >
                    Publish Product
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
