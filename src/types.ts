/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export type MaterialType = 
  | 'wood_stick' | 'wood_plank' | 'paint' | 'brick' | 'steel' 
  | 'glass' | 'cloth' | 'cotton' | 'iron' | 'stone' 
  | 'paper' | 'leather' | 'plastic' | 'electronics'
  | 'diamond' | 'gold' | 'carbon_fiber' | 'solar_panel'
  | 'mirror' | 'battery';

export interface Material {
  id: MaterialType;
  name: string;
  icon: string;
  color: string;
}

export const MATERIALS: Record<MaterialType, Material> = {
  wood_stick: { id: 'wood_stick', name: '木の棒', icon: 'TreeDeciduous', color: '#795548' },
  wood_plank: { id: 'wood_plank', name: '木の板', icon: 'Box', color: '#A1887F' },
  paint: { id: 'paint', name: '塗料', icon: 'Palette', color: '#E91E63' },
  brick: { id: 'brick', name: 'レンガ', icon: 'BrickWall', color: '#D84315' },
  steel: { id: 'steel', name: '鉄筋', icon: 'Construction', color: '#607D8B' },
  glass: { id: 'glass', name: 'ガラス', icon: 'Gem', color: '#81D4FA' },
  cloth: { id: 'cloth', name: '布', icon: 'Waves', color: '#FFEB3B' },
  cotton: { id: 'cotton', name: '綿', icon: 'Cloud', color: '#F5F5F5' },
  iron: { id: 'iron', name: '鉄材', icon: 'Hammer', color: '#455A64' },
  stone: { id: 'stone', name: '石材', icon: 'Mountain', color: '#9E9E9E' },
  paper: { id: 'paper', name: '紙', icon: 'FileText', color: '#ECEFF1' },
  leather: { id: 'leather', name: '革', icon: 'Briefcase', color: '#5D4037' },
  plastic: { id: 'plastic', name: 'プラ', icon: 'CupSoda', color: '#FF5722' },
  electronics: { id: 'electronics', name: '電子', icon: 'Cpu', color: '#4CAF50' },
  diamond: { id: 'diamond', name: 'ダイヤ', icon: 'Gem', color: '#00E5FF' },
  gold: { id: 'gold', name: '金塊', icon: 'CircleDollarSign', color: '#FFD600' },
  carbon_fiber: { id: 'carbon_fiber', name: 'カーボン', icon: 'Atom', color: '#263238' },
  solar_panel: { id: 'solar_panel', name: 'ソーラー', icon: 'Sun', color: '#1E88E5' },
  mirror: { id: 'mirror', name: '鏡面', icon: 'Circle', color: '#B0BEC5' },
  battery: { id: 'battery', name: '電池', icon: 'Battery', color: '#FFEB3B' },
};

export interface UserTask {
  id: string;
  title: string;
  duration: number; // in milliseconds
  rewardCount: number;
}

export interface HouseComponent {
  id: string;
  name: string;
  type: 'structure' | 'interior' | 'furniture' | 'garden' | 'appliance';
  requiredMaterials: Partial<Record<MaterialType, number>>;
  icon: string;
  color?: string;
}

export const HOUSE_COMPONENTS: HouseComponent[] = [
  // --- 構造 (Structure) ---
  { id: 'base', name: '頑丈な土台', type: 'structure', icon: 'Square', requiredMaterials: { wood_stick: 20, stone: 30, steel: 5 }, color: '#8D6E63' },
  { id: 'wall', name: '断熱壁', type: 'structure', icon: 'RectangleVertical', requiredMaterials: { brick: 50, paint: 10, stone: 15 }, color: '#FFCCBC' },
  { id: 'door', name: '重厚な玄関ドア', type: 'structure', icon: 'DoorClosed', requiredMaterials: { wood_plank: 15, iron: 10, leather: 2 }, color: '#5D4037' },
  { id: 'roof', name: '耐震屋根', type: 'structure', icon: 'Home', requiredMaterials: { wood_plank: 30, paint: 15, stone: 20, steel: 5 }, color: '#E64A19' },
  { id: 'window', name: '強化ガラス窓', type: 'structure', icon: 'Layout', requiredMaterials: { glass: 10, wood_plank: 5, plastic: 2 }, color: '#E1F5FE' },
  { id: 'chimney', name: 'レンガの煙突', type: 'structure', icon: 'Box', requiredMaterials: { brick: 25, iron: 5, stone: 10 }, color: '#424242' },
  { id: 'balcony', name: 'バルコニー', type: 'structure', icon: 'Layout', requiredMaterials: { steel: 15, wood_plank: 20, iron: 5 }, color: '#90A4AE' },
  { id: 'garage', name: 'ガレージ', type: 'structure', icon: 'Box', requiredMaterials: { steel: 30, brick: 40, electronics: 5 }, color: '#78909C' },
  { id: 'attic', name: '屋根裏部屋', type: 'structure', icon: 'Home', requiredMaterials: { wood_plank: 40, wood_stick: 20, cloth: 5 }, color: '#D7CCC8' },
  { id: 'basement', name: '地下室', type: 'structure', icon: 'Square', requiredMaterials: { stone: 100, steel: 20, electronics: 10 }, color: '#455A64' },
  { id: 'stairs', name: '螺旋階段', type: 'structure', icon: 'ChevronRight', requiredMaterials: { wood_plank: 25, iron: 10, steel: 5 }, color: '#A1887F' },
  { id: 'pillar', name: '大理石の柱', type: 'structure', icon: 'RectangleVertical', requiredMaterials: { stone: 50, gold: 1, diamond: 1 }, color: '#F5F5F5' },
  { id: 'skylight', name: '天窓', type: 'structure', icon: 'Sun', requiredMaterials: { glass: 20, steel: 10, plastic: 5 }, color: '#B3E5FC' },
  { id: 'solar_roof', name: 'ソーラー屋根', type: 'structure', icon: 'Zap', requiredMaterials: { solar_panel: 25, carbon_fiber: 15, electronics: 20 }, color: '#263238' },
  { id: 'diamond_window', name: 'ダイヤの窓', type: 'structure', icon: 'Sparkles', requiredMaterials: { diamond: 10, glass: 20, gold: 2 }, color: '#E0F7FA' },

  // --- 家具 (Furniture) ---
  { id: 'bed', name: 'キングサイズベッド', type: 'furniture', icon: 'Bed', requiredMaterials: { wood_plank: 20, cloth: 15, cotton: 25, leather: 5 }, color: '#5C6BC0' },
  { id: 'table', name: 'ダイニングテーブル', type: 'furniture', icon: 'Table', requiredMaterials: { wood_plank: 25, wood_stick: 15, paint: 5 }, color: '#8D6E63' },
  { id: 'sofa', name: '高級ソファ', type: 'furniture', icon: 'Sofa', requiredMaterials: { cloth: 30, cotton: 40, wood_plank: 10, leather: 10 }, color: '#EF5350' },
  { id: 'lamp', name: 'デザイナーズランプ', type: 'furniture', icon: 'Lamp', requiredMaterials: { iron: 10, glass: 5, electronics: 5, gold: 1 }, color: '#FFEE58' },
  { id: 'bookshelf', name: '巨大本棚', type: 'furniture', icon: 'Library', requiredMaterials: { wood_plank: 40, wood_stick: 20, paper: 10 }, color: '#795548' },
  { id: 'chair', name: 'オフィスチェア', type: 'furniture', icon: 'Circle', requiredMaterials: { plastic: 15, steel: 5, cloth: 10, electronics: 2 }, color: '#424242' },
  { id: 'desk', name: 'ワークデスク', type: 'furniture', icon: 'Table', requiredMaterials: { wood_plank: 30, steel: 10, electronics: 5 }, color: '#546E7A' },
  { id: 'wardrobe', name: 'クローゼット', type: 'furniture', icon: 'Box', requiredMaterials: { wood_plank: 50, iron: 5, mirror: 1 }, color: '#BCAAA4' },
  { id: 'cabinet', name: 'キッチンキャビネット', type: 'furniture', icon: 'LayoutGrid', requiredMaterials: { wood_plank: 35, plastic: 10, glass: 5 }, color: '#EEEEEE' },
  { id: 'sideboard', name: 'サイドボード', type: 'furniture', icon: 'RectangleVertical', requiredMaterials: { wood_plank: 20, paint: 5, iron: 2 }, color: '#6D4C41' },
  { id: 'stool', name: '丸椅子', type: 'furniture', icon: 'Circle', requiredMaterials: { wood_stick: 10, wood_plank: 5 }, color: '#A1887F' },
  { id: 'bench', name: '室内ベンチ', type: 'furniture', icon: 'RectangleVertical', requiredMaterials: { wood_plank: 15, cloth: 5 }, color: '#8D6E63' },
  { id: 'armchair', name: '一人掛けソファ', type: 'furniture', icon: 'Sofa', requiredMaterials: { cloth: 15, cotton: 15, wood_plank: 5 }, color: '#66BB6A' },
  { id: 'chest', name: '宝箱風チェスト', type: 'furniture', icon: 'Box', requiredMaterials: { wood_plank: 20, iron: 10, gold: 2 }, color: '#FFD54F' },
  { id: 'nightstand', name: 'ナイトテーブル', type: 'furniture', icon: 'Square', requiredMaterials: { wood_plank: 10, paint: 2 }, color: '#D7CCC8' },

  // --- 家電 (Appliance) ---
  { id: 'tv', name: '8K大画面テレビ', type: 'appliance', icon: 'Tv', requiredMaterials: { electronics: 50, glass: 20, plastic: 20, carbon_fiber: 5 }, color: '#212121' },
  { id: 'fridge', name: 'スマート冷蔵庫', type: 'appliance', icon: 'Refrigerator', requiredMaterials: { iron: 40, electronics: 30, plastic: 25, steel: 10 }, color: '#CFD8DC' },
  { id: 'pc', name: 'ゲーミングPC', type: 'appliance', icon: 'Monitor', requiredMaterials: { electronics: 60, plastic: 15, glass: 10, carbon_fiber: 10 }, color: '#1A237E' },
  { id: 'microwave', name: '電子レンジ', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 15, iron: 10, plastic: 10 }, color: '#B0BEC5' },
  { id: 'oven', name: 'オーブンレンジ', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 25, iron: 20, glass: 5 }, color: '#455A64' },
  { id: 'washer', name: '全自動洗濯機', type: 'appliance', icon: 'Waves', requiredMaterials: { iron: 30, electronics: 20, plastic: 20, steel: 5 }, color: '#ECEFF1' },
  { id: 'ac', name: 'エアコン', type: 'appliance', icon: 'Cloud', requiredMaterials: { electronics: 35, plastic: 20, steel: 10 }, color: '#F5F5F5' },
  { id: 'vacuum', name: 'ロボット掃除機', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 20, plastic: 15, battery: 5 }, color: '#FF7043' },
  { id: 'speaker', name: 'サラウンドスピーカー', type: 'appliance', icon: 'Zap', requiredMaterials: { electronics: 25, plastic: 10, wood_plank: 5 }, color: '#263238' },
  { id: 'coffee_maker', name: 'エスプレッソマシン', type: 'appliance', icon: 'CupSoda', requiredMaterials: { electronics: 10, plastic: 10, iron: 5 }, color: '#3E2723' },
  { id: 'toaster', name: 'ポップアップトースター', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 5, iron: 10, plastic: 5 }, color: '#FFCA28' },
  { id: 'kettle', name: '電気ケトル', type: 'appliance', icon: 'CupSoda', requiredMaterials: { electronics: 5, plastic: 10, steel: 5 }, color: '#78909C' },
  { id: 'dishwasher', name: '食器洗い機', type: 'appliance', icon: 'Waves', requiredMaterials: { electronics: 30, iron: 20, plastic: 15 }, color: '#B0BEC5' },
  { id: 'purifier', name: '空気清浄機', type: 'appliance', icon: 'Cloud', requiredMaterials: { electronics: 15, plastic: 20, cotton: 5 }, color: '#FFFFFF' },
  { id: 'projector', name: 'ホームプロジェクター', type: 'appliance', icon: 'Monitor', requiredMaterials: { electronics: 40, glass: 15, plastic: 10 }, color: '#212121' },

  // --- 内装 (Interior) ---
  { id: 'rug', name: 'ペルシャ絨毯', type: 'interior', icon: 'Square', requiredMaterials: { cloth: 50, paint: 20, cotton: 10 }, color: '#C62828' },
  { id: 'mirror', name: '全身鏡', type: 'interior', icon: 'Circle', requiredMaterials: { glass: 25, iron: 10, gold: 2 }, color: '#B0BEC5' },
  { id: 'clock', name: '振り子時計', type: 'interior', icon: 'Clock', requiredMaterials: { electronics: 10, wood_plank: 15, glass: 5, gold: 2 }, color: '#5D4037' },
  { id: 'plant', name: '巨大観葉植物', type: 'interior', icon: 'Leaf', requiredMaterials: { stone: 10, wood_stick: 10, paper: 20, cotton: 5 }, color: '#43A047' },
  { id: 'curtain', name: '遮光カーテン', type: 'interior', icon: 'Flag', requiredMaterials: { cloth: 30, iron: 5, cotton: 10 }, color: '#3F51B5' },
  { id: 'painting', name: '名画のレプリカ', type: 'interior', icon: 'Palette', requiredMaterials: { paper: 20, paint: 30, wood_plank: 5 }, color: '#FFD54F' },
  { id: 'vase', name: '高級花瓶', type: 'interior', icon: 'CupSoda', requiredMaterials: { stone: 20, paint: 10, gold: 1 }, color: '#00ACC1' },
  { id: 'wallpaper', name: 'モダン壁紙', type: 'interior', icon: 'FileText', requiredMaterials: { paper: 50, paint: 25 }, color: '#CFD8DC' },
  { id: 'chandelier', name: 'クリスタルシャンデリア', type: 'interior', icon: 'Sparkles', requiredMaterials: { glass: 50, gold: 10, electronics: 10, diamond: 2 }, color: '#FFF9C4' },
  { id: 'aquarium', name: '大型水槽', type: 'interior', icon: 'Waves', requiredMaterials: { glass: 40, plastic: 20, electronics: 10, stone: 10 }, color: '#03A9F4' },
  { id: 'fireplace', name: '暖炉', type: 'interior', icon: 'Box', requiredMaterials: { brick: 50, stone: 30, iron: 10 }, color: '#D84315' },
  { id: 'statue', name: '石像', type: 'interior', icon: 'Trophy', requiredMaterials: { stone: 80, iron: 5 }, color: '#9E9E9E' },
  { id: 'cushion', name: 'ビーズクッション', type: 'interior', icon: 'Circle', requiredMaterials: { cloth: 20, cotton: 50 }, color: '#BA68C8' },
  { id: 'blind', name: 'ブラインド', type: 'interior', icon: 'Layout', requiredMaterials: { plastic: 30, iron: 5 }, color: '#B0BEC5' },
  { id: 'carpet', name: 'ふかふかカーペット', type: 'interior', icon: 'Square', requiredMaterials: { cloth: 40, cotton: 30 }, color: '#E1BEE7' },

  // --- 庭 (Garden) ---
  { id: 'fence', name: 'アイアンフェンス', type: 'garden', icon: 'Fence', requiredMaterials: { iron: 30, steel: 10, paint: 5 }, color: '#212121' },
  { id: 'mailbox', name: 'スマートポスト', type: 'garden', icon: 'Mail', requiredMaterials: { iron: 15, paint: 5, electronics: 5 }, color: '#F44336' },
  { id: 'gold_statue', name: '純金の像', type: 'garden', icon: 'Trophy', requiredMaterials: { gold: 50, diamond: 10, stone: 20 }, color: '#FFD600' },
  { id: 'pool', name: 'プライベートプール', type: 'garden', icon: 'Waves', requiredMaterials: { stone: 200, glass: 50, plastic: 50, electronics: 20 }, color: '#00B0FF' },
  { id: 'fountain', name: '噴水', type: 'garden', icon: 'Waves', requiredMaterials: { stone: 100, iron: 20, electronics: 15 }, color: '#81D4FA' },
  { id: 'tree', name: 'シンボルツリー', type: 'garden', icon: 'TreeDeciduous', requiredMaterials: { wood_stick: 50, stone: 20, cotton: 10 }, color: '#4CAF50' },
  { id: 'flowerbed', name: '花壇', type: 'garden', icon: 'Leaf', requiredMaterials: { brick: 30, stone: 10, paint: 5 }, color: '#EC407A' },
  { id: 'swing', name: 'ブランコ', type: 'garden', icon: 'Zap', requiredMaterials: { wood_plank: 15, iron: 10, cloth: 5 }, color: '#FF7043' },
  { id: 'gate', name: '自動門扉', type: 'garden', icon: 'DoorClosed', requiredMaterials: { steel: 40, electronics: 15, iron: 20 }, color: '#455A64' },
  { id: 'lamp_post', name: '街灯', type: 'garden', icon: 'Lamp', requiredMaterials: { iron: 20, glass: 10, electronics: 10 }, color: '#424242' },
  { id: 'bench_garden', name: 'ガーデンベンチ', type: 'garden', icon: 'RectangleVertical', requiredMaterials: { wood_plank: 25, iron: 10 }, color: '#795548' },
  { id: 'gazebo', name: 'ガゼボ', type: 'garden', icon: 'Home', requiredMaterials: { wood_plank: 60, cloth: 20, stone: 30 }, color: '#D7CCC8' },
  { id: 'pond', name: '鯉の池', type: 'garden', icon: 'Waves', requiredMaterials: { stone: 80, plastic: 30, wood_stick: 10 }, color: '#0277BD' },
  { id: 'shed', name: '物置小屋', type: 'garden', icon: 'Box', requiredMaterials: { wood_plank: 40, steel: 10, iron: 10 }, color: '#5D4037' },
  { id: 'deck', name: 'ウッドデッキ', type: 'garden', icon: 'Layout', requiredMaterials: { wood_plank: 80, wood_stick: 40, paint: 10 }, color: '#A1887F' },

  // --- その他 / ハイテク (Misc / High-tech) ---
  { id: 'smart_hub', name: 'スマートホームハブ', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 100, carbon_fiber: 20, gold: 5 }, color: '#2196F3' },
  { id: 'home_theater', name: 'ホームシアター', type: 'appliance', icon: 'Tv', requiredMaterials: { electronics: 150, cloth: 50, plastic: 50, carbon_fiber: 20 }, color: '#000000' },
  { id: 'security_cam', name: '防犯カメラ', type: 'appliance', icon: 'Monitor', requiredMaterials: { electronics: 30, glass: 10, plastic: 10 }, color: '#424242' },
  { id: 'drone_port', name: 'ドローンポート', type: 'garden', icon: 'Zap', requiredMaterials: { steel: 50, electronics: 40, carbon_fiber: 20 }, color: '#37474F' },
  { id: 'vr_room', name: 'VRルーム', type: 'interior', icon: 'Monitor', requiredMaterials: { electronics: 80, glass: 30, carbon_fiber: 15 }, color: '#311B92' },
  { id: 'wine_cellar', name: 'ワインセラー', type: 'interior', icon: 'Box', requiredMaterials: { wood_plank: 60, electronics: 30, glass: 20, steel: 10 }, color: '#4E342E' },
  { id: 'gym_set', name: 'ホームジム', type: 'interior', icon: 'Construction', requiredMaterials: { steel: 100, leather: 30, electronics: 10 }, color: '#212121' },
  { id: 'sauna', name: 'サウナ', type: 'interior', icon: 'Cloud', requiredMaterials: { wood_plank: 120, stone: 50, electronics: 20 }, color: '#BCAAA4' },
  { id: 'piano', name: 'グランドピアノ', type: 'furniture', icon: 'Music', requiredMaterials: { wood_plank: 100, paint: 50, iron: 30, gold: 5 }, color: '#000000' },
  { id: 'telescope', name: '天体望遠鏡', type: 'garden', icon: 'Search', requiredMaterials: { glass: 50, steel: 30, electronics: 20 }, color: '#78909C' },
  { id: 'safe', name: '巨大金庫', type: 'furniture', icon: 'Lock', requiredMaterials: { steel: 200, iron: 100, electronics: 50, gold: 10 }, color: '#455A64' },
  { id: 'gaming_chair', name: 'プロゲーマーチェア', type: 'furniture', icon: 'Circle', requiredMaterials: { leather: 40, plastic: 30, electronics: 10, steel: 10 }, color: '#D32F2F' },
  { id: 'bar_counter', name: 'バーカウンター', type: 'furniture', icon: 'Table', requiredMaterials: { wood_plank: 70, stone: 30, glass: 20 }, color: '#3E2723' },
  { id: 'trophy_case', name: 'トロフィーケース', type: 'furniture', icon: 'Trophy', requiredMaterials: { glass: 40, wood_plank: 30, gold: 5 }, color: '#EEEEEE' },
  { id: 'smart_mirror', name: 'スマートミラー', type: 'interior', icon: 'Monitor', requiredMaterials: { glass: 30, electronics: 40, plastic: 10 }, color: '#E1F5FE' },
  { id: 'robot_arm', name: '家事ロボットアーム', type: 'appliance', icon: 'Cpu', requiredMaterials: { electronics: 120, steel: 60, carbon_fiber: 30 }, color: '#90A4AE' },
  { id: 'hologram', name: 'ホログラム投影機', type: 'appliance', icon: 'Sparkles', requiredMaterials: { electronics: 200, glass: 50, diamond: 5 }, color: '#00E5FF' },
  { id: 'spaceship_model', name: '等身大宇宙船模型', type: 'garden', icon: 'Zap', requiredMaterials: { carbon_fiber: 100, steel: 200, electronics: 50, gold: 10 }, color: '#B0BEC5' },
  { id: 'time_capsule', name: 'タイムカプセル', type: 'garden', icon: 'Box', requiredMaterials: { steel: 50, gold: 5, diamond: 1 }, color: '#757575' },
  { id: 'secret_door', name: '隠し扉の本棚', type: 'structure', icon: 'Library', requiredMaterials: { wood_plank: 80, electronics: 20, iron: 10 }, color: '#5D4037' },
  { id: 'luxury_bath', name: 'ジャグジー風呂', type: 'interior', icon: 'Waves', requiredMaterials: { stone: 150, electronics: 40, plastic: 50, gold: 5 }, color: '#E0F7FA' },
  { id: 'pet_house', name: '豪華なペットハウス', type: 'garden', icon: 'Home', requiredMaterials: { wood_plank: 30, cloth: 10, cotton: 10 }, color: '#FFCC80' },
  { id: 'art_installation', name: '現代アート', type: 'garden', icon: 'Palette', requiredMaterials: { steel: 80, paint: 100, electronics: 20 }, color: '#E91E63' },
  { id: 'music_studio', name: '防音スタジオ', type: 'interior', icon: 'Music', requiredMaterials: { cotton: 100, cloth: 100, electronics: 50, wood_plank: 50 }, color: '#212121' },
  { id: 'zen_garden', name: '枯山水', type: 'garden', icon: 'Mountain', requiredMaterials: { stone: 300, wood_stick: 50 }, color: '#9E9E9E' },
];


export interface House {
  id: string;
  builtComponents: string[];
  color: string;
  positions?: Record<string, { x: number, z: number }>;
}

export interface GameState {
  inventory: Record<MaterialType, number>;
  houses: House[];
  activeHouseIndex: number;
  userTasks: UserTask[];
  completedTasksCount: number;
  coins: number;
}
