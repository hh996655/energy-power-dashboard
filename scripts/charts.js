// 全局图表对象存储
const CHARTS = {};

// 初始化所有图表
function initCharts() {
    initLoadWaveformChart();
    initVoltageGauge();
    initCurrentGauge();
    initGenerationCategoryChart();
    initEnergyDistributionChart();
    initConsumptionHeatmap();
    initTopCitiesChart();
}

// 初始化实时负荷波形图
function initLoadWaveformChart() {
    const chartDom = document.getElementById('loadWaveformChart');
    CHARTS.loadWaveform = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'line',
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            boundaryGap: false,
            data: generateLoadData().map(item => item.time),
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary,
                rotate: 45
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{value} MW'
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(57, 255, 20, 0.1)'
                }
            }
        },
        series: [{
            name: '负荷',
            type: 'line',
            smooth: CONFIG.chartConfig.loadWaveform.smooth,
            data: generateLoadData().map(item => item.value),
            lineStyle: {
                color: CONFIG.chartConfig.colors.primary,
                width: 2
            },
            symbol: 'circle',
            symbolSize: 4,
            itemStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            areaStyle: {
                color: new echarts.graphic.LinearGradient(0, 0, 0, 1, [
                    { offset: 0, color: 'rgba(57, 255, 20, 0.3)' },
                    { offset: 1, color: 'rgba(57, 255, 20, 0.05)' }
                ])
            }
        }]
    };

    CHARTS.loadWaveform.setOption(option);
}

// 初始化电压仪表盘
function initVoltageGauge() {
    const chartDom = document.getElementById('voltageGauge');
    CHARTS.voltageGauge = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            formatter: '{a} <br/>{b} : {c} kV',
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
        },
        series: [{
            name: '电压',
            type: 'gauge',
            min: 200,
            max: 240,
            splitNumber: 8,
            itemStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            progress: {
                show: true,
                width: 18
            },
            pointer: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    width: 18
                }
            },
            axisTick: {
                distance: -28,
                splitNumber: 5,
                lineStyle: {
                    width: 2,
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            splitLine: {
                distance: -35,
                length: 14,
                lineStyle: {
                    width: 3,
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                distance: -20,
                color: CONFIG.chartConfig.colors.primary,
                fontSize: 12
            },
            anchor: {
                show: false
            },
            data: [{
                value: MOCK_DATA.initial.voltage,
                name: 'kV'
            }],
            title: {
                offsetCenter: [0, '-30%'],
                fontSize: 14,
                color: CONFIG.chartConfig.colors.primary
            },
            detail: {
                valueAnimation: true,
                width: '60%',
                lineHeight: 40,
                borderRadius: 8,
                offsetCenter: [0, '-15%'],
                fontSize: 32,
                fontWeight: 'bolder',
                formatter: '{value} kV',
                color: 'inherit',
                backgroundColor: 'rgba(57, 255, 20, 0.1)'
            }
        }]
    };

    CHARTS.voltageGauge.setOption(option);
}

// 初始化电流仪表盘
function initCurrentGauge() {
    const chartDom = document.getElementById('currentGauge');
    CHARTS.currentGauge = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            formatter: '{a} <br/>{b} : {c} A',
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
        },
        series: [{
            name: '电流',
            type: 'gauge',
            min: 4000,
            max: 6000,
            splitNumber: 8,
            itemStyle: {
                color: CONFIG.chartConfig.colors.info
            },
            progress: {
                show: true,
                width: 18
            },
            pointer: {
                show: false
            },
            axisLine: {
                lineStyle: {
                    width: 18
                }
            },
            axisTick: {
                distance: -28,
                splitNumber: 5,
                lineStyle: {
                    width: 2,
                    color: CONFIG.chartConfig.colors.info
                }
            },
            splitLine: {
                distance: -35,
                length: 14,
                lineStyle: {
                    width: 3,
                    color: CONFIG.chartConfig.colors.info
                }
            },
            axisLabel: {
                distance: -20,
                color: CONFIG.chartConfig.colors.info,
                fontSize: 12
            },
            anchor: {
                show: false
            },
            data: [{
                value: MOCK_DATA.initial.current,
                name: 'A'
            }],
            title: {
                offsetCenter: [0, '-30%'],
                fontSize: 14,
                color: CONFIG.chartConfig.colors.info
            },
            detail: {
                valueAnimation: true,
                width: '60%',
                lineHeight: 40,
                borderRadius: 8,
                offsetCenter: [0, '-15%'],
                fontSize: 32,
                fontWeight: 'bolder',
                formatter: '{value} A',
                color: 'inherit',
                backgroundColor: 'rgba(30, 144, 255, 0.1)'
            }
        }]
    };

    CHARTS.currentGauge.setOption(option);
}

// 初始化发电量分类图表
function initGenerationCategoryChart() {
    const chartDom = document.getElementById('generationCategoryChart');
    CHARTS.generationCategory = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow',
                shadowStyle: {
                    color: 'rgba(57, 255, 20, 0.2)'
                }
            },
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)'
        },
        grid: {
            left: '3%',
            right: '4%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'category',
            data: MOCK_DATA.generationCategory.map(item => item.name),
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary
            }
        },
        yAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{value} GWh'
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(57, 255, 20, 0.1)'
                }
            }
        },
        series: [{
            name: '发电量',
            type: 'bar',
            data: MOCK_DATA.generationCategory.map((item, index) => ({
                value: item.value,
                itemStyle: {
                    color: item.color || CONFIG.chartConfig.colors.primary
                }
            })),
            barWidth: '60%',
            label: {
                show: true,
                position: 'top',
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{c} GWh'
            }
        }]
    };

    CHARTS.generationCategory.setOption(option);
}

// 初始化能源分布图表
function initEnergyDistributionChart() {
    const chartDom = document.getElementById('energyDistributionChart');
    CHARTS.energyDistribution = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            trigger: 'item',
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            formatter: function(params) {
                let result = `${params.seriesName} <br/>${params.name} : ${params.value}% (占比 ${params.percent}%)`;
                // 如果有子项目，显示详细信息
                const item = MOCK_DATA.energyDistribution.find(d => d.name === params.name);
                if (item && item.items) {
                    result += '<br/>';
                    item.items.forEach(subItem => {
                        result += `  - ${subItem.name}: ${subItem.value}%<br/>`;
                    });
                }
                return result;
            }
        },
        legend: {
            orient: 'vertical',
            left: 'left',
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            }
        },
        series: [{
            name: '能源来源',
            type: 'pie',
            radius: ['40%', '70%'],
            avoidLabelOverlap: false,
            itemStyle: {
                borderRadius: 10,
                borderColor: '#000000',
                borderWidth: 2,
                shadowBlur: 20,
                shadowColor: 'rgba(57, 255, 20, 0.5)'
            },
            label: {
                show: true,
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{b}: {d}%'
            },
            emphasis: {
                label: {
                    show: true,
                    fontSize: 16,
                    fontWeight: 'bold'
                }
            },
            labelLine: {
                show: true,
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            data: MOCK_DATA.energyDistribution
        }]
    };

    CHARTS.energyDistribution.setOption(option);
}

// 初始化电力消耗热力图
function initConsumptionHeatmap() {
    const chartDom = document.getElementById('consumptionHeatmap');
    CHARTS.consumptionHeatmap = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            trigger: 'item',
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            formatter: function(params) {
                const province = MOCK_DATA.provinceConsumption.find(p => p.name === params.name);
                if (province) {
                    return `${params.name} <br/>电力消耗: ${params.value} MWh<br/>同比增长: ${province.growth}%<br/>人均消耗: ${province.perCapita} kWh`;
                }
                return `${params.name} : ${params.value} MWh`;
            }
        },
        visualMap: {
            min: 0,
            max: 2000,
            left: 'left',
            top: 'bottom',
            text: ['高', '低'],
            calculable: true,
            inRange: {
                color: ['#39FF14', '#1E90FF', '#9932CC']
            },
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            }
        },
        toolbox: {
            show: true,
            orient: 'vertical',
            left: 'right',
            top: 'center',
            feature: {
                dataView: { readOnly: false },
                restore: {},
                saveAsImage: {}
            },
            iconStyle: {
                color: CONFIG.chartConfig.colors.primary
            }
        },
        series: [{
            name: '电力消耗',
            type: 'map',
            mapType: 'china',
            roam: true,
            zoom: CONFIG.chartConfig.heatmap.zoom,
            label: {
                show: true,
                color: CONFIG.chartConfig.colors.primary,
                fontSize: 10
            },
            emphasis: {
                label: {
                    show: true,
                    color: CONFIG.chartConfig.colors.primary
                },
                itemStyle: {
                    areaColor: '#39FF14',
                    shadowBlur: 20,
                    shadowColor: 'rgba(57, 255, 20, 0.5)'
                }
            },
            itemStyle: {
                areaColor: 'rgba(57, 255, 20, 0.3)',
                borderColor: CONFIG.chartConfig.colors.primary,
                borderWidth: 1
            },
            data: MOCK_DATA.provinceConsumption
        }]
    };

    CHARTS.consumptionHeatmap.setOption(option);
}

// 初始化Top5城市排行图表
function initTopCitiesChart() {
    const chartDom = document.getElementById('topCitiesChart');
    CHARTS.topCities = echarts.init(chartDom);

    const option = {
        backgroundColor: CONFIG.chartConfig.common.backgroundColor,
        tooltip: {
            trigger: 'axis',
            axisPointer: {
                type: 'shadow',
                shadowStyle: {
                    color: 'rgba(57, 255, 20, 0.2)'
                }
            },
            textStyle: {
                color: CONFIG.chartConfig.colors.primary
            },
            backgroundColor: 'rgba(0, 0, 0, 0.8)',
            formatter: function(params) {
                const city = MOCK_DATA.topCities.find(c => c.name === params[0].name);
                if (city && city.category) {
                    return `${city.name} <br/>电力消耗: ${params[0].value} MWh<br/>同比增长: ${city.growth}%<br/>工业用电: ${city.category.industrial}%<br/>居民用电: ${city.category.residential}%<br/>商业用电: ${city.category.commercial}%`;
                }
                return `${params[0].name} <br/>电力消耗: ${params[0].value} MWh`;
            }
        },
        grid: {
            left: '10%',
            right: '8%',
            bottom: '3%',
            containLabel: true
        },
        xAxis: {
            type: 'value',
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{value} MWh'
            },
            splitLine: {
                lineStyle: {
                    color: 'rgba(57, 255, 20, 0.1)'
                }
            }
        },
        yAxis: {
            type: 'category',
            data: MOCK_DATA.topCities.map(item => item.name),
            axisLine: {
                lineStyle: {
                    color: CONFIG.chartConfig.colors.primary
                }
            },
            axisLabel: {
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{value}'
            }
        },
        series: [{
            name: '电力消耗',
            type: 'bar',
            data: MOCK_DATA.topCities.map(item => item.value),
            barWidth: '60%',
            itemStyle: {
                color: new echarts.graphic.LinearGradient(1, 0, 0, 0, [
                    { offset: 0, color: CONFIG.chartConfig.colors.warning },
                    { offset: 1, color: CONFIG.chartConfig.colors.primary }
                ]),
                borderRadius: [0, 4, 4, 0]
            },
            label: {
                show: true,
                position: 'right',
                color: CONFIG.chartConfig.colors.primary,
                formatter: '{c} MWh'
            },
            animation: true,
            animationDuration: 1000,
            animationEasing: 'cubicOut'
        }]
    };

    CHARTS.topCities.setOption(option);
}

// 更新所有图表
function updateAllCharts() {
    updateLoadWaveformChart();
    updateVoltageGauge();
    updateCurrentGauge();
    updateGenerationCategoryChart();
    updateEnergyDistributionChart();
    updateConsumptionHeatmap();
    updateTopCitiesChart();
}

// 更新实时负荷波形图
function updateLoadWaveformChart() {
    if (!CHARTS.loadWaveform) return;

    const loadData = generateLoadData();
    CHARTS.loadWaveform.setOption({
        xAxis: {
            data: loadData.map(item => item.time)
        },
        series: [{
            data: loadData.map(item => item.value)
        }]
    });
}

// 更新电压仪表盘
function updateVoltageGauge() {
    if (!CHARTS.voltageGauge) return;

    const newValue = generateRandomChange(MOCK_DATA.initial.voltage, 5);
    CHARTS.voltageGauge.setOption({
        series: [{
            data: [{
                value: newValue
            }]
        }]
    });
}

// 更新电流仪表盘
function updateCurrentGauge() {
    if (!CHARTS.currentGauge) return;

    const newValue = generateRandomChange(MOCK_DATA.initial.current, 200);
    CHARTS.currentGauge.setOption({
        series: [{
            data: [{
                value: newValue
            }]
        }]
    });
}

// 更新发电量分类图表
function updateGenerationCategoryChart() {
    if (!CHARTS.generationCategory) return;

    updateGenerationData();
    CHARTS.generationCategory.setOption({
        series: [{
            data: MOCK_DATA.generationCategory.map(item => item.value)
        }]
    });
}

// 更新能源分布图表
function updateEnergyDistributionChart() {
    if (!CHARTS.energyDistribution) return;

    updateEnergyDistribution();
    CHARTS.energyDistribution.setOption({
        series: [{
            data: MOCK_DATA.energyDistribution
        }]
    });
}

// 更新电力消耗热力图
function updateConsumptionHeatmap() {
    if (!CHARTS.consumptionHeatmap) return;

    updateProvinceConsumption();
    CHARTS.consumptionHeatmap.setOption({
        series: [{
            data: MOCK_DATA.provinceConsumption
        }]
    });
}

// 更新Top5城市排行图表
function updateTopCitiesChart() {
    if (!CHARTS.topCities) return;

    updateTopCities();
    CHARTS.topCities.setOption({
        yAxis: {
            data: MOCK_DATA.topCities.map(item => item.name)
        },
        series: [{
            data: MOCK_DATA.topCities.map(item => item.value)
        }]
    });
}