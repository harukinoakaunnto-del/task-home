/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Pickaxe, 
  Home, 
  Package, 
  ArrowRightLeft, 
  CheckCircle2, 
  Clock,
  ChevronRight,
  Hammer,
  Plus,
  Trash2,
  Sparkles,
  Palette,
  Wrench,
  Info,
  LayoutGrid,
  ShoppingCart,
  Coins,
  DollarSign,
  Gift,
  TreeDeciduous,
  Box,
  BrickWall,
  Construction,
  Gem,
  Waves,
  Cloud,
  Mountain,
  FileText,
  Briefcase,
  CupSoda,
  Cpu,
  CircleDollarSign,
  Atom,
  Sun,
  Square,
  RectangleVertical,
  DoorClosed,
  Layout,
  Fence,
  Mail,
  Bed,
  Table,
  Sofa,
  Lamp,
  Library,
  Circle,
  Tv,
  Refrigerator,
  Monitor,
  Leaf,
  Flag,
  Trophy,
  Zap,
  LucideProps
} from 'lucide-react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, PerspectiveCamera, Environment, ContactShadows, Float } from '@react-three/drei';
import { MATERIALS, HOUSE_COMPONENTS, MaterialType, GameState, UserTask, HouseComponent } from './types';
import { House3D } from './components/House3D';

const ICON_MAP: Record<string, React.ComponentType<LucideProps>> = {
  TreeDeciduous,
  Box,
  Palette,
  BrickWall,
  Construction,
  Gem,
  Waves,
  Cloud,
  Hammer,
  Mountain,
  FileText,
  Briefcase,
  CupSoda,
  Cpu,
  CircleDollarSign,
  Atom,
  Sun,
  Square,
  RectangleVertical,
  DoorClosed,
  Home,
  Layout,
  Fence,
  Mail,
  Bed,
  Table,
  Sofa,
  Lamp,
  Library,
  Circle,
  Clock,
  Tv,
  Refrigerator,
  Monitor,
  Leaf,
  Flag,
  Trophy,
  Zap,
  Sparkles
};

const DynamicIcon = ({ name, className }: { name: string; className?: string }) => {
  const IconComponent = ICON_MAP[name] || Info;
  return <IconComponent className={className} />;
};

const INITIAL_STATE: GameState = {
  inventory: {
    wood_stick: 0,
    wood_plank: 0,
    paint: 0,
    brick: 0,
    steel: 0,
    glass: 0,
    cloth: 0,
    cotton: 0,
    iron: 0,
    stone: 0,
    paper: 0,
    leather: 0,
    plastic: 0,
    electronics: 0,
    diamond: 0,
    gold: 0,
    carbon_fiber: 0,
    solar_panel: 0,
    mirror: 0,
    battery: 0,
  },
  houses: [
    { id: '1', builtComponents: [], color: '#FFCCBC' },
    { id: '2', builtComponents: [], color: '#FFCCBC' },
    { id: '3', builtComponents: [], color: '#FFCCBC' },
  ],
  activeHouseIndex: 0,
  userTasks: [],
  completedTasksCount: 0,
  coins: 0,
};

type Tab = 'tasks' | 'materials' | 'shop' | 'home';

const HOUSE_COLORS = [
  { name: 'ピーチ', hex: '#FFCCBC' },
  { name: 'スカイ', hex: '#B3E5FC' },
  { name: 'ミント', hex: '#C8E6C9' },
  { name: 'レモン', hex: '#FFF9C4' },
  { name: 'ラベンダー', hex: '#E1BEE7' },
  { name: 'ローズ', hex: '#F8BBD0' },
  { name: 'ホワイト', hex: '#FFFFFF' },
  { name: 'モダン', hex: '#CFD8DC' },
];

export default function App() {
  const [state, setState] = useState<GameState>(() => {
    const saved = localStorage.getItem('house_game_state_v5');
    if (!saved) return INITIAL_STATE;
    
    try {
      const parsed = JSON.parse(saved);
      
      // Migration: If the old state doesn't have the 'houses' array, migrate it.
      if (!parsed.houses) {
        return {
          ...INITIAL_STATE, // Use initial state for new fields
          ...parsed,       // Overwrite with saved fields (inventory, coins, etc.)
          houses: [
            { 
              id: '1', 
              builtComponents: parsed.builtComponents || [], 
              color: parsed.houseColor || '#FFCCBC' 
            },
            { id: '2', builtComponents: [], color: '#FFCCBC' },
            { id: '3', builtComponents: [], color: '#FFCCBC' },
          ],
          activeHouseIndex: 0,
        };
      }

      // Ensure all new materials exist in inventory
      const updatedInventory = { ...INITIAL_STATE.inventory, ...parsed.inventory };
      return { ...parsed, inventory: updatedInventory };
    } catch (e) {
      console.error("Failed to parse saved state", e);
      return INITIAL_STATE;
    }
  });

  const [activeTab, setActiveTab] = useState<Tab>('tasks');
  const [activeTask, setActiveTask] = useState<string | null>(null);
  const [progress, setProgress] = useState(0);
  const [notifications, setNotifications] = useState<{ id: number; text: string }[]>([]);
  const [isDiyMode, setIsDiyMode] = useState(false);
  const [isInteriorView, setIsInteriorView] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  
  // Task Creation State
  const [newTaskTitle, setNewTaskTitle] = useState('');
  const [newTaskDuration, setNewTaskDuration] = useState(5);

  const [customColor, setCustomColor] = useState('#FFCCBC');

  const handleComponentMove = (id: string, x: number, z: number) => {
    setState(prev => {
      const newHouses = [...prev.houses];
      const house = { ...newHouses[prev.activeHouseIndex] };
      const positions = { ...(house.positions || {}) };
      positions[id] = { x, z };
      house.positions = positions;
      newHouses[prev.activeHouseIndex] = house;
      return { ...prev, houses: newHouses };
    });
  };

  useEffect(() => {
    localStorage.setItem('house_game_state_v5', JSON.stringify(state));
  }, [state]);

  const addNotification = (text: string) => {
    const id = Date.now();
    setNotifications(prev => [...prev, { id, text }]);
    setTimeout(() => {
      setNotifications(prev => prev.filter(n => n.id !== id));
    }, 3000);
  };

  const getRandomMaterial = (): MaterialType => {
    const keys = Object.keys(MATERIALS) as MaterialType[];
    // Adjusted weights for more materials (new rare materials have very low weights)
    const weights = [30, 15, 10, 8, 4, 3, 5, 4, 6, 7, 3, 2, 2, 1, 0.5, 0.5, 0.5, 0.5]; 
    const totalWeight = weights.reduce((a, b) => a + b, 0);
    let random = Math.random() * totalWeight;
    for (let i = 0; i < weights.length; i++) {
      if (random < weights[i]) return keys[i];
      random -= weights[i];
    }
    return keys[0];
  };

  const startTask = (taskId: string) => {
    if (activeTask !== null) return;
    const task = state.userTasks.find(t => t.id === taskId);
    if (!task) return;

    setActiveTask(taskId);
    setProgress(0);
    
    const startTime = Date.now();
    const interval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const p = Math.min((elapsed / task.duration) * 100, 100);
      setProgress(p);
      
      if (p >= 100) {
        clearInterval(interval);
        completeTask(task);
      }
    }, 50);
  };

  const completeTask = (task: UserTask) => {
    const rewards: Record<string, number> = {};
    for (let i = 0; i < task.rewardCount; i++) {
      const mat = getRandomMaterial();
      rewards[mat] = (rewards[mat] || 0) + 1;
    }

    setState(prev => {
      const newInventory = { ...prev.inventory };
      Object.entries(rewards).forEach(([mat, count]) => {
        newInventory[mat as MaterialType] = (newInventory[mat as MaterialType] || 0) + count;
      });
      return {
        ...prev,
        inventory: newInventory,
        completedTasksCount: prev.completedTasksCount + 1,
        userTasks: prev.userTasks.filter(t => t.id !== task.id), // Remove completed task
      };
    });

    const rewardText = Object.entries(rewards)
      .map(([mat, count]) => `${MATERIALS[mat as MaterialType].name} x${count}`)
      .join(', ');
    addNotification(`完了！入手: ${rewardText}`);
    setActiveTask(null);
    setProgress(0);
  };

  const addTask = () => {
    if (!newTaskTitle.trim()) return;
    const newTask: UserTask = {
      id: Date.now().toString(),
      title: newTaskTitle,
      duration: newTaskDuration * 1000,
      rewardCount: Math.max(1, Math.floor(newTaskDuration / 2)),
    };
    setState(prev => ({
      ...prev,
      userTasks: [...prev.userTasks, newTask]
    }));
    setNewTaskTitle('');
    addNotification('タスクを追加しました');
  };

  const deleteTask = (id: string) => {
    setState(prev => ({
      ...prev,
      userTasks: prev.userTasks.filter(t => t.id !== id)
    }));
  };

  const buildComponent = (compId: string) => {
    const component = HOUSE_COMPONENTS.find(c => c.id === compId);
    if (!component) return;

    const built = state.houses[state.activeHouseIndex].builtComponents;
    
    // Check if already built
    if (built.includes(compId)) {
      addNotification('既に建築済みです');
      return;
    }

    // Check dependencies: base, wall, roof
    const coreIds = ['base', 'wall', 'roof'];
    const isCore = coreIds.includes(compId);
    const hasAllCore = coreIds.every(id => built.includes(id));

    if (!isCore && !hasAllCore) {
      addNotification('先に土台、壁、屋根を完成させてください');
      return;
    }

    const canBuild = Object.entries(component.requiredMaterials).every(
      ([mat, count]) => (state.inventory[mat as MaterialType] || 0) >= (count || 0)
    );

    if (canBuild) {
      setState(prev => {
        const newInventory = { ...prev.inventory };
        Object.entries(component.requiredMaterials).forEach(([mat, count]) => {
          newInventory[mat as MaterialType] -= (count || 0);
        });
        
        const newHouses = [...prev.houses];
        newHouses[prev.activeHouseIndex] = {
          ...newHouses[prev.activeHouseIndex],
          builtComponents: [...newHouses[prev.activeHouseIndex].builtComponents, compId],
        };

        return {
          ...prev,
          inventory: newInventory,
          houses: newHouses,
        };
      });
      addNotification(`${component.name}を建築しました！`);
    } else {
      addNotification('素材が足りません');
    }
  };

  const changeHouseColor = (hex: string) => {
    if (state.inventory.paint >= 1) {
      setState(prev => {
        const newHouses = [...prev.houses];
        newHouses[prev.activeHouseIndex] = {
          ...newHouses[prev.activeHouseIndex],
          color: hex,
        };
        return {
          ...prev,
          inventory: { ...prev.inventory, paint: prev.inventory.paint - 1 },
          houses: newHouses,
        };
      });
      addNotification('家の色を塗り替えました！');
    } else {
      addNotification('塗料が足りません');
    }
  };

  const exchangeMaterial = (from: MaterialType, to: MaterialType, rate: number) => {
    if (state.inventory[from] >= rate) {
      setState(prev => ({
        ...prev,
        inventory: {
          ...prev.inventory,
          [from]: prev.inventory[from] - rate,
          [to]: (prev.inventory[to] || 0) + 1,
        }
      }));
      addNotification('交換しました');
    }
  };

  const calculateHouseValue = (houseIndex: number) => {
    let totalValue = 0;
    const house = state.houses[houseIndex];
    house.builtComponents.forEach(compId => {
      const component = HOUSE_COMPONENTS.find(c => c.id === compId);
      if (component) {
        // Value based on material cost
        Object.values(component.requiredMaterials).forEach(count => {
          totalValue += (count || 0) * 10; // 10 coins per material unit
        });
        // Bonus for complexity
        totalValue += 50;
      }
    });
    return totalValue;
  };

  const sellHouse = () => {
    const value = calculateHouseValue(state.activeHouseIndex);
    if (value === 0) {
      addNotification('まだ売れるパーツがありません');
      return;
    }

    setState(prev => {
      const newHouses = [...prev.houses];
      newHouses[prev.activeHouseIndex] = {
        ...newHouses[prev.activeHouseIndex],
        builtComponents: [],
        color: '#FFCCBC',
      };
      return {
        ...prev,
        houses: newHouses,
        coins: prev.coins + value,
      };
    });
    addNotification(`家を売却しました！ ${value}コイン獲得！`);
  };

  const buyMaterial = (mat: MaterialType, price: number) => {
    if (state.coins >= price) {
      setState(prev => ({
        ...prev,
        coins: prev.coins - price,
        inventory: {
          ...prev.inventory,
          [mat]: (prev.inventory[mat] || 0) + 1,
        }
      }));
      addNotification(`${MATERIALS[mat].name}を購入しました`);
    } else {
      addNotification('コインが足りません');
    }
  };

  const playGacha = () => {
    const GACHA_COST = 150;
    if (state.coins >= GACHA_COST) {
      const rewards: Record<string, number> = {};
      const rewardCount = 5; // Increased rewards for higher cost
      
      for (let i = 0; i < rewardCount; i++) {
        const mat = getRandomMaterial();
        rewards[mat] = (rewards[mat] || 0) + 1;
      }

      setState(prev => {
        const newInventory = { ...prev.inventory };
        Object.entries(rewards).forEach(([mat, count]) => {
          newInventory[mat as MaterialType] = (newInventory[mat as MaterialType] || 0) + count;
        });
        return {
          ...prev,
          coins: prev.coins - GACHA_COST,
          inventory: newInventory,
        };
      });

      const rewardText = Object.entries(rewards)
        .map(([mat, count]) => `${MATERIALS[mat as MaterialType].name} x${count}`)
        .join(', ');
      addNotification(`ガチャ結果！入手: ${rewardText}`);
    } else {
      addNotification('コインが足りません');
    }
  };

  return (
    <div className="min-h-screen bg-[#FFF4E6] text-[#2D241E] font-sans pb-24">
      {/* Top Bar (Coins) */}
      <div className="sticky top-0 z-40 bg-[#FF8C42] px-6 py-3 flex justify-between items-center shadow-md">
        <div className="flex items-center gap-2 bg-white/20 px-4 py-1.5 rounded-full text-white font-black">
          <Coins className="w-5 h-5 text-yellow-300" />
          <span>{state.coins}</span>
        </div>
        <div className="text-white font-black text-sm uppercase tracking-widest">
          task home
        </div>
      </div>

      <main className="max-w-7xl mx-auto px-6 mt-8">
        <AnimatePresence mode="wait">
          {activeTab === 'tasks' && (
            <motion.div 
              key="tasks"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* Task Creator */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#FF8C42]">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#FF8C42]">
                  <Plus className="w-6 h-6" />
                  タスクをカスタムする
                </h3>
                <div className="space-y-5">
                  <input 
                    type="text" 
                    placeholder="何に挑戦する？"
                    value={newTaskTitle}
                    onChange={e => setNewTaskTitle(e.target.value)}
                    className="w-full px-6 py-4 rounded-2xl bg-[#FFF4E6] border-2 border-transparent focus:border-[#FF8C42] outline-none transition-all font-bold text-lg"
                  />
                  <div className="flex items-center gap-6">
                    <div className="flex-1">
                      <div className="flex justify-between text-sm font-black text-[#FF8C42] mb-2 uppercase">
                        <span>時間</span>
                        <span>{newTaskDuration}秒</span>
                      </div>
                      <input 
                        type="range" 
                        min="3" 
                        max="60" 
                        value={newTaskDuration}
                        onChange={e => setNewTaskDuration(parseInt(e.target.value))}
                        className="w-full h-3 bg-[#FFF4E6] rounded-lg appearance-none cursor-pointer accent-[#FF8C42]"
                      />
                    </div>
                    <button 
                      onClick={addTask}
                      className="bg-[#FF8C42] text-white px-8 py-4 rounded-2xl font-black text-lg hover:bg-[#E67E30] transition-all shadow-lg hover:scale-105 active:scale-95"
                    >
                      追加
                    </button>
                  </div>
                </div>
              </div>

              {/* Task List */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {state.userTasks.map(task => (
                  <div key={task.id} className="relative group">
                    <div className={`p-6 rounded-[2rem] bg-white border-4 transition-all flex justify-between items-center ${
                      activeTask === task.id ? 'border-[#FF8C42] scale-102' : 'border-transparent shadow-md'
                    }`}>
                      <div className="flex-1 cursor-pointer" onClick={() => startTask(task.id)}>
                        <h4 className="font-black text-xl mb-1">{task.title}</h4>
                        <div className="flex gap-4 text-sm text-[#FF8C42] font-black">
                          <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> {task.duration / 1000}s</span>
                          <span className="flex items-center gap-1.5"><Package className="w-4 h-4" /> 素材 x{task.rewardCount}</span>
                        </div>
                      </div>
                      <div className="flex items-center gap-4">
                        {activeTask === task.id ? (
                          <div className="text-[#FF8C42] font-black text-2xl">{Math.floor(progress)}%</div>
                        ) : (
                          <button 
                            onClick={() => deleteTask(task.id)}
                            className="p-3 text-[#FF8C42]/30 hover:text-red-500 transition-colors opacity-0 group-hover:opacity-100"
                          >
                            <Trash2 className="w-5 h-5" />
                          </button>
                        )}
                        <button 
                          disabled={activeTask !== null}
                          onClick={() => startTask(task.id)}
                          className="bg-[#FF8C42] p-4 rounded-2xl text-white hover:bg-[#E67E30] transition-all shadow-md active:scale-90"
                        >
                          <Pickaxe className="w-6 h-6" />
                        </button>
                      </div>
                    </div>
                    {activeTask === task.id && (
                      <motion.div 
                        className="absolute bottom-0 left-0 h-2 bg-[#FF8C42] rounded-full"
                        initial={{ width: 0 }}
                        animate={{ width: `${progress}%` }}
                      />
                    )}
                  </div>
                ))}
              </div>
            </motion.div>
          )}

          {activeTab === 'materials' && (
            <motion.div 
              key="materials"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
                {Object.entries(MATERIALS).map(([key, mat]) => (
                  <div key={key} className="bg-white p-4 rounded-[2rem] shadow-lg border-2 border-[#FF8C42]/10 flex flex-col items-center gap-2">
                    <div className="w-16 h-16 rounded-full bg-[#FFF4E6] flex items-center justify-center text-3xl shadow-inner border-2 border-[#FF8C42]/5 text-[#FF8C42]">
                      <DynamicIcon name={mat.icon} className="w-8 h-8" />
                    </div>
                    <div className="text-center">
                      <div className="text-sm font-black text-[#FF8C42] uppercase tracking-tighter">{mat.name}</div>
                      <div className="text-2xl font-black text-[#2D241E]">{state.inventory[key as MaterialType] || 0}</div>
                    </div>
                  </div>
                ))}
              </div>

              {/* DIY Button */}
              <button 
                onClick={() => setIsDiyMode(!isDiyMode)}
                className={`w-full py-6 rounded-[2rem] font-black text-xl flex items-center justify-center gap-3 transition-all shadow-xl ${
                  isDiyMode ? 'bg-[#2D241E] text-white' : 'bg-[#FF8C42] text-white hover:scale-102'
                }`}
              >
                <Wrench className="w-6 h-6" />
                {isDiyMode ? 'DIYメニューを閉じる' : 'DIYでパーツを作る'}
              </button>

              {isDiyMode && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#2D241E] space-y-6"
                >
                  <h3 className="font-black text-xl flex items-center gap-2">
                    <Hammer className="w-6 h-6" />
                    DIYレシピ
                  </h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {HOUSE_COMPONENTS.map(comp => {
                      const activeHouse = state.houses[state.activeHouseIndex];
                      const isBuilt = activeHouse.builtComponents.includes(comp.id);
                      
                      const coreIds = ['base', 'wall', 'roof'];
                      const isCore = coreIds.includes(comp.id);
                      const hasAllCore = coreIds.every(id => activeHouse.builtComponents.includes(id));
                      const isLocked = !isCore && !hasAllCore;

                      return (
                        <div key={comp.id} className={`p-5 rounded-2xl border-2 transition-all relative overflow-hidden ${
                          isBuilt ? 'bg-stone-100 border-stone-200 opacity-50' : 
                          isLocked ? 'bg-stone-50 border-stone-200' : 'bg-[#FFF4E6] border-transparent'
                        }`}>
                          {isLocked && (
                            <div className="absolute inset-0 bg-stone-50/60 backdrop-blur-[1px] flex items-center justify-center z-10">
                              <div className="bg-white/90 px-4 py-2 rounded-full shadow-sm border border-stone-200 flex items-center gap-2">
                                <Wrench className="w-4 h-4 text-stone-400" />
                                <span className="text-[10px] font-black text-stone-500">基本構造が必要</span>
                              </div>
                            </div>
                          )}
                          <div className="flex justify-between items-start mb-4">
                            <div className="flex items-center gap-3">
                              <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#FF8C42] shadow-sm">
                                <DynamicIcon name={comp.icon} className="w-6 h-6" />
                              </div>
                              <div>
                                <div className="font-black text-sm">{comp.name}</div>
                                <div className="text-xs font-bold text-[#FF8C42] uppercase">{comp.type}</div>
                              </div>
                            </div>
                            <button 
                              disabled={isBuilt || isLocked}
                              onClick={() => buildComponent(comp.id)}
                              className={`px-6 py-3 rounded-xl font-black text-sm transition-all ${
                                isBuilt 
                                  ? 'bg-stone-300 text-stone-500' 
                                  : isLocked
                                  ? 'bg-stone-200 text-stone-400 cursor-not-allowed'
                                  : 'bg-[#FF8C42] text-white hover:bg-[#E67E30] shadow-md'
                              }`}
                            >
                              {isBuilt ? '作成済み' : isLocked ? 'ロック中' : '作る'}
                            </button>
                          </div>
                          <div className="flex flex-wrap gap-2">
                            {Object.entries(comp.requiredMaterials).map(([mat, count]) => (
                              <div key={mat} className="flex items-center gap-1.5 bg-white px-3 py-1.5 rounded-full border border-[#FF8C42]/20">
                                <DynamicIcon name={MATERIALS[mat as MaterialType].icon} className="w-3.5 h-3.5 text-[#FF8C42]" />
                                <span className={`text-xs font-black ${state.inventory[mat as MaterialType] >= (count || 0) ? 'text-emerald-600' : 'text-red-500'}`}>
                                  {state.inventory[mat as MaterialType] || 0} / {count}
                                </span>
                              </div>
                            ))}
                          </div>
                        </div>
                      );
                    })}
                  </div>
                </motion.div>
              )}

              <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border-2 border-[#FF8C42]/10">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#3498DB]">
                  <ArrowRightLeft className="w-6 h-6" />
                  素材交換
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <button 
                    onClick={() => exchangeMaterial('wood_stick', 'wood_plank', 10)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="TreeDeciduous" className="w-4 h-4" /> 木の棒 x10 → <DynamicIcon name="Box" className="w-4 h-4" /> 木の板 x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('wood_plank', 'brick', 5)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Box" className="w-4 h-4" /> 木の板 x5 → <DynamicIcon name="BrickWall" className="w-4 h-4" /> レンガ x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('iron', 'steel', 5)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Hammer" className="w-4 h-4" /> 鉄材 x5 → <DynamicIcon name="Construction" className="w-4 h-4" /> 鉄筋 x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('steel', 'carbon_fiber', 10)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Construction" className="w-4 h-4" /> 鉄筋 x10 → <DynamicIcon name="Atom" className="w-4 h-4" /> カーボン x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('electronics', 'solar_panel', 15)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Cpu" className="w-4 h-4" /> 電子 x15 → <DynamicIcon name="Sun" className="w-4 h-4" /> ソーラー x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('stone', 'gold', 20)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Mountain" className="w-4 h-4" /> 石材 x20 → <DynamicIcon name="CircleDollarSign" className="w-4 h-4" /> 金塊 x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                  <button 
                    onClick={() => exchangeMaterial('glass', 'diamond', 30)}
                    className="flex items-center justify-between p-5 bg-[#EBF5FB] rounded-2xl hover:bg-[#D6EAF8] transition-all border-2 border-transparent hover:border-[#3498DB]"
                  >
                    <div className="flex items-center gap-2 font-black text-sm">
                      <DynamicIcon name="Gem" className="w-4 h-4" /> ガラス x30 → <DynamicIcon name="Gem" className="w-4 h-4" /> ダイヤ x1
                    </div>
                    <ChevronRight className="w-5 h-5 text-[#3498DB]" />
                  </button>
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'shop' && (
            <motion.div 
              key="shop"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#FF8C42]">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#FF8C42]">
                  <ShoppingCart className="w-6 h-6" />
                  素材ショップ
                </h3>

                {/* Gacha Section */}
                <div className="mb-8 p-6 bg-gradient-to-r from-[#FF8C42] to-[#FFA726] rounded-3xl text-white shadow-lg">
                  <div className="flex justify-between items-center mb-4">
                    <div className="flex items-center gap-3">
                      <div className="bg-white/20 p-2 rounded-xl">
                        <Gift className="w-6 h-6" />
                      </div>
                      <div>
                        <div className="font-black text-lg">素材ガチャ</div>
                        <div className="text-xs font-bold opacity-80">ランダムな素材を3つゲット！</div>
                      </div>
                    </div>
                    <div className="bg-white text-[#FF8C42] px-3 py-1 rounded-full font-black text-sm flex items-center gap-1">
                      <Coins className="w-4 h-4" /> 150
                    </div>
                  </div>
                  <button 
                    onClick={playGacha}
                    className="w-full py-4 bg-white text-[#FF8C42] rounded-2xl font-black text-lg hover:bg-[#FFF4E6] transition-all shadow-xl active:scale-95"
                  >
                    ガチャを回す
                  </button>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
                  {Object.entries(MATERIALS).map(([key, mat]) => {
                    const price = 50; // Simple fixed price for now
                    return (
                      <div key={key} className="bg-[#FFF4E6] p-4 rounded-2xl flex items-center justify-between border-2 border-transparent hover:border-[#FF8C42] transition-all">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-xl bg-white flex items-center justify-center text-[#FF8C42] shadow-sm">
                            <DynamicIcon name={mat.icon} className="w-6 h-6" />
                          </div>
                          <div>
                            <div className="font-black text-sm">{mat.name}</div>
                            <div className="text-xs font-bold text-[#FF8C42] flex items-center gap-1">
                              <Coins className="w-3 h-3" /> {price}
                            </div>
                          </div>
                        </div>
                        <button 
                          onClick={() => buyMaterial(key as MaterialType, price)}
                          className="bg-[#FF8C42] text-white px-4 py-2 rounded-xl font-black text-xs shadow-md active:scale-90"
                        >
                          購入
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            </motion.div>
          )}

          {activeTab === 'home' && (
            <motion.div 
              key="home"
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              className="space-y-6"
            >
              {/* House Selector */}
              <div className="flex gap-2 mb-4">
                {state.houses.map((house, idx) => (
                  <button
                    key={house.id}
                    onClick={() => setState(prev => ({ ...prev, activeHouseIndex: idx }))}
                    className={`flex-1 py-3 rounded-2xl font-black text-sm transition-all border-2 ${
                      state.activeHouseIndex === idx 
                        ? 'bg-[#FF8C42] text-white border-[#FF8C42] shadow-lg' 
                        : 'bg-white text-[#2D241E] border-transparent shadow-md'
                    }`}
                  >
                    家 {idx + 1}
                  </button>
                ))}
              </div>

              {/* House Visualization */}
              <div className="bg-white aspect-video rounded-[3.5rem] shadow-2xl border-8 border-white relative overflow-hidden max-w-4xl mx-auto h-[500px]">
                <Canvas shadows dpr={[1, 2]}>
                  <PerspectiveCamera makeDefault position={isInteriorView ? [0, 5, 8] : [8, 8, 8]} fov={40} />
                  <OrbitControls 
                    enabled={!isDragging}
                    enablePan={isInteriorView && !isDragging} 
                    minDistance={3} 
                    maxDistance={20} 
                    autoRotate={!isDiyMode && !isInteriorView && !isDragging} 
                    autoRotateSpeed={0.5} 
                  />
                  
                  <ambientLight intensity={0.7} />
                  <directionalLight position={[10, 10, 5]} intensity={1} castShadow />
                  <pointLight position={[-10, 5, -10]} intensity={0.5} />
                  
                  <Environment preset="city" />
                  
                  <House3D 
                    builtComponents={state.houses[state.activeHouseIndex].builtComponents} 
                    color={state.houses[state.activeHouseIndex].color} 
                    isInteriorView={isInteriorView}
                    positions={state.houses[state.activeHouseIndex].positions}
                    onMove={handleComponentMove}
                    setIsDragging={setIsDragging}
                  />
                  
                  <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.2, 0]} receiveShadow>
                    <planeGeometry args={[100, 100]} />
                    <meshStandardMaterial color="#E3F2FD" />
                  </mesh>
                  
                  <ContactShadows position={[0, -0.19, 0]} opacity={0.4} scale={10} blur={2} far={1} />
                </Canvas>

                {/* Interior View Toggle */}
                <button 
                  onClick={() => setIsInteriorView(!isInteriorView)}
                  className={`absolute bottom-6 left-6 p-4 rounded-2xl shadow-lg transition-all flex items-center gap-2 font-black z-10 ${
                    isInteriorView ? 'bg-[#FF8C42] text-white' : 'bg-white text-[#FF8C42]'
                  }`}
                >
                  {isInteriorView ? <Home className="w-6 h-6" /> : <LayoutGrid className="w-6 h-6" />}
                  {isInteriorView ? '外観を見る' : '中に入る'}
                </button>

                {state.houses[state.activeHouseIndex].builtComponents.length === 0 && (
                  <div className="absolute inset-0 flex flex-col items-center justify-center text-[#FF8C42]/30 font-black pointer-events-none">
                    <Hammer className="w-16 h-16 mb-4 animate-bounce" />
                    <p className="text-xl">まだ何も建っていません</p>
                  </div>
                )}
                
                <div className="absolute bottom-6 right-8 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-full text-xs font-bold text-[#FF8C42] shadow-sm pointer-events-none">
                  ドラッグして回転 / スクロールでズーム
                </div>
              </div>

              {/* Sell House */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#2D241E] max-w-2xl mx-auto w-full">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#2D241E]">
                  <DollarSign className="w-6 h-6" />
                  家 {state.activeHouseIndex + 1} を売却する
                </h3>
                <div className="bg-[#FFF4E6] p-6 rounded-2xl mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="font-bold">現在の価値:</span>
                    <span className="font-black text-2xl text-[#FF8C42] flex items-center gap-2">
                      <Coins className="w-6 h-6" /> {calculateHouseValue(state.activeHouseIndex)}
                    </span>
                  </div>
                  <p className="text-xs font-bold text-[#2D241E]/60">
                    ※売却すると建築したパーツはすべてリセットされます。
                  </p>
                </div>
                <button 
                  onClick={sellHouse}
                  className="w-full py-4 bg-[#2D241E] text-white rounded-2xl font-black text-lg hover:bg-black transition-all shadow-xl active:scale-95"
                >
                  売却してコインを受け取る
                </button>
              </div>

              {/* Color Customization */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-xl border-4 border-[#FF8C42] max-w-2xl mx-auto w-full">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#FF8C42]">
                  <Palette className="w-6 h-6" />
                  家の色を塗り替える
                </h3>
                
                <div className="flex flex-col gap-6">
                  {/* Custom Color Picker */}
                  <div className="flex items-center gap-6 bg-[#FFF4E6] p-6 rounded-3xl border-2 border-[#FF8C42]/10">
                    <div className="relative group">
                      <input 
                        type="color" 
                        value={customColor}
                        onChange={(e) => setCustomColor(e.target.value)}
                        className="w-20 h-20 rounded-2xl border-4 border-white shadow-xl cursor-pointer bg-transparent overflow-hidden"
                      />
                      <div className="absolute -top-2 -right-2 bg-[#FF8C42] text-white p-1 rounded-full shadow-md">
                        <Plus className="w-4 h-4" />
                      </div>
                    </div>
                    <div className="flex-1">
                      <div className="text-sm font-black mb-1">好きな色を選んでね</div>
                      <div className="text-xs font-bold text-[#FF8C42] flex items-center gap-1 mb-3">
                        必要素材: <DynamicIcon name="Palette" className="w-3 h-3" /> 塗料 x1
                      </div>
                      <button 
                        onClick={() => changeHouseColor(customColor)}
                        className="w-full bg-[#FF8C42] text-white py-3 rounded-xl font-black text-sm shadow-lg hover:bg-[#E67E30] transition-all active:scale-95 flex items-center justify-center gap-2"
                      >
                        <Wrench className="w-4 h-4" />
                        この色に塗り替える
                      </button>
                    </div>
                  </div>

                  {/* Presets */}
                  <div>
                    <div className="text-xs font-black text-[#2D241E]/40 uppercase tracking-widest mb-3 px-2">プリセット</div>
                    <div className="grid grid-cols-4 sm:grid-cols-8 gap-3">
                      {HOUSE_COLORS.map(color => (
                        <button 
                          key={color.hex}
                          onClick={() => {
                            setCustomColor(color.hex);
                            changeHouseColor(color.hex);
                          }}
                          className={`h-12 rounded-xl border-4 transition-all hover:scale-110 active:scale-90 shadow-md ${
                            state.houses[state.activeHouseIndex].color === color.hex ? 'border-[#FF8C42]' : 'border-white'
                          }`}
                          style={{ backgroundColor: color.hex }}
                          title={color.name}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Built Items List */}
              <div className="bg-white p-8 rounded-[2.5rem] shadow-lg border-2 border-[#FF8C42]/10">
                <h3 className="font-black text-xl mb-6 flex items-center gap-3 text-[#2D241E]">
                  <LayoutGrid className="w-6 h-6" />
                  建築済みのパーツ ({state.houses[state.activeHouseIndex].builtComponents.length})
                </h3>
                <div className="flex flex-wrap gap-3">
                  {state.houses[state.activeHouseIndex].builtComponents.map((id, idx) => {
                    const comp = HOUSE_COMPONENTS.find(c => c.id === id);
                    return (
                      <div key={`${id}-${idx}`} className="bg-[#FFF4E6] px-4 py-2 rounded-xl font-black text-sm flex items-center gap-2 border border-[#FF8C42]/20">
                        <DynamicIcon name={comp?.icon || 'Info'} className="w-4 h-4" />
                        <span>{comp?.name}</span>
                      </div>
                    );
                  })}
                  {state.houses[state.activeHouseIndex].builtComponents.length === 0 && (
                    <div className="text-stone-400 font-bold text-sm italic">まだ何もありません</div>
                  )}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Tab Bar */}
      <nav className="fixed bottom-6 left-1/2 -translate-x-1/2 bg-[#2D241E] px-3 py-2 rounded-full shadow-2xl flex gap-2 z-50 border-2 border-white/10">
        <button 
          onClick={() => setActiveTab('tasks')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-black transition-all text-xs ${
            activeTab === 'tasks' ? 'bg-[#FF8C42] text-white shadow-lg' : 'text-white/50 hover:text-white'
          }`}
        >
          <Pickaxe className="w-4 h-4" />
          <span className="hidden sm:inline">タスク</span>
        </button>
        <button 
          onClick={() => setActiveTab('materials')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-black transition-all text-xs ${
            activeTab === 'materials' ? 'bg-[#FF8C42] text-white shadow-lg' : 'text-white/50 hover:text-white'
          }`}
        >
          <Package className="w-4 h-4" />
          <span className="hidden sm:inline">素材</span>
        </button>
        <button 
          onClick={() => setActiveTab('shop')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-black transition-all text-xs ${
            activeTab === 'shop' ? 'bg-[#FF8C42] text-white shadow-lg' : 'text-white/50 hover:text-white'
          }`}
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="hidden sm:inline">ショップ</span>
        </button>
        <button 
          onClick={() => setActiveTab('home')}
          className={`flex items-center gap-2 px-4 py-2 rounded-full font-black transition-all text-xs ${
            activeTab === 'home' ? 'bg-[#FF8C42] text-white shadow-lg' : 'text-white/50 hover:text-white'
          }`}
        >
          <Home className="w-4 h-4" />
          <span className="hidden sm:inline">ホーム</span>
        </button>
      </nav>

      {/* Notifications */}
      <div className="fixed top-28 right-6 z-50 flex flex-col gap-3">
        <AnimatePresence>
          {notifications.map(n => (
            <motion.div
              key={n.id}
              initial={{ opacity: 0, x: 50, scale: 0.8 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8 }}
              className="bg-[#2D241E] text-white px-8 py-4 rounded-2xl shadow-2xl border-2 border-[#FF8C42] flex items-center gap-4"
            >
              <div className="bg-[#FF8C42] p-1.5 rounded-full">
                <CheckCircle2 className="w-5 h-5 text-white" />
              </div>
              <span className="text-sm font-black tracking-tight">{n.text}</span>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>
    </div>
  );
}
