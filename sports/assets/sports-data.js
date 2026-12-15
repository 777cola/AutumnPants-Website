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
    trips: [
      {
        season: '2025–2026',
        date: '2026/01/22–23',
        resort: {
          zh: '大明山万松岭滑雪场（WSL）',
          hant: '大明山萬松嶺滑雪場（WSL）',
          en: 'Daming Mountain Wansongling Ski Resort'
        },
        location: {
          zh: '浙江杭州 · 临安',
          hant: '浙江杭州 · 臨安',
          en: 'Lin\'an, Hangzhou · China'
        },
        style: {
          zh: '单板 + 双板 · 两日连滑',
          hant: '單板 + 雙板 · 兩日連滑',
          en: 'Snowboard + Skis · 2 Days'
        },
        m1Val: { zh: '单双板', hant: '單雙板', en: 'Board + Ski' },
        m1Lbl: { zh: '首日单板追日落 · 次日双板畅滑', hant: '首日單板追日落 · 次日雙板暢滑', en: 'Snowboard Day 1 · Alpine Skis Day 2' },
        m2Val: { zh: '2 天', hant: '2 天', en: '2 Days' },
        m2Lbl: { zh: '两日完整雪季行程', hant: '兩日完整雪季行程', en: 'Two-Day Mountain Trip' },
        m3Val: { zh: 'WSL', hant: 'WSL', en: 'WSL' },
        m3Lbl: { zh: '江南高山雾凇与日落雪道', hant: '江南高山霧凇與日落雪道', en: 'Alpine Rime & Sunset Runs' },
        gear: {
          zh: ['单板 Snowboard', 'Elan 双板', '晴空与日落时段'],
          hant: ['單板 Snowboard', 'Elan 雙板', '晴空與日落時段'],
          en: ['Snowboard', 'Elan Alpine Skis', 'Bluebird & Golden Hour']
        },
        highlights: {
          zh: ['高山雾凇与冰蓝大明湖', '暮色金霞肩扛雪板', '双板主雪道连贯滑行', '第十二届全国大众冰雪季（浙江分会场）'],
          hant: ['高山霧凇與冰藍大明湖', '暮色金霞肩扛雪板', '雙板主雪道連貫滑行', '第十二屆全國大眾冰雪季（浙江分會場）'],
          en: ['Rime-Frosted Alpine Lake', 'Golden Dusk Ridge Portrait', 'Full Twin-Ski Main Descent', '12th National Public Ice & Snow Season (Zhejiang)']
        }
      },
      {
        season: '2024–2025',
        date: '2025/01/05',
        resort: {
          zh: '抚顺热高乐园滑雪场',
          hant: '撫順熱高樂園滑雪場',
          en: 'Fushun Hotgo Ski Resort'
        },
        location: {
          zh: '辽宁 · 抚顺',
          hant: '遼寧 · 撫順',
          en: 'Fushun, Liaoning · China'
        },
        style: {
          zh: '双板 · 东北冬日雪场',
          hant: '雙板 · 東北冬日雪場',
          en: 'Alpine Skis · Northeast Winter'
        },
        m1Val: { zh: '双板', hant: '雙板', en: 'Alpine Skis' },
        m1Lbl: { zh: '寒冬宽阔雪道双板滑行', hant: '寒冬寬闊雪道雙板滑行', en: 'Wide Groomed Slope Runs' },
        m2Val: { zh: '1 天', hant: '1 天', en: '1 Day' },
        m2Lbl: { zh: '东北冬季雪场打卡', hant: '東北冬季雪場打卡', en: 'Winter Snowfield Session' },
        m3Val: { zh: 'Hotgo', hant: 'Hotgo', en: 'Hotgo' },
        m3Lbl: { zh: '欧式童话城堡与过山车背景', hant: '歐式童話城堡與過山車背景', en: 'Fairytale Castle Backdrop' },
        gear: {
          zh: ['双板 Alpine Skis', '魔毯上行', '雪杖控速'],
          hant: ['雙板 Alpine Skis', '魔毯上行', '雪杖控速'],
          en: ['Alpine Skis', 'Magic Carpet Lift', 'Poles & Carving']
        },
        highlights: {
          zh: ['冬雾欧式童话城堡全景', '过山车与雪坡同框', '东北冷冽晴雪体感'],
          hant: ['冬霧歐式童話城堡全景', '過山車與雪坡同框', '東北冷冽晴雪體感'],
          en: ['Misty European Castle Skyline', 'Coaster & Snow Slope Frame', 'Crisp Northeast Winter Snow']
        }
      },
      {
        season: '2023–2024',
        date: '2024/02/16',
        resort: {
          zh: '札幌手稻滑雪场（Sapporo Teine）',
          hant: '札幌手稻滑雪場（Sapporo Teine）',
          en: 'Sapporo Teine Ski Resort'
        },
        location: {
          zh: '日本北海道 · 札幌手稻区',
          hant: '日本北海道 · 札幌手稻區',
          en: 'Teine-ku, Sapporo · Hokkaido, Japan'
        },
        style: {
          zh: '单板 · 午后蓝调至夜场',
          hant: '單板 · 午後藍調至夜場',
          en: 'Snowboard · Afternoon to Night Ski'
        },
        m1Val: { zh: '单板', hant: '單板', en: 'Snowboard' },
        m1Lbl: { zh: 'Burton 单板北海道粉雪滑行', hant: 'Burton 單板北海道粉雪滑行', en: 'Burton Board on Hokkaido Snow' },
        m2Val: { zh: '1972', hant: '1972', en: '1972' },
        m2Lbl: { zh: '札幌冬奥会高山滑雪赛场', hant: '札幌冬奧會高山滑雪賽場', en: 'Sapporo Winter Olympics Venue' },
        m3Val: { zh: 'Night Ski', hant: 'Night Ski', en: 'Night Ski' },
        m3Lbl: { zh: '雪道顶端俯瞰札幌万家灯火', hant: '雪道頂端俯瞰札幌萬家燈火', en: 'Night Descent Over Sapporo Lights' },
        gear: {
          zh: ['Burton 单板', '奥林匹亚雪区', '四人缆车', '日场 + 夜场'],
          hant: ['Burton 單板', '奧林匹亞雪區', '四人纜車', '日場 + 夜場'],
          en: ['Burton Snowboard', 'Olympia Zone', 'Quad Chairlift', 'Day + Night Session']
        },
        highlights: {
          zh: ['1972 冬奥圣火台地标', '穿行白桦林的蓝调缆车', '夜滑俯瞰札幌城市灯海', '齐车高深雪进山公路'],
          hant: ['1972 冬奧聖火台地標', '穿行白樺林的藍調纜車', '夜滑俯瞰札幌城市燈海', '齊車高深雪進山公路'],
          en: ['1972 Olympic Cauldron Landmark', 'Blue-Hour White Birch Chairlift', 'Night Slope Over Sapporo Lights', 'Deep Snow-Wall Mountain Road']
        }
      }
    ]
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
