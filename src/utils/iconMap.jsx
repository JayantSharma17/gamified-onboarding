import React from 'react';
import {
  LuRocket, LuCloud, LuBot, LuBookOpen, LuTarget, LuZap, LuGlobe,
  LuLightbulb, LuHandshake, LuStar, LuShield, LuLaptop, LuLock,
  LuSmartphone, LuChartBar, LuTrophy, LuMicroscope, LuBrain, LuCrown,
  LuCheck, LuCircleCheck, LuFlame, LuGamepad2, LuArrowRight,
  LuRotateCcw, LuSparkles, LuHeart, LuTimer, LuPuzzle, LuMedal,
  LuScrollText, LuBuilding2, LuAward, LuGripVertical
} from 'react-icons/lu';

const iconMap = {
  rocket: LuRocket,
  cloud: LuCloud,
  bot: LuBot,
  books: LuBookOpen,
  target: LuTarget,
  zap: LuZap,
  globe: LuGlobe,
  lightbulb: LuLightbulb,
  handshake: LuHandshake,
  star: LuStar,
  shield: LuShield,
  laptop: LuLaptop,
  lock: LuLock,
  smartphone: LuSmartphone,
  chart: LuChartBar,
  trophy: LuTrophy,
  microscope: LuMicroscope,
  brain: LuBrain,
  crown: LuCrown,
  check: LuCheck,
  checkCircle: LuCircleCheck,
  flame: LuFlame,
  gamepad: LuGamepad2,
  arrowRight: LuArrowRight,
  rotateCcw: LuRotateCcw,
  sparkles: LuSparkles,
  heart: LuHeart,
  timer: LuTimer,
  puzzle: LuPuzzle,
  medal: LuMedal,
  scroll: LuScrollText,
  building: LuBuilding2,
  award: LuAward,
  grip: LuGripVertical,
};

export const Icon = ({ name, size = 20, ...props }) => {
  const IconComponent = iconMap[name];
  if (!IconComponent) return null;
  return <IconComponent size={size} {...props} />;
};

export default iconMap;
