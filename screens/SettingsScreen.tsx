import React from 'react';
import { motion } from 'motion/react';
import { Button } from '../components/ui/button';
import logoImage from 'figma:asset/20fb64f75dcf0a4510cf18872ad577c998f0e05c.png';

interface SettingsScreenProps {
  glassCard: string;
}

export function SettingsScreen({ glassCard }: SettingsScreenProps) {
  return (
    <div>
      {/* Header with Logo */}
      <div className="flex items-center space-x-3 mb-6 px-2">
        <img 
          src={logoImage} 
          alt="Fun-In Logo" 
          className="h-8 w-auto"
        />
        <div>
          <h1 className="font-semibold text-gray-800">設定</h1>
          <p className="text-sm text-gray-600">アカウントとアプリの設定</p>
        </div>
      </div>

      <div className="space-y-4">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className={`${glassCard} rounded-2xl p-6`}
        >
          <h3 className="font-semibold text-gray-800 mb-4">Account Settings</h3>
          <div className="space-y-3">
            <Button variant="ghost" className="w-full justify-start text-gray-600">
              Profile Management
            </Button>
            <Button variant="ghost" className="w-full justify-start text-gray-600">
              Partner Management
            </Button>
            <Button variant="ghost" className="w-full justify-start text-gray-600">
              Notification Preferences
            </Button>
          </div>
        </motion.div>
      </div>
    </div>
  );
}