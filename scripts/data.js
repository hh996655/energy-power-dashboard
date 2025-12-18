const MOCK_DATA = {
    // 初始化数据
    initial: {
        totalGeneration: 1856.3,
        peakLoad: 9250,
        totalUsers: 4562,
        gridStatus: '正常',
        voltage: 220,
        current: 5200,
        renewablePercentage: 38.5,
        carbonEmissions: 1254.6,
        operatingRate: 96.8
    },

    // 发电量分类数据（更详细分类）
    generationCategory: [
        { name: '火电-煤电', value: 856.2, unit: 'GWh', color: '#8B4513' },
        { name: '火电-气电', value: 234.5, unit: 'GWh', color: '#D2691E' },
        { name: '水电-常规', value: 423.8, unit: 'GWh', color: '#1E90FF' },
        { name: '水电-抽水蓄能', value: 156.3, unit: 'GWh', color: '#4682B4' },
        { name: '风电-陆上', value: 345.2, unit: 'GWh', color: '#32CD32' },
        { name: '风电-海上', value: 123.6, unit: 'GWh', color: '#228B22' },
        { name: '光伏-集中式', value: 256.8, unit: 'GWh', color: '#FFD700' },
        { name: '光伏-分布式', value: 145.2, unit: 'GWh', color: '#FFA500' },
        { name: '核电', value: 289.3, unit: 'GWh', color: '#9400D3' },
        { name: '生物质能', value: 89.6, unit: 'GWh', color: '#3CB371' },
        { name: '地热', value: 34.2, unit: 'GWh', color: '#FF6347' }
    ],

    // 能源来源分布数据（更详细分类）
    energyDistribution: [
        { name: '化石能源', value: 58.5, items: [
            { name: '煤炭', value: 42.3 },
            { name: '天然气', value: 16.2 }
        ]},
        { name: '可再生能源', value: 38.5, items: [
            { name: '水力', value: 18.2 },
            { name: '风力', value: 12.5 },
            { name: '光伏', value: 7.8 }
        ]},
        { name: '核能', value: 3.0 },
        { name: '其他', value: 0.0 }
    ],

    // 中国各省份电力消耗数据（更详细数据）
    provinceConsumption: [
        { name: '北京', value: 987, growth: 3.2, perCapita: 4256 },
        { name: '天津', value: 756, growth: 2.8, perCapita: 3892 },
        { name: '河北', value: 1892, growth: 4.1, perCapita: 2563 },
        { name: '山西', value: 1123, growth: 3.5, perCapita: 2987 },
        { name: '内蒙古', value: 1567, growth: 4.8, perCapita: 3215 },
        { name: '辽宁', value: 1056, growth: 3.1, perCapita: 2689 },
        { name: '吉林', value: 678, growth: 2.5, perCapita: 2456 },
        { name: '黑龙江', value: 892, growth: 2.3, perCapita: 2234 },
        { name: '上海', value: 1345, growth: 3.8, perCapita: 4892 },
        { name: '江苏', value: 2345, growth: 5.2, perCapita: 3567 },
        { name: '浙江', value: 1987, growth: 4.6, perCapita: 3892 },
        { name: '安徽', value: 1123, growth: 3.9, perCapita: 2145 },
        { name: '福建', value: 1234, growth: 4.3, perCapita: 2892 },
        { name: '江西', value: 876, growth: 3.2, perCapita: 1987 },
        { name: '山东', value: 2567, growth: 5.5, perCapita: 3215 },
        { name: '河南', value: 1789, growth: 4.2, perCapita: 1987 },
        { name: '湖北', value: 1234, growth: 3.8, perCapita: 2345 },
        { name: '湖南', value: 1123, growth: 3.5, perCapita: 2145 },
        { name: '广东', value: 3215, growth: 6.1, perCapita: 3123 },
        { name: '广西', value: 987, growth: 3.6, perCapita: 1987 },
        { name: '海南', value: 456, growth: 3.0, perCapita: 2456 },
        { name: '重庆', value: 892, growth: 3.8, perCapita: 2892 },
        { name: '四川', value: 1456, growth: 4.1, perCapita: 2345 },
        { name: '贵州', value: 789, growth: 3.4, perCapita: 1892 },
        { name: '云南', value: 1056, growth: 3.7, perCapita: 2015 },
        { name: '西藏', value: 156, growth: 2.8, perCapita: 1689 },
        { name: '陕西', value: 987, growth: 3.5, perCapita: 2567 },
        { name: '甘肃', value: 678, growth: 3.1, perCapita: 1987 },
        { name: '青海', value: 345, growth: 2.9, perCapita: 2145 },
        { name: '宁夏', value: 567, growth: 3.3, perCapita: 2345 },
        { name: '新疆', value: 892, growth: 3.9, perCapita: 2145 }
    ],

    // Top5 城市电力消耗数据（更详细）
    topCities: [
        { name: '深圳', value: 1256, growth: 6.8, category: { industrial: 45, residential: 28, commercial: 27 } },
        { name: '广州', value: 1189, growth: 6.2, category: { industrial: 42, residential: 30, commercial: 28 } },
        { name: '上海', value: 1123, growth: 5.8, category: { industrial: 38, residential: 32, commercial: 30 } },
        { name: '北京', value: 1056, growth: 5.5, category: { industrial: 35, residential: 35, commercial: 30 } },
        { name: '苏州', value: 987, growth: 5.2, category: { industrial: 55, residential: 25, commercial: 20 } },
        { name: '东莞', value: 945, growth: 5.0, category: { industrial: 52, residential: 28, commercial: 20 } },
        { name: '杭州', value: 892, growth: 4.8, category: { industrial: 40, residential: 30, commercial: 30 } }
    ],

    // 设备状态数据（更详细设备类型）
    equipmentStatus: [
        // 变电站
        { name: '华东变电站A', type: 'substation', status: 'online', location: '上海', voltageLevel: '500kV', capacity: '2000MVA' },
        { name: '华东变电站B', type: 'substation', status: 'online', location: '江苏', voltageLevel: '500kV', capacity: '2500MVA' },
        { name: '华北变电站C', type: 'substation', status: 'offline', location: '北京', voltageLevel: '220kV', capacity: '1500MVA' },
        { name: '华南变电站D', type: 'substation', status: 'online', location: '广东', voltageLevel: '500kV', capacity: '3000MVA' },

        // 发电机组
        { name: '火电机组#1', type: 'generator', status: 'online', capacity: '660MW', fuel: 'coal', location: '山东' },
        { name: '火电机组#2', type: 'generator', status: 'online', capacity: '660MW', fuel: 'coal', location: '河南' },
        { name: '水电机组#1', type: 'generator', status: 'online', capacity: '700MW', fuel: 'water', location: '湖北' },
        { name: '核电机组#1', type: 'generator', status: 'fault', capacity: '1000MW', fuel: 'nuclear', location: '浙江' },
        { name: '风电机组群#1', type: 'generator', status: 'online', capacity: '300MW', fuel: 'wind', location: '内蒙古' },
        { name: '光伏电站#1', type: 'generator', status: 'online', capacity: '200MW', fuel: 'solar', location: '青海' },

        // 输电线路
        { name: '京沪线#1', type: 'transmission', status: 'online', voltageLevel: '500kV', length: '1318km', capacity: '1500MW' },
        { name: '沪昆线#2', type: 'transmission', status: 'online', voltageLevel: '220kV', length: '2633km', capacity: '1000MW' },
        { name: '西电东送北线', type: 'transmission', status: 'warning', voltageLevel: '750kV', length: '1200km', capacity: '2000MW' },

        // 配电系统
        { name: '上海市区配电中心', type: 'distribution', status: 'online', voltageLevel: '10kV', capacity: '500MVA' },
        { name: '广州天河区配电所', type: 'distribution', status: 'online', voltageLevel: '10kV', capacity: '300MVA' },
        { name: '深圳南山区配电系统', type: 'distribution', status: 'online', voltageLevel: '10kV', capacity: '400MVA' },

        // 储能设备
        { name: '抽水蓄能电站#1', type: 'storage', status: 'online', capacity: '1200MW', location: '浙江' },
        { name: '电化学储能站#1', type: 'storage', status: 'online', capacity: '100MW', location: '北京' },
        { name: '压缩空气储能站#1', type: 'storage', status: 'online', capacity: '50MW', location: '江苏' },

        // 监控系统
        { name: '国家电网调度中心', type: 'monitoring', status: 'online', location: '北京' },
        { name: '华东电网监控中心', type: 'monitoring', status: 'online', location: '上海' },
        { name: '华南电网监控中心', type: 'monitoring', status: 'offline', location: '广州' }
    ],

    // 天气数据（影响电力消耗和可再生能源发电）
    weatherData: {
        cities: [
            { name: '北京', temperature: 18, humidity: 45, windSpeed: 12, solarRadiation: 850 },
            { name: '上海', temperature: 25, humidity: 70, windSpeed: 8, solarRadiation: 920 },
            { name: '广州', temperature: 28, humidity: 80, windSpeed: 10, solarRadiation: 980 },
            { name: '深圳', temperature: 29, humidity: 78, windSpeed: 15, solarRadiation: 1020 },
            { name: '杭州', temperature: 26, humidity: 75, windSpeed: 12, solarRadiation: 950 }
        ]
    },

    // 实时负荷历史数据（过去7天）
    loadHistory: [
        { date: '2025-12-12', peakLoad: 9120, avgLoad: 7250, minLoad: 4560 },
        { date: '2025-12-13', peakLoad: 9250, avgLoad: 7380, minLoad: 4620 },
        { date: '2025-12-14', peakLoad: 9080, avgLoad: 7190, minLoad: 4480 },
        { date: '2025-12-15', peakLoad: 9320, avgLoad: 7450, minLoad: 4710 },
        { date: '2025-12-16', peakLoad: 9210, avgLoad: 7360, minLoad: 4650 },
        { date: '2025-12-17', peakLoad: 9150, avgLoad: 7280, minLoad: 4590 },
        { date: '2025-12-18', peakLoad: 9280, avgLoad: 7420, minLoad: 4680 }
    ]
};

// 生成随机数据变化
function generateRandomChange(baseValue, range, precision = 2) {
    const change = (Math.random() - 0.5) * 2 * range;
    const newValue = baseValue + change;
    return Number(newValue.toFixed(precision));
}

// 更新发电量数据
function updateGenerationData() {
    MOCK_DATA.generationCategory.forEach(item => {
        const range = item.value * 0.05; // 5% 波动范围
        item.value = generateRandomChange(item.value, range);
    });
}

// 更新能源分布数据
function updateEnergyDistribution() {
    MOCK_DATA.energyDistribution.forEach(item => {
        item.value = generateRandomChange(item.value, 1); // 1% 波动范围
    });

    // 保证总和为100%
    const total = MOCK_DATA.energyDistribution.reduce((sum, item) => sum + item.value, 0);
    MOCK_DATA.energyDistribution.forEach(item => {
        item.value = Number(((item.value / total) * 100).toFixed(1));
    });
}

// 更新省份消耗数据
function updateProvinceConsumption() {
    MOCK_DATA.provinceConsumption.forEach(item => {
        item.value = generateRandomChange(item.value, item.value * 0.05, 0); // 5% 波动
        item.growth = generateRandomChange(item.growth, 0.5);
    });
}

// 更新Top5城市数据
function updateTopCities() {
    // 只更新排名前5的城市
    const top5 = MOCK_DATA.topCities.slice(0, 5);
    top5.forEach(item => {
        item.value = generateRandomChange(item.value, item.value * 0.05, 0);
        item.growth = generateRandomChange(item.growth, 0.5);
    });

    // 重新排序并更新
    top5.sort((a, b) => b.value - a.value);
    MOCK_DATA.topCities.splice(0, 5, ...top5);
}

// 更新设备状态
function updateEquipmentStatus() {
    MOCK_DATA.equipmentStatus.forEach(item => {
        // 15% 概率随机改变设备状态
        if (Math.random() > 0.85) {
            const statuses = ['online', 'offline', 'fault', 'warning'];
            item.status = statuses[Math.floor(Math.random() * statuses.length)];
        }
    });
}

// 更新实时负荷数据（更真实的每日模式）
function generateLoadData() {
    const data = [];
    const now = new Date();
    const hour = now.getHours();
    let baseLoad;

    // 根据时间设置不同的基础负荷（模拟每日用电模式）
    if (hour >= 6 && hour < 10) {
        baseLoad = 8500; // 早高峰
    } else if (hour >= 10 && hour < 17) {
        baseLoad = 7800; // 日间正常
    } else if (hour >= 17 && hour < 21) {
        baseLoad = 9200; // 晚高峰
    } else {
        baseLoad = 6500; // 夜间低谷
    }

    for (let i = 0; i < CONFIG.chartConfig.loadWaveform.dataPoints; i++) {
        const timestamp = new Date(now.getTime() - (CONFIG.chartConfig.loadWaveform.dataPoints - i - 1) * 60000);
        // 添加更真实的波动模式
        const timeEffect = Math.sin((timestamp.getHours() * 60 + timestamp.getMinutes()) / 60 * Math.PI / 6) * 500;
        const randomEffect = Math.random() * 300 - 150;
        const trendEffect = Math.sin(i / 8) * 400;

        const load = baseLoad + timeEffect + randomEffect + trendEffect;
        data.push({
            time: timestamp.toLocaleTimeString('zh-CN', { hour: '2-digit', minute: '2-digit' }),
            value: Math.round(Math.max(load, 5000)) // 保证不低于5000 MW
        });
    }

    return data;
}

// 更新电压和电流数据
function updateVoltageAndCurrent() {
    MOCK_DATA.initial.voltage = generateRandomChange(MOCK_DATA.initial.voltage, 5);
    MOCK_DATA.initial.current = generateRandomChange(MOCK_DATA.initial.current, 200);
}

// 更新可再生能源占比
function updateRenewablePercentage() {
    MOCK_DATA.initial.renewablePercentage = generateRandomChange(MOCK_DATA.initial.renewablePercentage, 2);
}

// 更新碳排放数据
function updateCarbonEmissions() {
    MOCK_DATA.initial.carbonEmissions = generateRandomChange(MOCK_DATA.initial.carbonEmissions, 50);
}