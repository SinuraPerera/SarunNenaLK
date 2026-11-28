import React, { useState, useEffect } from 'react';
import { Sprout, Droplets, Sun, Wheat, Coins, Heart, Play, Pause, RotateCcw, Trophy, TrendingUp } from 'lucide-react';
import { Language } from './types';

interface FarmerGameProps {
  language: Language;
}

interface GameState {
  crops: {
    id: number;
    type: string;
    growth: number;
    water: number;
    health: number;
    stage: 'seed' | 'sprout' | 'growing' | 'mature' | 'harvested';
  }[];
  coins: number;
  score: number;
  day: number;
  isPlaying: boolean;
  selectedCrop: number | null;
}

const CROP_TYPES = {
  rice: { name: 'Rice', icon: '🌾', growthTime: 8, value: 50, waterNeed: 3 },
  vegetables: { name: 'Vegetables', icon: '🥬', growthTime: 5, value: 30, waterNeed: 2 },
  fruits: { name: 'Fruits', icon: '🍎', growthTime: 10, value: 80, waterNeed: 4 },
  spices: { name: 'Spices', icon: '🌶️', growthTime: 6, value: 40, waterNeed: 2 }
};

const GAME_MESSAGES = {
  en: {
    title: 'Farmer\'s Harvest Game',
    subtitle: 'Plant, grow, and harvest your crops!',
    start: 'Start Farming',
    pause: 'Pause',
    resume: 'Resume',
    reset: 'Reset Game',
    plant: 'Plant',
    water: 'Water',
    harvest: 'Harvest',
    coins: 'Coins',
    score: 'Score',
    day: 'Day',
    selectPlot: 'Select a plot to plant',
    selectCrop: 'Select crop type',
    needsWater: 'Needs water!',
    readyToHarvest: 'Ready to harvest!',
    growing: 'Growing...',
    harvested: 'Harvested!',
    gameOver: 'Game Over!',
    finalScore: 'Final Score',
    playAgain: 'Play Again',
    instructions: 'Click plots to plant crops. Water them regularly. Harvest when mature to earn coins!'
  },
  si: {
    title: 'ගොවිතැන් ක්‍රීඩාව',
    subtitle: 'බෝග වගා කර, වැඩීමට ඉඩ දෙන්න, අස්වන්න රැස් කරන්න!',
    start: 'ආරම්භ කරන්න',
    pause: 'විරාමය',
    resume: 'පිළිමුරු කරන්න',
    reset: 'යළි සකසන්න',
    plant: 'සිටුවන්න',
    water: 'ජලය දෙන්න',
    harvest: 'අස්වන්න රැස් කරන්න',
    coins: 'කාසි',
    score: 'ලකුණු',
    day: 'දිනය',
    selectPlot: 'වගා කිරීමට ඉඩක් තෝරන්න',
    selectCrop: 'බෝග වර්ගය තෝරන්න',
    needsWater: 'ජලය අවශ්‍යයි!',
    readyToHarvest: 'අස්වන්න රැස් කිරීමට සූදානම්!',
    growing: 'වැඩෙමින්...',
    harvested: 'රැස් කරන ලදී!',
    gameOver: 'ක්‍රීඩාව අවසන්!',
    finalScore: 'අවසන් ලකුණු',
    playAgain: 'නැවත ක්‍රීඩා කරන්න',
    instructions: 'බෝග සිටුවීමට ඉඩ ක්ලික් කරන්න. නිතිපතා ජලය දෙන්න. පළපුරුදු වූ විට අස්වන්න රැස් කර කාසි උපයන්න!'
  },
  ta: {
    title: 'விவசாயி விளைச்சல் விளையாட்டு',
    subtitle: 'பயிர்களை விதைத்து, வளர்த்து, அறுவடை செய்யுங்கள்!',
    start: 'தொடங்கு',
    pause: 'இடைநிறுத்து',
    resume: 'தொடர்க',
    reset: 'மீட்டமை',
    plant: 'விதை',
    water: 'தண்ணீர்',
    harvest: 'அறுவடை',
    coins: 'நாணயங்கள்',
    score: 'மதிப்பெண்',
    day: 'நாள்',
    selectPlot: 'விதைப்பதற்கு நிலம் தேர்வு செய்யவும்',
    selectCrop: 'பயிர் வகையை தேர்வு செய்யவும்',
    needsWater: 'தண்ணீர் தேவை!',
    readyToHarvest: 'அறுவடைக்கு தயார்!',
    growing: 'வளர்கிறது...',
    harvested: 'அறுவடை செய்யப்பட்டது!',
    gameOver: 'விளையாட்டு முடிந்தது!',
    finalScore: 'இறுதி மதிப்பெண்',
    playAgain: 'மீண்டும் விளையாடு',
    instructions: 'பயிர்கள் விதைக்க நிலத்தை க்ளிக் செய்யவும். தொடர்ந்து தண்ணீர் பாய்ச்சவும். முதிர்ந்தபோது அறுவடை செய்து நாணயம் சம்பாதிக்கவும்!'
  }
};

export default function FarmerGame({ language }: FarmerGameProps) {
  const t = GAME_MESSAGES[language] || GAME_MESSAGES.en;
  
  const [gameState, setGameState] = useState<GameState>({
    crops: Array(9).fill(null).map((_, i) => ({
      id: i,
      type: '',
      growth: 0,
      water: 50,
      health: 100,
      stage: 'seed'
    })),
    coins: 100,
    score: 0,
    day: 1,
    isPlaying: false,
    selectedCrop: null
  });

  const [showPlantMenu, setShowPlantMenu] = useState(false);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    let interval: number;
    
    if (gameState.isPlaying && !gameOver) {
      interval = window.setInterval(() => {
        setGameState(prev => {
          const newCrops = prev.crops.map(crop => {
            if (crop.stage === 'seed' || crop.stage === 'harvested') return crop;
            
            let newGrowth = crop.growth;
            let newWater = crop.water - 1;
            let newHealth = crop.health;
            let newStage = crop.stage;

            if (newWater < 20) {
              newHealth -= 5;
            } else if (newWater > 30 && newWater < 70) {
              newGrowth += 2;
              newHealth = Math.min(100, newHealth + 1);
            }

            if (newHealth <= 0) {
              newStage = 'seed';
              newGrowth = 0;
              newWater = 50;
              newHealth = 100;
            } else if (newGrowth >= 100) {
              newStage = 'mature';
            } else if (newGrowth >= 50) {
              newStage = 'growing';
            } else if (newGrowth >= 20) {
              newStage = 'sprout';
            }

            return { ...crop, growth: newGrowth, water: newWater, health: newHealth, stage: newStage };
          });

          const harvestedCount = newCrops.filter(c => c.stage === 'harvested').length;
          const newDay = prev.day + 1;
          
          if (newDay > 30) {
            setGameOver(true);
            return { ...prev, isPlaying: false };
          }

          return { ...prev, crops: newCrops, day: newDay };
        });
      }, 2000);
    }

    return () => clearInterval(interval);
  }, [gameState.isPlaying, gameOver]);

  const handlePlotClick = (index: number) => {
    const crop = gameState.crops[index];
    
    if (crop.stage === 'seed') {
      setGameState(prev => ({ ...prev, selectedCrop: index }));
      setShowPlantMenu(true);
    } else if (crop.stage === 'mature') {
      harvestCrop(index);
    } else {
      waterCrop(index);
    }
  };

  const plantCrop = (cropType: keyof typeof CROP_TYPES) => {
    if (gameState.selectedCrop === null) return;
    
    const cropInfo = CROP_TYPES[cropType];
    if (gameState.coins < 10) return;

    setGameState(prev => ({
      ...prev,
      crops: prev.crops.map((crop, i) => 
        i === prev.selectedCrop 
          ? { ...crop, type: cropType, growth: 0, water: 50, health: 100, stage: 'sprout' }
          : crop
      ),
      coins: prev.coins - 10,
      selectedCrop: null
    }));
    setShowPlantMenu(false);
  };

  const waterCrop = (index: number) => {
    setGameState(prev => ({
      ...prev,
      crops: prev.crops.map((crop, i) => 
        i === index 
          ? { ...crop, water: Math.min(100, crop.water + 30) }
          : crop
      ),
      coins: prev.coins - 1
    }));
  };

  const harvestCrop = (index: number) => {
    const crop = gameState.crops[index];
    if (!crop.type) return;

    const cropInfo = CROP_TYPES[crop.type as keyof typeof CROP_TYPES];
    const bonus = crop.health > 80 ? 1.5 : 1;
    const earnings = Math.floor(cropInfo.value * bonus);

    setGameState(prev => ({
      ...prev,
      crops: prev.crops.map((c, i) => 
        i === index 
          ? { ...c, stage: 'harvested', growth: 0, type: '' }
          : c
      ),
      coins: prev.coins + earnings,
      score: prev.score + earnings
    }));
  };

  const startGame = () => {
    setGameState({
      crops: Array(9).fill(null).map((_, i) => ({
        id: i,
        type: '',
        growth: 0,
        water: 50,
        health: 100,
        stage: 'seed'
      })),
      coins: 100,
      score: 0,
      day: 1,
      isPlaying: true,
      selectedCrop: null
    });
    setGameOver(false);
    setShowPlantMenu(false);
  };

  const resetGame = () => {
    setGameState(prev => ({
      ...prev,
      isPlaying: false
    }));
    setGameOver(false);
  };

  const getCropEmoji = (crop: typeof gameState.crops[0]) => {
    if (crop.stage === 'seed') return '🟫';
    if (crop.stage === 'harvested') return '🟫';
    
    const cropType = CROP_TYPES[crop.type as keyof typeof CROP_TYPES];
    if (crop.stage === 'sprout') return '🌱';
    if (crop.stage === 'growing') return '🌿';
    if (crop.stage === 'mature') return cropType?.icon || '🌾';
    
    return '🟫';
  };

  const getStageColor = (stage: string) => {
    switch (stage) {
      case 'seed': return 'bg-amber-900/30 border-amber-800/30';
      case 'sprout': return 'bg-emerald-900/30 border-emerald-700/30';
      case 'growing': return 'bg-green-800/30 border-green-700/30';
      case 'mature': return 'bg-yellow-600/30 border-yellow-500/30';
      case 'harvested': return 'bg-amber-950/30 border-amber-900/30';
      default: return 'bg-slate-800/30 border-slate-700/30';
    }
  };

  return (
    <div className="ds-card p-6 space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="text-xl font-sans font-black text-white flex items-center gap-2">
            <Wheat className="h-6 w-6 text-amber-400" />
            {t.title}
          </h3>
          <p className="text-sm text-slate-400 mt-1">{t.subtitle}</p>
        </div>
        
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-xl border border-white/5">
            <Coins className="h-4 w-4 text-amber-400" />
            <span className="text-sm font-bold text-white">{gameState.coins}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-xl border border-white/5">
            <Trophy className="h-4 w-4 text-yellow-400" />
            <span className="text-sm font-bold text-white">{gameState.score}</span>
          </div>
          <div className="flex items-center gap-2 bg-slate-900/50 px-3 py-1.5 rounded-xl border border-white/5">
            <Sun className="h-4 w-4 text-orange-400" />
            <span className="text-sm font-bold text-white">{t.day} {gameState.day}</span>
          </div>
        </div>
      </div>

      {/* Game Controls */}
      <div className="flex items-center gap-3">
        {!gameState.isPlaying && !gameOver ? (
          <button
            onClick={startGame}
            className="flex items-center gap-2 px-4 py-2 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all cursor-pointer"
          >
            <Play className="h-4 w-4" />
            {t.start}
          </button>
        ) : (
          <>
            <button
              onClick={() => setGameState(prev => ({ ...prev, isPlaying: !prev.isPlaying }))}
              className="flex items-center gap-2 px-4 py-2 bg-amber-600 hover:bg-amber-500 text-white font-bold rounded-xl transition-all cursor-pointer"
            >
              {gameState.isPlaying ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
              {gameState.isPlaying ? t.pause : t.resume}
            </button>
            <button
              onClick={resetGame}
              className="flex items-center gap-2 px-4 py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all cursor-pointer"
            >
              <RotateCcw className="h-4 w-4" />
              {t.reset}
            </button>
          </>
        )}
      </div>

      {/* Instructions */}
      <div className="bg-slate-900/30 p-4 rounded-xl border border-white/5">
        <p className="text-xs text-slate-400">{t.instructions}</p>
      </div>

      {/* Game Grid */}
      <div className="grid grid-cols-3 gap-4">
        {gameState.crops.map((crop, index) => (
          <div
            key={index}
            onClick={() => gameState.isPlaying && !gameOver && handlePlotClick(index)}
            className={`relative aspect-square rounded-2xl border-2 p-3 cursor-pointer transition-all hover:scale-105 ${getStageColor(crop.stage)} ${
              gameState.selectedCrop === index ? 'ring-2 ring-emerald-400' : ''
            } ${!gameState.isPlaying || gameOver ? 'opacity-50 cursor-not-allowed' : ''}`}
          >
            {/* Crop Display */}
            <div className="text-4xl text-center mb-2">{getCropEmoji(crop)}</div>
            
            {/* Crop Type */}
            {crop.type && (
              <div className="text-[10px] font-bold text-center text-white/80">
                {CROP_TYPES[crop.type as keyof typeof CROP_TYPES]?.name}
              </div>
            )}

            {/* Status Indicators */}
            <div className="absolute bottom-2 left-2 right-2 space-y-1">
              {/* Water Level */}
              <div className="flex items-center gap-1">
                <Droplets className="h-3 w-3 text-blue-400" />
                <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                  <div 
                    className={`h-full transition-all ${crop.water < 30 ? 'bg-red-400' : 'bg-blue-400'}`}
                    style={{ width: `${crop.water}%` }}
                  />
                </div>
              </div>
              
              {/* Growth Progress */}
              {crop.stage !== 'seed' && crop.stage !== 'harvested' && (
                <div className="flex items-center gap-1">
                  <TrendingUp className="h-3 w-3 text-green-400" />
                  <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className="h-full bg-green-400 transition-all"
                      style={{ width: `${crop.growth}%` }}
                    />
                  </div>
                </div>
              )}

              {/* Health */}
              {crop.stage !== 'seed' && crop.stage !== 'harvested' && (
                <div className="flex items-center gap-1">
                  <Heart className="h-3 w-3 text-red-400" />
                  <div className="flex-1 h-1.5 bg-slate-700 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all ${crop.health < 50 ? 'bg-red-400' : 'bg-pink-400'}`}
                      style={{ width: `${crop.health}%` }}
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Status Badge */}
            {crop.stage === 'mature' && (
              <div className="absolute top-2 right-2 bg-yellow-500 text-black text-[9px] font-bold px-1.5 py-0.5 rounded-full">
                {t.readyToHarvest}
              </div>
            )}
            {crop.water < 30 && crop.stage !== 'seed' && crop.stage !== 'harvested' && (
              <div className="absolute top-2 right-2 bg-blue-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full animate-pulse">
                {t.needsWater}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Plant Menu */}
      {showPlantMenu && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-6 max-w-md w-full mx-4 space-y-4">
            <h4 className="text-lg font-bold text-white">{t.selectCrop}</h4>
            <div className="grid grid-cols-2 gap-3">
              {Object.entries(CROP_TYPES).map(([key, crop]) => (
                <button
                  key={key}
                  onClick={() => plantCrop(key as keyof typeof CROP_TYPES)}
                  className="p-4 bg-slate-800 hover:bg-slate-700 border border-white/10 rounded-xl transition-all cursor-pointer"
                  disabled={gameState.coins < 10}
                >
                  <div className="text-3xl mb-2">{crop.icon}</div>
                  <div className="text-sm font-bold text-white">{crop.name}</div>
                  <div className="text-xs text-slate-400">{crop.value} coins</div>
                </button>
              ))}
            </div>
            <button
              onClick={() => setShowPlantMenu(false)}
              className="w-full py-2 bg-slate-700 hover:bg-slate-600 text-white font-bold rounded-xl transition-all cursor-pointer"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Game Over Screen */}
      {gameOver && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50">
          <div className="bg-slate-900 border border-white/10 rounded-2xl p-8 max-w-md w-full mx-4 space-y-6 text-center">
            <div className="text-6xl mb-4">🏆</div>
            <h4 className="text-2xl font-bold text-white">{t.gameOver}</h4>
            <div className="space-y-2">
              <div className="text-lg text-slate-300">{t.finalScore}: {gameState.score}</div>
              <div className="text-lg text-slate-300">{t.coins}: {gameState.coins}</div>
            </div>
            <button
              onClick={startGame}
              className="w-full py-3 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl transition-all cursor-pointer"
            >
              {t.playAgain}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
