const photos = {
  "23": {
    "src": "photos/23.jpg",
    "title": "金門，水頭古厝",
    "url": "https://commons.wikimedia.org/wiki/File:Shuitou_historical_residence_%E6%B0%B4%E9%A0%AD%E5%8F%A4%E5%8E%9D_-_panoramio.jpg",
    "author": "lienyuan lee",
    "license": "CC BY 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/3.0/"
  },
  "25": {
    "src": "photos/25.jpg",
    "title": "廈門，雙子塔夜色",
    "url": "https://commons.wikimedia.org/wiki/File:Xiamen_night_cityscape_2018_-_Flickr_-_Jaykhuang.jpg",
    "author": "Jay Huang",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "61": {
    "src": "photos/61.jpg",
    "title": "鼓浪嶼，紅瓦與海",
    "url": "https://commons.wikimedia.org/wiki/File:2018%E5%B9%B4%E7%9A%84%E9%BC%93%E6%B5%AA%E5%B1%BF.jpg",
    "author": "-森屿-",
    "license": "CC BY 2.5",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.5/"
  },
  "106": {
    "src": "photos/106.jpg",
    "title": "泉州，開元寺仁壽塔",
    "url": "https://commons.wikimedia.org/wiki/File:Renshou_Pagoda_of_Kaiyuan_Temple_(Quanzhou)_20170727.jpg",
    "author": "Tyg728",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "28": {
    "src": "photos/28.jpg",
    "title": "廈門，南普陀寺",
    "url": "https://commons.wikimedia.org/wiki/File:South_Putuo_Temple_07253-Xiamen_(48814191832).jpg",
    "author": "xiquinhosilva",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "48": {
    "src": "photos/48.jpg",
    "title": "從空中看廈門島",
    "url": "https://commons.wikimedia.org/wiki/File:Aerial_photography_Xiamen_Island.JPG",
    "author": "BreakdownDiode",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "2": {
    "src": "photos/2.jpg",
    "title": "金門，清金門鎮總兵署",
    "url": "https://commons.wikimedia.org/wiki/File:Kinmen_Qing_Military_Governor_Office_-_main_gate_-_DSCF9418.JPG",
    "author": "Vmenkov",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  },
  "12": {
    "src": "photos/12.jpg",
    "title": "金門，翟山坑道",
    "url": "https://commons.wikimedia.org/wiki/File:Jhaishan_Tunnel,_Kinmen,_Taiwan.JPG",
    "author": "(WT-shared) Shoestring",
    "license": "CC BY-SA 4.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/4.0/"
  },
  "62": {
    "src": "photos/62.jpg",
    "title": "鼓浪嶼，日光岩",
    "url": "https://commons.wikimedia.org/wiki/File:Sunlight_Rock_2.jpg",
    "author": "H2v5o68z",
    "license": "CC0",
    "licenseUrl": "https://creativecommons.org/publicdomain/zero/1.0/"
  },
  "98": {
    "src": "photos/98.jpg",
    "title": "泉州，開元寺大雄寶殿",
    "url": "https://commons.wikimedia.org/wiki/File:Quanzhou_Kaiyuan_Temple-the_Hall_of_Mahavira.jpg",
    "author": "Tom@HK",
    "license": "CC BY 2.0",
    "licenseUrl": "https://creativecommons.org/licenses/by/2.0/"
  },
  "11": {
    "src": "photos/11.jpg",
    "title": "金門，莒光樓",
    "url": "https://commons.wikimedia.org/wiki/File:Juguanglou.JPG",
    "author": "seasurfer",
    "license": "CC BY-SA 3.0",
    "licenseUrl": "https://creativecommons.org/licenses/by-sa/3.0/"
  }
};

const chapters = [
  [23, '金門', '初二到金門，晚餐後逛後浦', '落地取車，先到民宿放行李。吃完晚餐，19:30 去總兵署聽老街故事，或到莒光樓吹風看夜景。'],
  [25, '渡海', '走過坑道，傍晚渡海', '早上從翟山坑道出發，中午逛沙美。15:30 前要到水頭碼頭，來不及就少走一站，晚上留給廈門八市。'],
  [61, '鼓浪嶼', '在紅瓦屋頂之間找海', '早上搭船去鼓浪嶼，登日光岩看兩岸。回程逛中山路，提早吃飯，晚上八點一起闖《秦始皇陵》。'],
  [106, '泉州', '一場木偶戲，半天逛西街', '搭動車進泉州。買到票就看提線木偶，散場去開元寺。午餐邊走邊挑，晚上搭車回廈門。'],
  [28, '廈門', '從植物園散步到沙坡尾', '從南門搭扶梯上山，沿著雨林往西門走。午後逛南普陀寺和沙坡尾，傍晚玩《小白船1964》，再去泡湯。'],
  [48, '返家', '逛完寶可夢道館，再搭船回家', '早上先查船班，提早退房。10:00 到寶龍一城 B1 逛道館，吃完早午餐，12:15 前出發去五通碼頭，13:15 前報到。']
];
const stopPhotos = {'0-3':[2,11], '1-1':[12], '1-5':[23], '2-2':[62,61], '3-4':[106,98], '4-3':[28], '4-4':[25], '5-4':[23]};
const journeys = [
  [0,'華信 AE2073','松山 → 金門','15:40','17:00'],
  [1,'小三通','水頭 → 五通','17:00','17:30','15:30'],
  [2,'鼓浪嶼渡輪','東渡 → 三丘田','09:00','09:20'],
  [2,'鼓浪嶼渡輪','三丘田 → 廈門','14:30','15:30'],
  [3,'動車預計時段','廈門 → 泉州','08:45','09:20'],
  [3,'動車預計時段','泉州 → 廈門','20:00','20:35'],
  [5,'小三通','五通 → 水頭','14:30','15:00','13:15'],
  [5,'華信 AE1276','金門 → 松山','18:55','19:55','17:45']
];
const tripStart = Date.parse('2027-02-07T00:00:00+08:00');
const dayMs = 86400000;
function currentDay() {
  return Math.floor((Date.now() - tripStart) / dayMs);
}
function minutesLeft(day, time) {
  const [hours,minutes] = time.split(':').map(Number);
  return Math.ceil((tripStart + day * dayMs + (hours * 60 + minutes) * 60000 - Date.now()) / 60000);
}
function countdown(minutes) {
  if (!minutes) return '現在';
  return (minutes >= 60 ? Math.floor(minutes / 60) + ' 小時 ' : '') + minutes % 60 + ' 分後';
}
function refreshClock(day, days) {
  const today = currentDay();
  const next = document.getElementById('next');
  const stop = days[day].stops.find(s => minutesLeft(day,s.time.slice(0,5)) >= 0);
  const upcoming = journeys.find(([d,,,time,,report]) => d === today && minutesLeft(d,time) >= 0);
  next.hidden = day !== today || (!stop && !upcoming);
  const lines = [];
  if (!next.hidden && stop) lines.push(countdown(minutesLeft(day,stop.time.slice(0,5))) + ' ｜ ' + stop.name);
  document.querySelectorAll('#journeys a').forEach((link,i) => {
    const [d,label,route,time,,report] = journeys[i];
    const check = report && minutesLeft(d,report) >= 0;
    const left = minutesLeft(d,check ? report : time);
    const message = today === d && left >= 0 ? countdown(left) + (check ? '報到' : '出發') : '';
    link.querySelector('em').textContent = message;
    if (upcoming === journeys[i] && today === day && message) lines.push(label + ' ' + route + '　' + message);
  });
  next.textContent = lines.join('\n');
}
document.getElementById('journeys').innerHTML = journeys.map(([day,label,route,start,end,report]) =>
  `<a href="#day${day+1}"><span>2/${7+day}　${label}</span><strong>${route}</strong><b>${start} – ${end}</b><small>${report ? report+' 前抵達報到' : '預計出發與抵達時間'}</small><em></em></a>`).join('');
document.getElementById('sources').innerHTML = '<p>照片來自 Wikimedia Commons，已縮圖、壓縮並依版面裁切。各照片沿用原授權。</p>' +
  Object.values(photos).map(p => `<p><a href="${p.url}" target="_blank" rel="noopener">${p.title}</a> · ${p.author} · <a href="${p.licenseUrl}" target="_blank" rel="noopener">${p.license}</a></p>`).join('');
