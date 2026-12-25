import React from 'react';
import {
  Sparkles,
  Heart,
  Hand,
  HelpCircle,
  Utensils,
  ShoppingBag,
  Receipt,
  Flame,
  UserCheck,
  Clock,
  MapPin,
  MessageCircle,
  Star,
  Lightbulb,
  Briefcase,
  Trophy,
  Check,
  Lock
} from 'lucide-react';

const ICON_MAP = {
  wave: Hand,
  heart: Heart,
  bow: Sparkles,
  help: HelpCircle,
  ramen: Utensils,
  bag: ShoppingBag,
  receipt: Receipt,
  noSpicy: Flame,
  badge: UserCheck,
  clock: Clock,
  map: MapPin,
  chat: MessageCircle,
  spark: Sparkles,
  star: Star,
  bulb: Lightbulb,
  briefcase: Briefcase,
  trophy: Trophy
};

export function PathNodeIcon({ icon = 'star', status = 'active' }) {
  if (status === 'completed') {
    return <Check className="w-7 h-7 stroke-[3.5] text-white" />;
  }
  if (status === 'locked') {
    return <Lock className="w-6 h-6 stroke-[2.5] text-[#9CA3AF]" />;
  }
  const Icon = ICON_MAP[icon] || Star;
  return <Icon className="w-7 h-7 stroke-[2.5] text-white" />;
}
