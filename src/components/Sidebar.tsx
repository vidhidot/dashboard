import React from 'react';
import { Search, TrendingUp, TrendingDown, Users, CreditCard, FileText, Settings, LayoutGrid, Receipt } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { motion } from 'framer-motion';
export const Sidebar: React.FC = () => {
  const quickMenuItems = [{
    icon: Users,
    label: 'Users'
  }, {
    icon: CreditCard,
    label: 'Cards'
  }, {
    icon: FileText,
    label: 'Files'
  }, {
    icon: Receipt,
    label: 'Receipt'
  }, {
    icon: Settings,
    label: 'Settings'
  }, {
    icon: LayoutGrid,
    label: 'Grid'
  }];
  return <aside className="w-64 bg-card/80 backdrop-blur-xl border-r border-border/50 h-screen sticky top-0 flex flex-col">
      {/* Logo */}
      <div className="p-6 border-b border-border/50">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-primary flex items-center justify-center">
            <span className="text-white font-bold text-sm">T</span>
          </div>
          <span className="font-bold text-lg text-foreground">John Doe  </span>
        </div>
      </div>

      {/* Search */}
      <div className="p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search" className="pl-10 bg-muted/50 border-0 rounded-2xl" />
        </div>
      </div>

      {/* Stats */}
      <div className="px-6 space-y-4">
        <div className="flex items-center gap-3 p-3 rounded-2xl bg-success/10">
          <div className="w-8 h-8 rounded-full bg-success/20 flex items-center justify-center">
            <TrendingUp className="h-4 w-4 text-success" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Income</p>
            <p className="text-lg font-bold text-foreground">+$3,498.21</p>
          </div>
        </div>

        <div className="flex items-center gap-3 p-3 rounded-2xl bg-critical/10">
          <div className="w-8 h-8 rounded-full bg-critical/20 flex items-center justify-center">
            <TrendingDown className="h-4 w-4 text-critical" />
          </div>
          <div>
            <p className="text-xs text-muted-foreground">Expense</p>
            <p className="text-lg font-bold text-foreground">-$123.38</p>
          </div>
        </div>
      </div>

      {/* Quick Menu */}
      <div className="px-6 mt-8">
        <h3 className="text-sm font-semibold text-muted-foreground mb-4">Quick menu</h3>
        <div className="grid grid-cols-3 gap-3">
          {quickMenuItems.map((item, index) => <motion.button key={item.label} initial={{
          opacity: 0,
          scale: 0.8
        }} animate={{
          opacity: 1,
          scale: 1
        }} transition={{
          delay: index * 0.05
        }} className="aspect-square rounded-2xl bg-card hover:bg-muted/50 border border-border/50 flex items-center justify-center group transition-all duration-200 hover:shadow-soft">
              <item.icon className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
            </motion.button>)}
        </div>
      </div>
    </aside>;
};