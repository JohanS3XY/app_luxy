import { Heart, Compass, PlusCircle, MessageSquare, User, Map } from 'lucide-react';

interface BottomNavProps {
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function BottomNav({ activeTab, onTabChange }: BottomNavProps) {
  const tabs = [
    { id: 'inspo', label: 'Inspo', icon: Heart },
    { id: 'map', label: 'Mapa', icon: Map },
    { id: 'create', label: 'Create', icon: PlusCircle },
    { id: 'messages', label: 'Messages', icon: MessageSquare },
    { id: 'profile', label: 'Profile', icon: User },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-[1000]">
      <div className="mx-4 mb-4 bg-white/90 backdrop-blur-md rounded-3xl shadow-lg">
        <div className="flex items-center justify-around px-2 py-3">
          {tabs.map((tab) => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            const isCreate = tab.id === 'create';

            return (
              <button
                key={tab.id}
                onClick={() => onTabChange(tab.id)}
                className={`flex flex-col items-center gap-1 px-4 py-2 rounded-2xl transition-all ${
                  isCreate
                    ? 'scale-110'
                    : ''
                }`}
              >
                <div className={`${
                  isCreate
                    ? 'bg-gradient-to-r from-purple-500 via-amber-500 to-yellow-500 p-2 rounded-full'
                    : ''
                }`}>
                  <Icon
                    className={`w-6 h-6 transition-colors ${
                      isCreate
                        ? 'text-white'
                        : isActive
                        ? 'text-purple-600'
                        : 'text-gray-500'
                    }`}
                  />
                </div>
                <span
                  className={`text-xs transition-colors ${
                    isActive && !isCreate ? 'text-purple-600' : 'text-gray-500'
                  } ${isCreate ? 'text-transparent' : ''}`}
                >
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}