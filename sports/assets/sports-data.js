/* ============================================================
   运动板块 · 个人记录数据文件
   后续发来实拍照片、高尔夫下场记分卡、雪场足迹与赛道记录后，
   只需要更新这里（及替换 sports/images/ 对应图片）即可生效。
   ============================================================ */
window.SPORTS_ARCHIVE = {
  racing: {
    sessions: [
      {
        date: '2026/06/04',
        track: {
          zh: '浙江国际赛车场 · 绍兴',
          hant: '浙江國際賽車場 · 紹興',
          en: 'Zhejiang International Circuit · Shaoxing'
        },
        event: {
          zh: '保时捷驾驶中心全国路演 · 锋芒跑车典范',
          hant: '保時捷駕駛中心全國路演 · 鋒芒跑車典範',
          en: 'Porsche Driving Centre National Tour'
        },
        group: {
          zh: '红组 · 全日赛道体验',
          hant: '紅組 · 全日賽道體驗',
          en: 'Red Group · Full-Day Circuit'
        },
        simLap: '1:43.913',
        simRank: {
          zh: '模拟器挑战 P2 · 距榜首 0.118s',
          hant: '模擬器挑戰 P2 · 距榜首 0.118s',
          en: 'Simulator Challenge P2 · +0.118s'
        },
        moduleCount: '6 + 1',
        hotLapCar: '718 GT4 RS CS',
        modules: {
          zh: ['911 赛道驾驶', 'Macan Turbo 金卡纳', '赛车工坊 & 模拟器', '四门跑车赛道驾驶', '911 GTS 湿地漂移', '经典 964 体验', 'GT4 RS CS 表演圈'],
          hant: ['911 賽道駕駛', 'Macan Turbo 金卡納', '賽車工坊 & 模擬器', '四門跑車賽道駕駛', '911 GTS 濕地漂移', '經典 964 體驗', 'GT4 RS CS 表演圈'],
          en: ['911 Circuit Driving', 'Macan Turbo Gymkhana', 'Motorsport Workshop & Sim', '4-Door Circuit Session', '911 GTS Wet Drift', 'Classic 964', 'GT4 RS CS Hot Lap']
        },
        cars: ['911 Carrera GTS', '911 Turbo S', '718 GT4 RS Clubsport', 'Taycan Turbo S', 'Macan Turbo', 'Classic 964 / 356']
      }
    ]
  },
  skiing: {
    // 示例：{ season: '2025–2026', resort: '长白山万达', note: '...' }
    trips: []
  },
  golf: {
    avgScore: 110,
    // 示例：{ date: '2026/03/22', year: '2026', course: '上海某球场', score: 108, par: 72, note: '...' }
    rounds: []
  },
  badminton: {
    // 示例：{ date: '2025/05/12', event: '华理院际羽毛球赛', result: '商学院院队获奖', note: '...' }
    records: []
  },
  tennis: {
    // 示例：{ date: '2026/05/01', session: '...', note: '...' }
    notes: []
  }
};
