// src/services/api.js

// 模拟宝藏地图API
const getInitialClue = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("在古老的图书馆里找到了第一个线索...");
    }, 1000);
  });
};

const findMapFragments = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.2) {
        reject("糟糕！在寻找地图碎片时遇到了守卫！");
      } else {
        resolve("成功找到了三块地图碎片！");
      }
    }, 1500);
  });
};

const decodeAncientScript = (clue) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      if (!clue) {
        reject("没有线索可以解码!");
      }
      resolve("解码成功!宝藏在一座古老的神庙中...");
    }, 1500);
  });
};

const exploreMysteriousCave = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.3) {
        reject("洞穴坍塌了！你不得不退出来。");
      } else {
        resolve("在洞穴深处找到了古老的钥匙！");
      }
    }, 2000);
  });
};

const searchTemple = (location) => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.4) {
        reject("糟糕!遇到了神庙守卫!");
      }
      resolve("找到了一个神秘的箱子...");
    }, 2000);
  });
};

const solveTemplePuzzle = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.25) {
        reject("谜题太难了！你无法解开。");
      } else {
        resolve("成功解开了神庙的古老谜题！");
      }
    }, 1800);
  });
};

const openTreasureBox = () => {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("恭喜!你找到了传说中的宝藏!");
    }, 1000);
  });
};

const climbMistyMountain = () => {
  return new Promise((resolve, reject) => {
    setTimeout(() => {
      const random = Math.random();
      if (random < 0.35) {
        reject("山体滑坡！你不得不返回。");
      } else {
        resolve("成功登顶迷雾山脉，获得了藏宝图的最后一部分！");
      }
    }, 2200);
  });
};

const explore = (location) => {
  switch(location) {
    case 'library':
      return getInitialClue();
    case 'cave':
      return exploreMysteriousCave();
    case 'temple':
      return searchTemple();
    case 'mountain':
      return climbMistyMountain();
    default:
      return Promise.reject('未知地点');
  }
};

// 创建API对象
const TREASURE_MAP_API = {
  getInitialClue,
  findMapFragments,
  decodeAncientScript,
  exploreMysteriousCave,
  searchTemple,
  solveTemplePuzzle,
  openTreasureBox,
  climbMistyMountain,
  explore
};

// 导出API对象
export { TREASURE_MAP_API };

// 同时设置到window对象，确保全局可用
if (typeof window !== 'undefined') {
  window.TreasureMap = TREASURE_MAP_API;
}