import { useState } from 'react';
import { motion } from 'motion/react';
import { 
  LayoutDashboard, Armchair, MapPin, Clock, DollarSign, FileText, 
  Users, Brain, BarChart3, Bell, Settings, LogOut, Menu, X 
} from 'lucide-react';
import { Button } from '@/app/components/ui/button';
import FloatingParticles from '@/app/components/FloatingParticles';
import NotificationPanel from '@/app/components/NotificationPanel';
import AdminOverview from '@/app/components/admin/AdminOverview';
import SeatsManagement from '@/app/components/admin/SeatsManagement';
import ZonesManagement from '@/app/components/admin/ZonesManagement';
import TimeSlotsManagement from '@/app/components/admin/TimeSlotsManagement';
import PricingManagement from '@/app/components/admin/PricingManagement';
import PoliciesManagement from '@/app/components/admin/PoliciesManagement';
import ManagersView from '@/app/components/admin/ManagersView';
import AIIntelligence from '@/app/components/admin/AIIntelligence';
import ReportsAnalytics from '@/app/components/admin/ReportsAnalytics';
import NotificationsManagement from '@/app/components/admin/NotificationsManagement';
import SystemSettings from '@/app/components/admin/SystemSettings';

interface AdminDashboardProps {
  user: any;
  onLogout: () => void;
}

type AdminSection = 
  | 'overview'
  | 'seats'
  | 'zones'
  | 'timeSlots'
  | 'pricing'
  | 'policies'
  | 'managers'
  | 'ai'
  | 'reports'
  | 'notifications'
  | 'settings';

export default function AdminDashboard({ user, onLogout }: AdminDashboardProps) {
  const [currentSection, setCurrentSection] = useState<AdminSection>('overview');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const menuItems = [
    { id: 'overview', label: 'Dashboard Overview', icon: LayoutDashboard },
    { id: 'seats', label: 'Seats', icon: Armchair },
    { id: 'zones', label: 'Zones', icon: MapPin },
    { id: 'timeSlots', label: 'Time Slots', icon: Clock },
    { id: 'pricing', label: 'Pricing', icon: DollarSign },
    { id: 'policies', label: 'Policies', icon: FileText },
    { id: 'managers', label: 'Managers', icon: Users },
    { id: 'ai', label: 'AI & Intelligence', icon: Brain },
    { id: 'reports', label: 'Reports & Analytics', icon: BarChart3 },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'settings', label: 'System Settings', icon: Settings },
  ];

  const renderSection = () => {
    switch (currentSection) {
      case 'overview':
        return <AdminOverview />;
      case 'seats':
        return <SeatsManagement />;
      case 'zones':
        return <ZonesManagement />;
      case 'timeSlots':
        return <TimeSlotsManagement />;
      case 'pricing':
        return <PricingManagement />;
      case 'policies':
        return <PoliciesManagement />;
      case 'managers':
        return <ManagersView />;
      case 'ai':
        return <AIIntelligence />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'notifications':
        return <NotificationsManagement />;
      case 'settings':
        return <SystemSettings />;
      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="size-full relative overflow-hidden bg-gradient-to-br from-blue-900 via-purple-900 to-indigo-900">
      <FloatingParticles />
      
      {/* Top Navigation */}
      <div className="relative z-20 bg-white/10 backdrop-blur-md border-b border-white/20">
        <div className="flex items-center justify-between px-4 py-3">
          <div className="flex items-center gap-4">
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="text-white hover:bg-white/10 p-2 rounded-lg transition-colors"
            >
              {sidebarOpen ? <X className="size-6" /> : <Menu className="size-6" />}
            </button>
            <h1 className="text-xl font-bold text-white">Blu-Reserve Admin</h1>
          </div>
          
          <div className="flex items-center gap-4">
            <NotificationPanel />
            <div className="hidden md:flex items-center gap-2 text-white">
              <div className="text-right">
                <p className="text-sm font-medium">{user.email}</p>
                <p className="text-xs text-white/70">Administrator</p>
              </div>
            </div>
            <Button
              onClick={onLogout}
              variant="ghost"
              size="sm"
              className="text-white hover:bg-white/10"
            >
              <LogOut className="size-5" />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex h-[calc(100%-64px)]">
        {/* Sidebar */}
        <motion.div
          initial={false}
          animate={{ x: sidebarOpen ? 0 : -280 }}
          className="fixed z-30 w-70 bg-white/10 backdrop-blur-md border-r border-white/20 h-full lg:translate-x-0 overflow-y-auto"
        >
          <nav className="p-4 space-y-1">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => {
                  setCurrentSection(item.id as AdminSection);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                  currentSection === item.id
                    ? 'bg-white/20 text-white shadow-lg'
                    : 'text-white/70 hover:bg-white/10 hover:text-white'
                }`}
              >
                <item.icon className="size-5" />
                <span className="text-sm font-medium">{item.label}</span>
              </button>
            ))}
          </nav>
        </motion.div>

        {/* Main Content */}
        <div className="flex-1 overflow-auto p-6">
          <motion.div
            key={currentSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
          >
            {renderSection()}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
