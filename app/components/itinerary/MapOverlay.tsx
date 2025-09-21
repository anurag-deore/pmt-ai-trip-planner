'use client';

import { X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { 
  Drawer,
  DrawerContent,
  DrawerHeader,
  DrawerTitle,
  DrawerClose
} from '@/components/ui/drawer';
import { MapComponent } from './MapComponent';

interface MapOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const MapOverlay = ({ isOpen, onClose }: MapOverlayProps) => {
  return (
    <Drawer open={isOpen} onOpenChange={onClose} direction="right">
      <DrawerContent className="fixed right-0 top-0 bottom-0 w-full max-w-2xl h-screen rounded-none border-l">
        {/* Header */}
        <DrawerHeader className="flex items-center justify-between p-4 border-b bg-white">
          <DrawerTitle className="text-lg font-semibold text-gray-900">
            Trip Map (Will be replaced with GOOGLE MAPS)
          </DrawerTitle>
          <DrawerClose asChild>
            <Button
              variant="ghost"
              size="sm"
              className="hover:bg-gray-100"
            >
              <X className="w-5 h-5" />
            </Button>
          </DrawerClose>
        </DrawerHeader>
        
        {/* Map Content */}
        <div className="flex-1 w-full">
          <MapComponent className="h-full w-full" />
        </div>
      </DrawerContent>
    </Drawer>
  );
};
