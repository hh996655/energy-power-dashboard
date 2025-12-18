// 更新数字卡片数据并添加动画效果
function updateDataCards() {
    // 更新总发电量
    const totalGenerationEl = document.getElementById('totalGeneration');
    const newGeneration = generateRandomChange(MOCK_DATA.initial.totalGeneration, 50);
    animateValue(totalGenerationEl, parseFloat(totalGenerationEl.textContent), newGeneration, 1000);

    // 更新峰值负荷
    const peakLoadEl = document.getElementById('peakLoad');
    const newPeakLoad = generateRandomChange(MOCK_DATA.initial.peakLoad, 500);
    animateValue(peakLoadEl, parseFloat(peakLoadEl.textContent), newPeakLoad, 1000);

    // 检查是否超过预警阈值
    if (newPeakLoad > CONFIG.thresholds.peakLoad) {
        peakLoadEl.classList.add('status-warning');
    } else {
        peakLoadEl.classList.remove('status-warning');
    }

    // 更新累计用电户数
    const totalUsersEl = document.getElementById('totalUsers');
    const newTotalUsers = Math.floor(generateRandomChange(MOCK_DATA.initial.totalUsers, 100));
    animateValue(totalUsersEl, parseInt(totalUsersEl.textContent), newTotalUsers, 1000);

    // 更新可再生能源占比
    const renewablePercentageEl = document.getElementById('renewablePercentage');
    const newRenewablePercentage = generateRandomChange(MOCK_DATA.initial.renewablePercentage, 2);
    animateValue(renewablePercentageEl, parseFloat(renewablePercentageEl.textContent), newRenewablePercentage, 1000, 1);

    // 更新碳排放量
    const carbonEmissionsEl = document.getElementById('carbonEmissions');
    const newCarbonEmissions = generateRandomChange(MOCK_DATA.initial.carbonEmissions, 50);
    animateValue(carbonEmissionsEl, parseFloat(carbonEmissionsEl.textContent), newCarbonEmissions, 1000, 1);

    // 更新设备运行率
    const operatingRateEl = document.getElementById('operatingRate');
    const newOperatingRate = generateRandomChange(MOCK_DATA.initial.operatingRate, 1);
    animateValue(operatingRateEl, parseFloat(operatingRateEl.textContent), newOperatingRate, 1000, 1);

    // 更新电力需求预测
    const demandForecastEl = document.getElementById('demandForecast');
    const newDemandForecast = generateRandomChange(MOCK_DATA.initial.peakLoad * 1.05, 300);
    animateValue(demandForecastEl, parseFloat(demandForecastEl.textContent), newDemandForecast, 1000, 2);
}

// 数字动画函数
function animateValue(element, start, end, duration, decimalPlaces = 2) {
    const range = end - start;
    const increment = range / (duration / 16); // 60fps
    let current = start;
    const timer = setInterval(() => {
        current += increment;
        if ((increment > 0 && current >= end) || (increment < 0 && current <= end)) {
            current = end;
            clearInterval(timer);
        }
        if (element.tagName === 'SPAN' || element.classList.contains('card-value')) {
            // 处理不同格式的数字显示
            if (decimalPlaces === 0) {
                element.textContent = Math.floor(current).toLocaleString();
            } else {
                element.textContent = current.toFixed(decimalPlaces);
            }
        }
    }, 16);
}

// 更新设备状态滚动条
function updateEquipmentStatus() {
    const marqueeContent = document.getElementById('equipmentStatus');
    marqueeContent.innerHTML = '';

    // 更新设备状态数据
    updateEquipmentStatusData();

    // 重新生成设备状态元素
    MOCK_DATA.equipmentStatus.forEach((item, index) => {
        const equipmentItem = document.createElement('div');
        equipmentItem.className = 'equipment-item';

        const statusIcon = document.createElement('span');
        statusIcon.className = `equipment-status ${item.status}`;

        // 构建更详细的设备信息
        let equipmentInfo = `${item.name}: ${getStatusText(item.status)}`;
        if (item.location) equipmentInfo += ` | 位置: ${item.location}`;
        if (item.voltageLevel) equipmentInfo += ` | 电压: ${item.voltageLevel}`;
        if (item.capacity) equipmentInfo += ` | 容量: ${item.capacity}`;
        if (item.fuel) equipmentInfo += ` | 燃料: ${item.fuel}`;
        if (item.length) equipmentInfo += ` | 长度: ${item.length}`;

        const equipmentName = document.createElement('span');
        equipmentName.textContent = equipmentInfo;

        equipmentItem.appendChild(statusIcon);
        equipmentItem.appendChild(equipmentName);
        marqueeContent.appendChild(equipmentItem);
    });
}

// 更新设备状态数据
function updateEquipmentStatusData() {
    MOCK_DATA.equipmentStatus.forEach(item => {
        // 30% 概率随机改变设备状态
        if (Math.random() > 0.7) {
            const statuses = ['online', 'offline', 'fault'];
            item.status = statuses[Math.floor(Math.random() * statuses.length)];
        }
    });
}

// 获取状态文本
function getStatusText(status) {
    const statusMap = {
        online: '在线',
        offline: '离线',
        fault: '故障',
        warning: '预警'
    };
    return statusMap[status] || '未知';
}

// 初始化粒子系统
function initParticles() {
    if (typeof particlesJS !== 'undefined') {
        particlesJS('particles-js', CONFIG.particles);
    }
}

// 更新电网状态
function updateGridStatus() {
    const gridStatusEl = document.getElementById('gridStatus');
    const peakLoad = parseFloat(document.getElementById('peakLoad').textContent);

    // 根据峰值负荷更新电网状态
    if (peakLoad > CONFIG.thresholds.peakLoad * 1.1) {
        gridStatusEl.textContent = '紧急';
        gridStatusEl.className = 'card-value status-warning';
    } else if (peakLoad > CONFIG.thresholds.peakLoad) {
        gridStatusEl.textContent = '预警';
        gridStatusEl.className = 'card-value status-warning';
    } else {
        gridStatusEl.textContent = '正常';
        gridStatusEl.className = 'card-value status-normal';
    }
}

// 启动所有动画和更新
function startAllAnimations() {
    // 启动时钟
    updateDateTime();
    setInterval(updateDateTime, CONFIG.updateInterval.clock);

    // 启动数据卡片更新
    updateDataCards();
    setInterval(() => {
        updateDataCards();
        updateGridStatus();
    }, CONFIG.updateInterval.dataCards);

    // 启动负荷波形图更新
    updateLoadWaveformChart();
    setInterval(updateLoadWaveformChart, CONFIG.updateInterval.loadWaveform);

    // 启动仪表盘更新
    updateVoltageGauge();
    updateCurrentGauge();
    setInterval(() => {
        updateVoltageGauge();
        updateCurrentGauge();
    }, CONFIG.updateInterval.gauges);

    // 启动其他图表更新
    updateAllCharts();
    setInterval(updateAllCharts, CONFIG.updateInterval.charts);

    // 启动设备状态更新
    updateEquipmentStatus();
    setInterval(updateEquipmentStatus, CONFIG.updateInterval.equipmentStatus);

    // 初始化粒子系统
    initParticles();
}

// 更新日期时间
function updateDateTime() {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    const seconds = String(now.getSeconds()).padStart(2, '0');

    const dateTimeString = `${year}年${month}月${day}日 ${hours}:${minutes}:${seconds}`;
    document.getElementById('dateTime').textContent = dateTimeString;
}