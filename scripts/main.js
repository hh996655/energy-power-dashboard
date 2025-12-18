// 页面加载完成后执行
document.addEventListener('DOMContentLoaded', () => {
    console.log('能源电力实时监控中心 - 系统初始化...');

    // 初始化所有图表
    initCharts();

    // 手动填充初始数据到页面
    populateInitialData();

    // 启动所有动画和数据更新
    startAllAnimations();

    // 添加窗口大小变化监听，自适应调整图表
    window.addEventListener('resize', () => {
        resizeAllCharts();
    });

    // 全屏快捷键支持
    document.addEventListener('keydown', (e) => {
        // F11 键切换全屏
        if (e.key === 'F11') {
            toggleFullscreen();
        }
        // Escape 键退出全屏
        if (e.key === 'Escape' && document.fullscreenElement) {
            document.exitFullscreen();
        }
    });

    console.log('能源电力实时监控中心 - 系统初始化完成！');
});

// 调整所有图表大小
function resizeAllCharts() {
    Object.values(CHARTS).forEach(chart => {
        if (chart && typeof chart.resize === 'function') {
            chart.resize();
        }
    });
}

// 切换全屏模式
function toggleFullscreen() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.error(`全屏模式切换失败: ${err.message}`);
        });
    } else {
        document.exitFullscreen();
    }
}

// 错误处理函数
function handleError(error, context = '未知') {
    console.error(`[${context}] 错误:`, error);
    // 可以在这里添加错误提示界面或其他处理
}

// 性能监控函数
function startPerformanceMonitoring() {
    const startTime = performance.now();
    console.log(`系统启动时间: ${startTime}`);

    // 定期检查性能
    setInterval(() => {
        const currentTime = performance.now();
        const uptime = currentTime - startTime;
        console.log(`系统运行时间: ${Math.floor(uptime / 1000)} 秒`);
    }, 60000); // 每分钟检查一次
}

// 系统状态监控
function startSystemMonitoring() {
    setInterval(() => {
        const memoryUsage = performance.memory ? performance.memory.usedJSHeapSize : 'N/A';
        const totalMemory = performance.memory ? performance.memory.totalJSHeapSize : 'N/A';
        console.log(`内存使用: ${memoryUsage} / ${totalMemory}`);
    }, 30000); // 每30秒检查一次
}

// 手动填充初始数据到页面
function populateInitialData() {
    // 填充数据卡片初始值
    document.getElementById('totalGeneration').textContent = MOCK_DATA.initial.totalGeneration.toFixed(2);
    document.getElementById('peakLoad').textContent = MOCK_DATA.initial.peakLoad.toFixed(2);
    document.getElementById('totalUsers').textContent = MOCK_DATA.initial.totalUsers.toLocaleString();
    document.getElementById('gridStatus').textContent = MOCK_DATA.initial.gridStatus;
    document.getElementById('renewablePercentage').textContent = MOCK_DATA.initial.renewablePercentage.toFixed(1);
    document.getElementById('carbonEmissions').textContent = MOCK_DATA.initial.carbonEmissions.toFixed(1);
    document.getElementById('operatingRate').textContent = MOCK_DATA.initial.operatingRate.toFixed(1);
    document.getElementById('demandForecast').textContent = (MOCK_DATA.initial.peakLoad * 1.05).toFixed(2);
}

// 初始化系统监控
function initSystemMonitoring() {
    if (typeof performance !== 'undefined') {
        startPerformanceMonitoring();
        startSystemMonitoring();
    }
}