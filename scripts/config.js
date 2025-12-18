const CONFIG = {
    // 数据更新间隔（毫秒）
    updateInterval: {
        clock: 1000,
        dataCards: 3000,
        loadWaveform: 2000,
        gauges: 2500,
        charts: 5000,
        equipmentStatus: 8000
    },

    // 预警阈值
    thresholds: {
        peakLoad: 8500, // MW
        voltage: { min: 210, max: 230 }, // kV
        current: { min: 4500, max: 5500 } // A
    },

    // 图表配置
    chartConfig: {
        // 基础颜色配置
        colors: {
            primary: '#39FF14',
            warning: '#FF4444',
            info: '#1E90FF',
            success: '#32CD32',
            secondary: '#9932CC'
        },

        // 通用图表配置
        common: {
            backgroundColor: 'rgba(0, 0, 0, 0.6)',
            borderColor: '#39FF14',
            textStyle: {
                color: '#39FF14',
                fontFamily: 'Orbitron, Courier New, monospace'
            }
        },

        // 各图表具体配置
        loadWaveform: {
            smooth: true,
            animation: true,
            dataPoints: 60 // 显示60个数据点（1小时）
        },

        gauges: {
            animation: true,
            animationDuration: 1000
        },

        heatmap: {
            mapType: 'china',
            roam: true,
            zoom: 1.2
        }
    },

    // 粒子系统配置
    particles: {
        particles: {
            number: {
                value: 80,
                density: {
                    enable: true,
                    value_area: 800
                }
            },
            color: {
                value: '#39FF14'
            },
            shape: {
                type: 'circle',
                stroke: {
                    width: 0,
                    color: '#000000'
                }
            },
            opacity: {
                value: 0.5,
                random: true,
                anim: {
                    enable: true,
                    speed: 1,
                    opacity_min: 0.1,
                    sync: false
                }
            },
            size: {
                value: 3,
                random: true,
                anim: {
                    enable: false,
                    speed: 40,
                    size_min: 0.1,
                    sync: false
                }
            },
            line_linked: {
                enable: true,
                distance: 150,
                color: '#39FF14',
                opacity: 0.4,
                width: 1
            },
            move: {
                enable: true,
                speed: 2,
                direction: 'none',
                random: false,
                straight: false,
                out_mode: 'out',
                bounce: false,
                attract: {
                    enable: false,
                    rotateX: 600,
                    rotateY: 1200
                }
            }
        },
        interactivity: {
            detect_on: 'canvas',
            events: {
                onhover: {
                    enable: true,
                    mode: 'grab'
                },
                onclick: {
                    enable: true,
                    mode: 'push'
                },
                resize: true
            },
            modes: {
                grab: {
                    distance: 140,
                    line_linked: {
                        opacity: 1
                    }
                },
                bubble: {
                    distance: 400,
                    size: 40,
                    duration: 2,
                    opacity: 8,
                    speed: 3
                },
                repulse: {
                    distance: 200,
                    duration: 0.4
                },
                push: {
                    particles_nb: 4
                },
                remove: {
                    particles_nb: 2
                }
            }
        },
        retina_detect: true
    }
};