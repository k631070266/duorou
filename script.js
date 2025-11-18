// 全局变量
let currentStep = 1;
let selectedPlant = null;
let soilMixed = false;
let plantPlanted = false;

// 页面加载完成后初始化
document.addEventListener('DOMContentLoaded', function() {
    try {
        initializeNavigation();
        initializePlantSelection();
        initializeSoilMixing();
        initializePlanting();
        initializeCare();
        initializeQuiz();
        console.log('🌵 多肉小农场初始化完成！');
        
        // 隐藏加载屏幕
        setTimeout(() => {
            const loadingScreen = document.getElementById('loading-screen');
            if (loadingScreen) {
                loadingScreen.style.opacity = '0';
                setTimeout(() => {
                    loadingScreen.style.display = 'none';
                }, 500);
            }
        }, 1000);
    } catch (error) {
        console.error('❌ 页面初始化失败:', error);
        alert('页面加载出现问题，请刷新页面重试～');
    }
});

// 导航功能
function initializeNavigation() {
    // 顶部导航按钮
    document.getElementById('nav-planting').addEventListener('click', () => showSection('planting'));
    document.getElementById('nav-knowledge').addEventListener('click', () => showSection('knowledge'));
    document.getElementById('nav-quiz').addEventListener('click', () => showSection('quiz'));

    // 步骤导航按钮
    document.getElementById('prev-btn').addEventListener('click', previousStep);
    document.getElementById('next-btn').addEventListener('click', nextStep);
}

function showSection(sectionName) {
    // 隐藏所有区域
    document.querySelectorAll('.section-content').forEach(section => {
        section.classList.add('hidden');
    });
    
    // 显示选中的区域
    document.getElementById(sectionName + '-section').classList.remove('hidden');
    
    // 更新导航按钮样式
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.remove('ring-4', 'ring-green-300');
    });
    document.getElementById('nav-' + sectionName).classList.add('ring-4', 'ring-green-300');
}

// 步骤导航
function previousStep() {
    if (currentStep > 1) {
        currentStep--;
        updateStepDisplay();
    }
}

function nextStep() {
    if (currentStep < 4) {
        // 检查当前步骤是否完成
        if (canProceedToNextStep()) {
            currentStep++;
            updateStepDisplay();
            showEncouragement();
        } else {
            alert('请先完成当前步骤哦～');
        }
    }
}

function canProceedToNextStep() {
    switch (currentStep) {
        case 1: return selectedPlant !== null;
        case 2: return soilMixed;
        case 3: return plantPlanted;
        default: return true;
    }
}

function updateStepDisplay() {
    // 更新步骤标题
    const stepTitles = {
        1: 'Step 1/4：选一株可爱的多肉',
        2: 'Step 2/4：准备营养土',
        3: 'Step 3/4：种植多肉',
        4: 'Step 4/4：学习养护'
    };
    document.getElementById('step-counter').textContent = stepTitles[currentStep];
    
    // 更新步骤内容
    document.querySelectorAll('.step-content').forEach(step => {
        step.classList.remove('active');
    });
    document.getElementById('step-' + currentStep).classList.add('active');
    
    // 更新进度指示器
    document.querySelectorAll('.step-indicator').forEach((indicator, index) => {
        if (index < currentStep) {
            indicator.classList.remove('bg-gray-300');
            indicator.classList.add('bg-green-500');
        } else {
            indicator.classList.remove('bg-green-500');
            indicator.classList.add('bg-gray-300');
        }
    });
    
    // 更新导航按钮状态
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    
    if (currentStep === 1) {
        prevBtn.disabled = true;
        prevBtn.classList.add('opacity-50', 'cursor-not-allowed');
        prevBtn.classList.remove('bg-green-500', 'hover:bg-green-600', 'transform', 'hover:scale-105');
    } else {
        prevBtn.disabled = false;
        prevBtn.classList.remove('opacity-50', 'cursor-not-allowed');
        prevBtn.classList.add('bg-green-500', 'hover:bg-green-600', 'transform', 'hover:scale-105');
    }
    
    if (currentStep === 4) {
        nextBtn.textContent = '完成！';
        nextBtn.onclick = () => {
            showEncouragement('🎊', '恭喜完成！', '你现在是一个合格的多肉小园丁啦～');
            setTimeout(() => showSection('knowledge'), 2000);
        };
    } else {
        nextBtn.textContent = '下一步';
        nextBtn.onclick = nextStep;
    }
}

// 步骤1：选种功能
function initializePlantSelection() {
    document.querySelectorAll('.plant-card').forEach(card => {
        card.addEventListener('click', function() {
            // 移除其他选中状态
            document.querySelectorAll('.plant-card').forEach(c => {
                c.classList.remove('selected');
            });
            
            // 选中当前卡片
            this.classList.add('selected');
            selectedPlant = this.dataset.plant;
            
            // 显示选择反馈
            const plantNames = {
                'bear-paw': '熊童子',
                'jade': '玉露',
                'moonstone': '胧月',
                'echeveria': '石莲花'
            };
            const plantMessages = {
                'bear-paw': '你选了熊童子！它的叶子像小熊的爪子，很怕晒哦～',
                'jade': '你选了玉露！它有透明的小窗户，可以看到里面～',
                'moonstone': '你选了胧月！它像月亮一样美丽动人～',
                'echeveria': '你选了石莲花！它像玫瑰花一样优雅～'
            };
            
            showEncouragement('🌱', '选好了！', plantMessages[selectedPlant]);
            
            // 更新步骤3中的显示
            updateSelectedPlantDisplay();
        });
    });
}

function updateSelectedPlantDisplay() {
    const display = document.getElementById('selected-plant-display');
    const plantEmojis = {
        'bear-paw': '🐾',
        'jade': '💎',
        'moonstone': '🌙',
        'echeveria': '🌹'
    };
    
    if (selectedPlant && display) {
        display.textContent = plantEmojis[selectedPlant];
    }
}

// 步骤2：配土功能
function initializeSoilMixing() {
    const mixBtn = document.getElementById('mix-soil-btn');
    if (mixBtn) {
        mixBtn.addEventListener('click', function() {
            if (!soilMixed) {
                // 添加混合动画
                document.querySelectorAll('.soil-ingredient').forEach(ingredient => {
                    ingredient.classList.add('mix-animation');
                });
                
                // 禁用混合按钮
                this.disabled = true;
                this.textContent = '混合中...';
                this.classList.add('opacity-50', 'cursor-not-allowed');
                
                // 2秒后显示结果
                setTimeout(() => {
                    document.getElementById('mixed-soil-result').classList.remove('hidden');
                    soilMixed = true;
                    this.style.display = 'none';
                    showEncouragement('🌱', '土壤混合完成！', '土要松松的，方便呼吸～');
                }, 2000);
            }
        });
    }
}

// 步骤3：种植功能
function initializePlanting() {
    const plantDisplay = document.getElementById('selected-plant-display');
    if (plantDisplay) {
        plantDisplay.addEventListener('click', function() {
            if (selectedPlant && !plantPlanted) {
                // 显示种植结果
                document.getElementById('planting-result').classList.remove('hidden');
                plantPlanted = true;
                
                // 隐藏可点击的多肉
                this.style.display = 'none';
                
                showEncouragement('🌵', '种植成功！', '你的多肉朋友有新家啦～');
            }
        });
    }
}

// 步骤4：养护功能
function initializeCare() {
    // 浇水功能
    const waterBtn = document.getElementById('water-btn');
    if (waterBtn) {
        waterBtn.addEventListener('click', function() {
            const animation = document.getElementById('water-animation');
            animation.classList.remove('hidden');
            
            // 3秒后隐藏动画
            setTimeout(() => {
                animation.classList.add('hidden');
            }, 3000);
            
            showEncouragement('💧', '浇水完成！', '多肉很怕涝，10天浇一次就够啦～');
        });
    }
    
    // 光照功能
    const sunBtn = document.getElementById('sun-btn');
    if (sunBtn) {
        sunBtn.addEventListener('click', function() {
            const animation = document.getElementById('sun-animation');
            animation.classList.remove('hidden');
            
            // 3秒后隐藏动画
            setTimeout(() => {
                animation.classList.add('hidden');
            }, 3000);
            
            showEncouragement('☀️', '晒太阳啦！', '每天晒2小时太阳，夏天要遮阴哦～');
        });
    }
}

// 小测验功能
function initializeQuiz() {
    document.querySelectorAll('.quiz-option').forEach(option => {
        option.addEventListener('click', function() {
            const questionIndex = Array.from(this.closest('.quiz-question').parentNode.children).indexOf(this.closest('.quiz-question')) + 1;
            const isCorrect = this.dataset.answer === 'true';
            
            // 禁用所有选项
            this.closest('.quiz-question').querySelectorAll('.quiz-option').forEach(opt => {
                opt.disabled = true;
                opt.classList.add('cursor-not-allowed', 'opacity-50');
            });
            
            // 显示反馈
            const feedback = document.getElementById('quiz' + questionIndex + '-feedback');
            if (isCorrect) {
                this.classList.add('bg-green-200', 'border-green-400');
                feedback.innerHTML = '<div class="text-green-600 font-bold">🎉 答对啦！你真聪明～</div>';
                feedback.classList.remove('hidden');
            } else {
                this.classList.add('bg-red-200', 'border-red-400');
                feedback.innerHTML = '<div class="text-red-600 font-bold">😅 再想想～ 答案是另一个哦</div>';
                feedback.classList.remove('hidden');
                
                // 高亮正确答案
                const correctOption = Array.from(this.closest('.quiz-question').querySelectorAll('.quiz-option')).find(opt => opt.dataset.answer === 'true');
                if (correctOption) {
                    correctOption.classList.add('bg-green-200', 'border-green-400');
                }
            }
        });
    });
}

// 鼓励语弹窗
function showEncouragement(emoji = '🎉', title = '太棒了！', message = '你离拥有多肉朋友又近一步～') {
    const modal = document.getElementById('encouragement-modal');
    const emojiEl = document.getElementById('encouragement-emoji');
    const titleEl = document.getElementById('encouragement-title');
    const messageEl = document.getElementById('encouragement-message');
    
    emojiEl.textContent = emoji;
    titleEl.textContent = title;
    messageEl.textContent = message;
    
    modal.classList.remove('hidden');
    
    // 3秒后自动关闭
    setTimeout(() => {
        modal.classList.add('hidden');
    }, 3000);
}

function closeEncouragement() {
    document.getElementById('encouragement-modal').classList.add('hidden');
}

// 添加一些有趣的音效提示（可选）
function playSound(type) {
    // 这里可以添加音效播放功能
    // 由于浏览器限制，暂时不实现自动播放
    console.log('播放音效:', type);
}