import React, { useState } from 'react';
import { 
  CreatorHubHeader 
} from './creatorHub/CreatorHubHeader';
import { 
  CreatorSidebar 
} from './creatorHub/CreatorSidebar';
import { 
  CreatorHeroBanner 
} from './creatorHub/CreatorHeroBanner';
import { 
  QuickCreateCards 
} from './creatorHub/QuickCreateCards';
import { 
  ContentOverviewStats 
} from './creatorHub/ContentOverviewStats';
import { 
  RecentContentSection 
} from './creatorHub/RecentContentSection';
import { 
  AnalyticsPreviewCard 
} from './creatorHub/AnalyticsPreviewCard';
import { 
  EarningsPreviewCard 
} from './creatorHub/EarningsPreviewCard';
import { 
  CreatorProfileCard 
} from './creatorHub/CreatorProfileCard';
import { 
  FeaturedCreatorsSection 
} from './creatorHub/FeaturedCreatorsSection';
import { 
  CreateContentModal 
} from './creatorHub/CreateContentModal';
import { 
  UploadContentModal 
} from './creatorHub/UploadContentModal';
import { 
  EarningsDetailModal 
} from './creatorHub/EarningsDetailModal';
import { 
  ContentDetailModal 
} from './creatorHub/ContentDetailModal';
import { 
  EditProfileModal 
} from './creatorHub/EditProfileModal';
import { 
  NotificationsPopover 
} from './creatorHub/NotificationsPopover';
import { 
  SettingsModal 
} from './creatorHub/SettingsModal';

// Dedicated Workspaces
import { CreateContentWorkspace } from './creatorHub/workspaces/CreateContentWorkspace';
import { UploadContentWorkspace } from './creatorHub/workspaces/UploadContentWorkspace';
import { MyContentWorkspace } from './creatorHub/workspaces/MyContentWorkspace';
import { DraftsWorkspace } from './creatorHub/workspaces/DraftsWorkspace';
import { PublishedWorkspace } from './creatorHub/workspaces/PublishedWorkspace';
import { AnalyticsWorkspace } from './creatorHub/workspaces/AnalyticsWorkspace';
import { EarningsWorkspace } from './creatorHub/workspaces/EarningsWorkspace';
import { ProfileWorkspace } from './creatorHub/workspaces/ProfileWorkspace';
import { SettingsWorkspace } from './creatorHub/workspaces/SettingsWorkspace';

import { 
  CreatorHubTab, 
  CreatorProfile, 
  CreatorItem, 
  CreatorStatMetric, 
  CreatorNotification 
} from '../types/creatorHub';
import { 
  CURRENT_CREATOR_PROFILE, 
  CREATOR_STATS_METRICS, 
  RECENT_CREATOR_ITEMS, 
  CREATOR_NOTIFICATIONS 
} from '../data/creatorHubData';

interface CreatorHubViewProps {
  onOpenApplyModal?: () => void;
}

export const CreatorHubView: React.FC<CreatorHubViewProps> = ({ onOpenApplyModal }) => {
  const [activeTab, setActiveTab] = useState<CreatorHubTab>('dashboard');
  const [profile, setProfile] = useState<CreatorProfile>(CURRENT_CREATOR_PROFILE);
  const [items, setItems] = useState<CreatorItem[]>(RECENT_CREATOR_ITEMS);
  const [stats, setStats] = useState<CreatorStatMetric[]>(CREATOR_STATS_METRICS);
  const [notifications, setNotifications] = useState<CreatorNotification[]>(CREATOR_NOTIFICATIONS);

  // Modal & Drawer visibility states
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);
  const [createModalInitialType, setCreateModalInitialType] = useState<'article' | 'image' | 'video' | 'audio'>('article');
  const [isUploadModalOpen, setIsUploadModalOpen] = useState(false);
  const [isEarningsModalOpen, setIsEarningsModalOpen] = useState(false);
  const [isEditProfileModalOpen, setIsEditProfileModalOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isSettingsOpen, setIsSettingsOpen] = useState(false);
  const [viewingItem, setViewingItem] = useState<CreatorItem | null>(null);

  // Computed counts
  const draftsCount = items.filter(i => i.status === 'Draft' || i.status === 'Under Review').length;
  const publishedCount = items.filter(i => i.status === 'Published').length;
  const unreadNotificationsCount = notifications.filter(n => !n.isRead).length;

  // Handlers
  const handleAddNewContent = (newItem: CreatorItem) => {
    setItems(prev => [newItem, ...prev]);
    // update stats
    setStats(prev => prev.map(s => {
      if (s.id === 'stat-total-content') {
        const next = s.rawNumeric + 1;
        return { ...s, rawNumeric: next, value: String(next) };
      }
      if (s.id === 'stat-published' && newItem.status === 'Published') {
        const next = s.rawNumeric + 1;
        return { ...s, rawNumeric: next, value: String(next) };
      }
      if (s.id === 'stat-drafts' && newItem.status !== 'Published') {
        const next = s.rawNumeric + 1;
        return { ...s, rawNumeric: next, value: String(next) };
      }
      return s;
    }));
  };

  const handleUpdateItemStatus = (id: string, newStatus: 'Draft' | 'Under Review' | 'Published') => {
    setItems(prev => prev.map(item => {
      if (item.id === id) {
        return {
          ...item,
          status: newStatus,
          publishedDate: newStatus === 'Published' && item.publishedDate === 'Draft' ? 'Just now' : item.publishedDate
        };
      }
      return item;
    }));
  };

  const handleDeleteItem = (id: string) => {
    setItems(prev => prev.filter(i => i.id !== id));
  };

  const handleEditItem = (item: CreatorItem) => {
    setCreateModalInitialType(item.type === 'AI Video' ? 'video' : item.type === 'AI Audio Brief' ? 'audio' : 'article');
    setIsCreateModalOpen(true);
  };

  const handleQuickCreate = (type: 'article' | 'image' | 'video' | 'audio') => {
    setCreateModalInitialType(type);
    setIsCreateModalOpen(true);
  };

  const handleMarkAllNotificationsRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, isRead: true })));
  };

  return (
    <div className="min-h-screen bg-[#070e1b] text-slate-100 flex flex-col font-sans selection:bg-amber-400 selection:text-slate-950">
      
      {/* 1. Creator Hub Header */}
      <CreatorHubHeader
        profile={profile}
        notifications={notifications}
        unreadCount={unreadNotificationsCount}
        onOpenSettings={() => setActiveTab('settings')}
        onOpenProfile={() => setActiveTab('profile')}
        onToggleMobileSidebar={() => setIsMobileSidebarOpen(prev => !prev)}
        isMobileSidebarOpen={isMobileSidebarOpen}
        onOpenNotifications={() => setIsNotificationsOpen(true)}
      />

      {/* Main Workspace Layout (Sidebar + Content Stage) */}
      <div className="flex-1 flex w-full max-w-7xl mx-auto">
        
        {/* 2. Left Sidebar */}
        <CreatorSidebar
          activeTab={activeTab}
          onSelectTab={setActiveTab}
          profile={profile}
          draftsCount={draftsCount}
          publishedCount={publishedCount}
          onOpenCreateModal={() => {
            setActiveTab('create');
          }}
          onOpenUploadModal={() => setActiveTab('upload')}
          isMobileOpen={isMobileSidebarOpen}
          onCloseMobile={() => setIsMobileSidebarOpen(false)}
        />

        {/* Dynamic Main Workspace Container */}
        <main className="flex-1 min-w-0 p-4 sm:p-6 lg:p-8 space-y-8 lg:space-y-10 overflow-x-hidden">
          
          {/* 1. DASHBOARD TAB */}
          {activeTab === 'dashboard' && (
            <>
              {/* 3. Welcome / Creator Hero Banner */}
              <CreatorHeroBanner
                profile={profile}
                onOpenCreateModal={() => setActiveTab('create')}
                onOpenUploadModal={() => setActiveTab('upload')}
              />

              {/* 4. Quick Create Cards */}
              <QuickCreateCards
                onSelectQuickCreate={handleQuickCreate}
              />

              {/* 5. Content Overview Stats */}
              <ContentOverviewStats
                stats={stats}
              />

              {/* Two-Column Grid: Analytics Preview & Earnings Preview */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                
                {/* 7. Analytics Preview (7 Cols) */}
                <div className="lg:col-span-7">
                  <AnalyticsPreviewCard />
                </div>

                {/* 8. Earnings Preview & 9. Creator Profile Card (5 Cols) */}
                <div className="lg:col-span-5 space-y-6">
                  <EarningsPreviewCard
                    profile={profile}
                    onOpenEarningsModal={() => setActiveTab('earnings')}
                  />

                  <CreatorProfileCard
                    profile={profile}
                    onEditProfile={() => setActiveTab('profile')}
                  />
                </div>

              </div>

              {/* 6. Recent Content Section */}
              <RecentContentSection
                items={items}
                onViewItem={(item) => setViewingItem(item)}
                onEditItem={handleEditItem}
                onDeleteItem={handleDeleteItem}
                onOpenCreateModal={() => setActiveTab('create')}
              />

              {/* 10. Creator Discovery / Featured Creators */}
              <FeaturedCreatorsSection />
            </>
          )}

          {/* 2. CREATE CONTENT TAB */}
          {activeTab === 'create' && (
            <CreateContentWorkspace
              onSaveContent={(newItem) => {
                handleAddNewContent(newItem);
                setActiveTab(newItem.status === 'Published' ? 'published' : 'drafts');
              }}
              onSelectTab={setActiveTab}
            />
          )}

          {/* 3. UPLOAD CONTENT TAB */}
          {activeTab === 'upload' && (
            <UploadContentWorkspace
              onUploadSuccess={(newItem) => {
                handleAddNewContent(newItem);
                setActiveTab(newItem.status === 'Published' ? 'published' : 'drafts');
              }}
              onSelectTab={setActiveTab}
            />
          )}

          {/* 4. MY CONTENT TAB */}
          {activeTab === 'my-content' && (
            <MyContentWorkspace
              items={items}
              onViewItem={(item) => setViewingItem(item)}
              onEditItem={handleEditItem}
              onDeleteItem={handleDeleteItem}
              onUpdateStatus={handleUpdateItemStatus}
              onSelectTab={setActiveTab}
              onOpenCreateModal={() => setActiveTab('create')}
              onOpenUploadModal={() => setActiveTab('upload')}
            />
          )}

          {/* 5. DRAFTS TAB */}
          {activeTab === 'drafts' && (
            <DraftsWorkspace
              items={items}
              onViewItem={(item) => setViewingItem(item)}
              onEditItem={handleEditItem}
              onDeleteItem={handleDeleteItem}
              onUpdateStatus={handleUpdateItemStatus}
              onSelectTab={setActiveTab}
              onOpenCreateModal={() => setActiveTab('create')}
            />
          )}

          {/* 6. PUBLISHED TAB */}
          {activeTab === 'published' && (
            <PublishedWorkspace
              items={items}
              onViewItem={(item) => setViewingItem(item)}
              onEditItem={handleEditItem}
              onDeleteItem={handleDeleteItem}
              onSelectTab={setActiveTab}
              onOpenCreateModal={() => setActiveTab('create')}
            />
          )}

          {/* 7. ANALYTICS TAB */}
          {activeTab === 'analytics' && (
            <AnalyticsWorkspace
              stats={stats}
              items={items}
              onSelectTab={setActiveTab}
              onViewItem={(item) => setViewingItem(item)}
            />
          )}

          {/* 8. EARNINGS TAB */}
          {activeTab === 'earnings' && (
            <EarningsWorkspace
              profile={profile}
              onSelectTab={setActiveTab}
              onOpenEarningsModal={() => setIsEarningsModalOpen(true)}
            />
          )}

          {/* 9. PROFILE TAB */}
          {activeTab === 'profile' && (
            <ProfileWorkspace
              profile={profile}
              items={items}
              onSelectTab={setActiveTab}
              onEditProfile={() => setIsEditProfileModalOpen(true)}
              onViewItem={(item) => setViewingItem(item)}
            />
          )}

          {/* 10. SETTINGS TAB */}
          {activeTab === 'settings' && (
            <SettingsWorkspace
              profile={profile}
              onSelectTab={setActiveTab}
              onUpdateProfile={(updated) => setProfile(updated)}
            />
          )}

        </main>

      </div>

      {/* Global Interactive Modals & Drawers */}
      <CreateContentModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onSaveContent={handleAddNewContent}
        initialType={createModalInitialType}
      />

      <UploadContentModal
        isOpen={isUploadModalOpen}
        onClose={() => setIsUploadModalOpen(false)}
        onUploadSuccess={handleAddNewContent}
      />

      <EarningsDetailModal
        isOpen={isEarningsModalOpen}
        onClose={() => setIsEarningsModalOpen(false)}
        profile={profile}
      />

      <ContentDetailModal
        item={viewingItem}
        onClose={() => setViewingItem(null)}
        onEdit={handleEditItem}
      />

      <EditProfileModal
        isOpen={isEditProfileModalOpen}
        onClose={() => setIsEditProfileModalOpen(false)}
        profile={profile}
        onSaveProfile={(updated) => setProfile(updated)}
      />

      <NotificationsPopover
        isOpen={isNotificationsOpen}
        onClose={() => setIsNotificationsOpen(false)}
        notifications={notifications}
        onMarkAllAsRead={handleMarkAllNotificationsRead}
      />

      <SettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        profile={profile}
      />

    </div>
  );
};
