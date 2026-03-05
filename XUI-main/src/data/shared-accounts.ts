export interface SharedAccount {
  email: string
  password: string
  country?: string
  status?: string
  time?: string
  id?: string
  type?: 'shadowrocket' | 'surge' | 'quantumult'
}

// 从account.txt提取的账号数据
export const sharedAccounts: SharedAccount[] = [
  // 简单格式账号
  {
    email: "adamlqut66@gmail.com",
    password: "!FqOKJy8",
    type: 'shadowrocket'
  },
  {
    email: "vgbqx602g@outlook.com",
    password: "!X6q7ddS",
    type: 'shadowrocket'
  },
  {
    email: "xlinkworld06@gmail.com",
    password: "A?Dd1c78e43",
    type: 'shadowrocket'
  },
  {
    email: "qbygvmqteqwev@hotmail.com",
    password: "Uqc453267",
    type: 'shadowrocket'
  },
  {
    email: "HooleyJosh@hotmail.com",
    password: "Bov597234",
    type: 'shadowrocket'
  },
  {
    email: "lynneschifflerdz1899@gmail.com",
    password: "YU4MaIn@",
    type: 'shadowrocket'
  },
  {
    email: "besnow_l@outlook.com",
    password: "eAEP6djA",
    type: 'shadowrocket'
  },
  {
    email: "theameighsh21012@21cn.com",
    password: "laomaoyun?Dd1650fc3",
    type: 'shadowrocket'
  },
  {
    email: "pittmanhans12235556@gmail.com",
    password: "T#Ajp2fp",
    type: 'shadowrocket'
  },
  {
    email: "ehijieredan@hotmail.com",
    password: "Ccdp1866dp",
    type: 'shadowrocket'
  },
  {
    email: "mekgwemettie@hotmail.com",
    password: "Ccdp1866dp",
    type: 'shadowrocket'
  },
  // JSON格式账号（精选部分）
  {
    email: "quodonnell@gmail.com",
    password: "Dd10096da",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:31:02",
    id: "96206047a4c748f598df8ae3af6b47db",
    type: 'shadowrocket'
  },
  {
    email: "david7zksmunoz@hotmail.com",
    password: "TzTx3!zd",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:19:24",
    id: "4b3f3ed118834920a24a0c6561b69653",
    type: 'shadowrocket'
  },
  {
    email: "DeborazpiHarr967@icloud.com",
    password: "x5Qt9ch9m9",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:30:51",
    id: "8000a77978fc458eae91048b109de296",
    type: 'shadowrocket'
  },
  {
    email: "jarvarisrivetteuf3409@gmail.com",
    password: "VG7j2eeg4C",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:21:19",
    id: "3544c032bca744ecb66fcae017b4e557",
    type: 'shadowrocket'
  },
  {
    email: "AllenMilliepyl879@gmail.com",
    password: "44s41NP3MD5pf3",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:13:56",
    id: "2bc91d883f16473db9cbd75adcda9dfa",
    type: 'shadowrocket'
  },
  {
    email: "BettyGarcia5be56@gmail.com",
    password: "44s4nrRa3yZnJ5",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:14:24",
    id: "67e6c5516cb347449ebb9264df246872",
    type: 'shadowrocket'
  },
  {
    email: "rosskennedyjreg5953@gmail.com",
    password: "De1Hm1h7a9",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:20:13",
    id: "2c92f37d08bc4517b063ebba98df4ad7",
    type: 'shadowrocket'
  },
  {
    email: "VedderEarlrbpjhf@gmail.com",
    password: "4PdNahXmqR",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:30:53",
    id: "91c65db6ba5d495ea5568d7338cde7dd",
    type: 'shadowrocket'
  },
  {
    email: "andersenproschvc2764@gmail.com",
    password: "FAy8cCAE8R",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:11:37",
    id: "aa17ba4e373948f8b80174d22ea5c09f",
    type: 'shadowrocket'
  },
  {
    email: "michelleqmrwi3@gmail.com",
    password: "gM7H6p96py",
    country: "未知",
    status: "正常",
    time: "2026-01-27 01:34:36",
    id: "1708e6d4ea2e4c4d8369aae4a42f22db",
    type: 'shadowrocket'
  },
  // 美国区账号
  {
    email: "jaydenbwolson@hotmail.com",
    password: "SDg17n22",
    country: "美国",
    status: "正常",
    time: "2024-07-01 01:29:37",
    id: "013a860e04c04928992f7a512e5d865b",
    type: 'shadowrocket'
  },
  {
    email: "etcsuma@hotmail.com",
    password: "b2IXL0@a",
    country: "美国",
    status: "正常",
    time: "2026-01-27 01:35:48",
    id: "3d648f092432454bb975fe4490709cd6",
    type: 'shadowrocket'
  },
  {
    email: "isaakkazmirowsk6489@icloud.com",
    password: "91BvawM#",
    country: "美国",
    status: "正常",
    time: "2026-01-27 01:35:50",
    id: "59394daaaa154edba8d53e982dbd133c",
    type: 'shadowrocket'
  },
  {
    email: "sa8ma0n0th1o@icloud.com",
    password: "5!lYi6J1",
    country: "美国",
    status: "正常",
    time: "2026-01-27 01:36:05",
    id: "d6e2b53cd1b549a284d13f200a7819a2",
    type: 'shadowrocket'
  },
  {
    email: "swilliambgb5413@icloud.com",
    password: "OIt@6f0Z",
    country: "美国",
    status: "正常",
    time: "2026-01-27 01:38:19",
    id: "979b9d56d32d4fbd87c8bf68f577fabd",
    type: 'shadowrocket'
  }
]

// 按国家/地区分组
export const accountsByRegion = {
  '美国区': sharedAccounts.filter(acc => acc.country === '美国'),
  '其他区域': sharedAccounts.filter(acc => acc.country !== '美国')
}

// 账号类型说明
export const accountTypeDescriptions = {
  shadowrocket: {
    name: 'Shadowrocket',
    description: '小火箭共享账号，适用于iOS设备',
    icon: '🚀',
    instructions: [
      '1. 在 App Store 退出当前账号',
      '2. 登录共享账号（仅用于下载 Shadowrocket）',
      '3. 下载完成后立即退出共享账号',
      '4. 重新登录您的个人账号',
      '5. 不要在设置中登录共享账号'
    ]
  },
  surge: {
    name: 'Surge',
    description: 'Surge共享账号，适用于iOS设备',
    icon: '📡',
    instructions: [
      '1. 在 App Store 退出当前账号',
      '2. 登录共享账号下载 Surge',
      '3. 下载完成后退出共享账号',
      '4. 登录个人账号使用'
    ]
  },
  quantumult: {
    name: 'Quantumult X',
    description: 'Quantumult X共享账号，适用于iOS设备',
    icon: '⚡',
    instructions: [
      '1. 在 App Store 退出当前账号',
      '2. 登录共享账号下载 Quantumult X',
      '3. 下载完成后退出共享账号',
      '4. 登录个人账号使用'
    ]
  }
}