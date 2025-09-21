'use client';

import { cn } from '@/lib/utils';

interface SidebarProps {
  className?: string;
}

export const Sidebar = ({ className }: SidebarProps) => {
  return (
    <div className={cn('bg-white border-r h-full flex flex-col', className)}>
      {/* Header */}
      <div className="border-b p-4">
        <h2 className="text-lg font-semibold text-gray-900">My Itineraries</h2>
      </div>

      {/* Itineraries List */}
      <div className="flex-1 overflow-y-auto p-4">
        <div className="space-y-3">
          <div className="bg-gray-50 hover:bg-gray-100 rounded-lg p-4 cursor-pointer transition-colors">
            <h3 className="font-medium text-gray-900 mb-1">Japan</h3>
            <p className="text-sm text-gray-600">6n/7d</p>
          </div>
        </div>
      </div>
    </div>
  );
};
