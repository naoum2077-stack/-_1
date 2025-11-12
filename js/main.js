class ProfessionalTraderAI {
    constructor() {
        // تحميل مفتاح API من localStorage أو استخدام المفتاح الافتراضي
        this.apiKey = localStorage.getItem('traderApiKey') || '7e47aed16d534522a56be87f76f2029d';
        this.baseURL = 'https://api.twelvedata.com';
        this.timeframeSettings = {
            '1min': { rsi: 9, macdFast: 7, macdSlow: 14, macdSignal: 5, stochasticK: 7, stochasticD: 3 },
            '5min': { rsi: 11, macdFast: 10, macdSlow: 20, macdSignal: 7, stochasticK: 9, stochasticD: 4 },
            '15min': { rsi: 13, macdFast: 12, macdSlow: 24, macdSignal: 8, stochasticK: 12, stochasticD: 5 },
            '30min': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 },
            '45min': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 },
            '1h': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 },
            '2h': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 },
            '4h': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 },
            '1day': { rsi: 14, macdFast: 12, macdSlow: 26, macdSignal: 9, stochasticK: 14, stochasticD: 6 }
        };
        this.currentData = null;
    }

    // ... (بقية دوال الكلاس كما هي) ...
    async analyzeMarket(pair, timeframe) {
        try {
            console.log(`بدء التحليل لـ ${pair} على الإطار ${timeframe}`);
            
            // جلب البيانات الحقيقية من Twelve Data API
            const data = await this.fetchRealTimeData(pair, timeframe);
            
            if (!data || !data.values || data.values.length === 0) {
                throw new Error('لا توجد بيانات كافية للتحليل');
            }

            console.log('تم جلب البيانات بنجاح:', data.values.length + ' شمعة');
            
            // حفظ البيانات الحالية للرسم البياني
            this.currentData = data.values;
            
            // تحليل احترافي متقدم
            const analysis = this.professionalAnalysis(data.values, timeframe, pair);
            return analysis;

        } catch (error) {
            console.error('خطأ في التحليل:', error);
            throw error;
        }
    }

    async fetchRealTimeData(pair, timeframe) {
        const symbol = this.formatSymbol(pair);
        const url = `${this.baseURL}/time_series?symbol=${symbol}&interval=${timeframe}&outputsize=50&apikey=${this.apiKey}`;

        console.log(`جلب البيانات من: ${url}`);

        const response = await fetch(url);
        if (!response.ok) {
            throw new Error(`فشل في جلب البيانات من الخادم: ${response.status}`);
        }

        const data = await response.json();
        
        if (data.status === 'error') {
            throw new Error(data.message || 'خطأ في API');
        }

        if (!data.values || data.values.length === 0) {
            throw new Error('لا توجد بيانات متاحة للزوج المحدد');
        }

        return data;
    }

    formatSymbol(pair) {
        // تحويل أزواج العملات إلى التنسيق الصحيح لـ Twelve Data
        const symbolMap = {
            'EUR/USD': 'EUR/USD',
            'AUD/CAD': 'AUD/CAD',
            'AUD/CHF': 'AUD/CHF',
            'AUD/JPY': 'AUD/JPY',
            'AUD/NZD': 'AUD/NZD',
            'AUD/USD': 'AUD/USD',
            'CAD/CHF': 'CAD/CHF',
            'CAD/JPY': 'CAD/JPY',
            'CHF/JPY': 'CHF/JPY',
            'EUR/CHF': 'EUR/CHF',
            'EUR/GBP': 'EUR/GBP',
            'EUR/JPY': 'EUR/JPY',
            'EUR/NZD': 'EUR/NZD',
            'GBP/AUD': 'GBP/AUD',
            'GBP/JPY': 'GBP/JPY',
            'GBP/USD': 'GBP/USD',
            'USD/CAD': 'USD/CAD',
            'USD/CHF': 'USD/CHF',
            'USD/JPY': 'USD/JPY',
            'USD/INR': 'USD/INR',
            'USD/IDR': 'USD/IDR',
            'USD/BDT': 'USD/BDT',
            'USD/BRL': 'USD/BRL',
            'USD/MXN': 'USD/MXN',
            'EUR/RUB': 'EUR/RUB',
            'XAU/USD': 'XAU/USD'
        };
        
        const formattedSymbol = symbolMap[pair];
        if (!formattedSymbol) {
            throw new Error(`الزوج ${pair} غير مدعوم`);
        }
        
        return formattedSymbol;
    }

    professionalAnalysis(candles, timeframe, pair) {
        const settings = this.timeframeSettings[timeframe];
        const recentCandles = candles.slice(0, 30); // آخر 30 شمعة

        console.log(`تحليل ${recentCandles.length} شمعة لـ ${pair}`);

        // تحليل الشموع اليابانية
        const candleAnalysis = this.analyzeCandles(recentCandles);
        
        // تحليل المؤشرات الفنية
        const rsi = this.calculateRSI(recentCandles, settings.rsi);
        const macd = this.calculateMACD(recentCandles, settings.macdFast, settings.macdSlow, settings.macdSignal);
        const stochastic = this.calculateStochastic(recentCandles, settings.stochasticK, settings.stochasticD);
        
        // تحليل الدعم والمقاومة
        const supportResistance = this.analyzeSupportResistance(recentCandles);
        
        // تحليل السيولة
        const liquidityAnalysis = this.analyzeLiquidity(recentCandles);
        
        // اتخاذ القرار النهائي بمستوى متداول محترف
        return this.makeProfessionalDecision({
            candleAnalysis,
            rsi,
            macd,
            stochastic,
            supportResistance,
            liquidityAnalysis,
            timeframe,
            pair
        });
    }

    analyzeCandles(candles) {
        let bullishCount = 0;
        let bearishCount = 0;
        let totalBodySize = 0;
        let totalVolume = 0;
        
        candles.forEach(candle => {
            const open = parseFloat(candle.open);
            const close = parseFloat(candle.close);
            const high = parseFloat(candle.high);
            const low = parseFloat(candle.low);
            const volume = parseFloat(candle.volume || 0);
            
            const bodySize = Math.abs(close - open);
            totalBodySize += bodySize;
            totalVolume += volume;
            
            if (close > open) {
                bullishCount++;
            } else if (close < open) {
                bearishCount++;
            }
        });

        const avgBodySize = totalBodySize / candles.length;
        const avgVolume = totalVolume / candles.length;
        const bullishRatio = bullishCount / candles.length;
        const bearishRatio = bearishCount / candles.length;

        return {
            bullishRatio,
            bearishRatio,
            avgBodySize,
            avgVolume,
            strength: this.calculateStrength(bullishRatio, bearishRatio, avgBodySize)
        };
    }

    calculateRSI(candles, period) {
        if (candles.length < period + 1) {
            return { value: 50, signal: 'neutral' };
        }

        const closes = candles.map(c => parseFloat(c.close));
        let gains = 0;
        let losses = 0;

        for (let i = 1; i <= period; i++) {
            const difference = closes[i] - closes[i - 1];
            if (difference >= 0) {
                gains += difference;
            } else {
                losses -= difference;
            }
        }

        const avgGain = gains / period;
        const avgLoss = losses / period;
        
        if (avgLoss === 0) {
            return { value: 100, signal: 'overbought' };
        }
        
        const rs = avgGain / avgLoss;
        const rsi = 100 - (100 / (1 + rs));

        let signal = 'neutral';
        if (rsi > 70) signal = 'overbought';
        else if (rsi < 30) signal = 'oversold';

        return { value: Math.round(rsi * 100) / 100, signal };
    }

    calculateMACD(candles, fastPeriod, slowPeriod, signalPeriod) {
        const closes = candles.map(c => parseFloat(c.close));
        
        if (closes.length < slowPeriod) {
            return { macdLine: 0, signalLine: 0, histogram: 0, signal: 'neutral' };
        }

        const fastEMA = this.calculateEMA(closes, fastPeriod);
        const slowEMA = this.calculateEMA(closes, slowPeriod);
        
        // احتساب MACD Line
        const macdLine = fastEMA[fastEMA.length - 1] - slowEMA[slowEMA.length - 1];
        
        // احتساب Signal Line
        const macdValues = [];
        for (let i = 0; i < Math.min(fastEMA.length, slowEMA.length); i++) {
            macdValues.push(fastEMA[i] - slowEMA[i]);
        }
        
        const signalLineValues = this.calculateEMA(macdValues.slice(-signalPeriod * 3), signalPeriod);
        const signalLine = signalLineValues[signalLineValues.length - 1] || 0;
        
        const histogram = macdLine - signalLine;

        let signal = 'neutral';
        if (macdLine > signalLine && histogram > 0) signal = 'bullish';
        else if (macdLine < signalLine && histogram < 0) signal = 'bearish';

        return { 
            macdLine: Math.round(macdLine * 10000) / 10000, 
            signalLine: Math.round(signalLine * 10000) / 10000, 
            histogram: Math.round(histogram * 10000) / 10000, 
            signal 
        };
    }

    calculateStochastic(candles, kPeriod, dPeriod) {
        if (candles.length < kPeriod) {
            return { k: 50, signal: 'neutral' };
        }

        const recent = candles.slice(0, kPeriod);
        const currentClose = parseFloat(recent[0].close);
        const high = Math.max(...recent.map(c => parseFloat(c.high)));
        const low = Math.min(...recent.map(c => parseFloat(c.low)));
        
        if (high === low) {
            return { k: 50, signal: 'neutral' };
        }
        
        const k = ((currentClose - low) / (high - low)) * 100;
        
        let signal = 'neutral';
        if (k > 80) signal = 'overbought';
        else if (k < 20) signal = 'oversold';

        return { k: Math.round(k * 100) / 100, signal };
    }

    calculateEMA(data, period) {
        if (data.length === 0) return [];
        
        const k = 2 / (period + 1);
        let ema = [data[0]];
        
        for (let i = 1; i < data.length; i++) {
            ema.push(data[i] * k + ema[i - 1] * (1 - k));
        }
        
        return ema;
    }

    analyzeSupportResistance(candles) {
        const highs = candles.map(c => parseFloat(c.high));
        const lows = candles.map(c => parseFloat(c.low));
        
        const resistance = Math.max(...highs);
        const support = Math.min(...lows);
        const currentPrice = parseFloat(candles[0].close);
        
        const distanceToResistance = ((resistance - currentPrice) / currentPrice) * 100;
        const distanceToSupport = ((currentPrice - support) / currentPrice) * 100;

        return {
            resistance: Math.round(resistance * 10000) / 10000,
            support: Math.round(support * 10000) / 10000,
            currentPrice: Math.round(currentPrice * 10000) / 10000,
            distanceToResistance: Math.round(distanceToResistance * 100) / 100,
            distanceToSupport: Math.round(distanceToSupport * 100) / 100,
            strength: this.calculateSupportResistanceStrength(distanceToResistance, distanceToSupport)
        };
    }

    analyzeLiquidity(candles) {
        const volumes = candles.map(c => parseFloat(c.volume || 1));
        const avgVolume = volumes.reduce((a, b) => a + b, 0) / volumes.length;
        const currentVolume = volumes[0];
        
        const volumeRatio = currentVolume / avgVolume;
        
        return {
            volumeRatio: Math.round(volumeRatio * 100) / 100,
            liquidity: volumeRatio > 1.5 ? 'high' : volumeRatio < 0.5 ? 'low' : 'normal'
        };
    }

    calculateStrength(bullishRatio, bearishRatio, avgBodySize) {
        const ratioDifference = Math.abs(bullishRatio - bearishRatio);
        const bodySizeThreshold = this.getBodySizeThreshold();
        
        if (ratioDifference > 0.3 && avgBodySize > bodySizeThreshold * 2) return 'strong';
        if (ratioDifference > 0.15 && avgBodySize > bodySizeThreshold) return 'moderate';
        return 'weak';
    }

    getBodySizeThreshold() {
        return 0.0002; // عتبة حجم الجسم للعملات
    }

    calculateSupportResistanceStrength(distRes, distSup) {
        const minDist = Math.min(distRes, distSup);
        if (minDist < 0.3) return 'strong';
        if (minDist < 0.8) return 'moderate';
        return 'weak';
    }

    makeProfessionalDecision(analysis) {
        const {
            candleAnalysis,
            rsi,
            macd,
            stochastic,
            supportResistance,
            liquidityAnalysis,
            pair
        } = analysis;

        let score = 0;
        const reasons = [];

        // تحليل الشموع (35% من القرار)
        if (candleAnalysis.strength === 'strong') {
            if (candleAnalysis.bullishRatio > 0.6) {
                score += 35;
                reasons.push('🔵 قوة شراء قوية في تشكيل الشموع');
            } else if (candleAnalysis.bearishRatio > 0.6) {
                score -= 35;
                reasons.push('🔴 ضغط بيع قوي في تشكيل الشموع');
            }
        } else if (candleAnalysis.strength === 'moderate') {
            if (candleAnalysis.bullishRatio > 0.55) {
                score += 20;
                reasons.push('🔵 إشارات شراء معتدلة في الشموع');
            } else if (candleAnalysis.bearishRatio > 0.55) {
                score -= 20;
                reasons.push('🔴 إشارات بيع معتدلة في الشموع');
            }
        }

        // تحليل RSI (20% من القرار)
        if (rsi.signal === 'oversold') {
            score += 20;
            reasons.push('🔄 RSI في منطقة ذروة البيع (' + rsi.value + ')');
        } else if (rsi.signal === 'overbought') {
            score -= 20;
            reasons.push('🔄 RSI في منطقة ذروة الشراء (' + rsi.value + ')');
        } else {
            reasons.push('🔄 RSI في منطقة محايدة (' + rsi.value + ')');
        }

        // تحليل MACD (25% من القرار)
        if (macd.signal === 'bullish') {
            score += 25;
            reasons.push('📈 MACD يؤكد الاتجاه الصاعد');
        } else if (macd.signal === 'bearish') {
            score -= 25;
            reasons.push('📉 MACD يؤكد الاتجاه الهابط');
        } else {
            reasons.push('📊 MACD في حالة اتزان');
        }

        // تحليل Stochastic (10% من القرار)
        if (stochastic.signal === 'oversold') {
            score += 10;
            reasons.push('⚡ Stochastic في منطقة التشبع بالبيع (' + stochastic.k + ')');
        } else if (stochastic.signal === 'overbought') {
            score -= 10;
            reasons.push('⚡ Stochastic في منطقة التشبع بالشراء (' + stochastic.k + ')');
        }

        // تحليل السيولة (10% من القرار)
        if (liquidityAnalysis.liquidity === 'high') {
            score += 10;
            reasons.push('💧 سيولة عالية تدعم حركة السعر');
        } else if (liquidityAnalysis.liquidity === 'low') {
            score -= 10;
            reasons.push('💧 سيولة منخفضة تشير إلى حذر السوق');
        }

        // تحديد القرار النهائي
        let recommendation, confidence, className;
        
        if (score >= 25) {
            recommendation = 'شراء 🔵';
            className = 'buy';
            confidence = Math.min(95, 55 + Math.abs(score));
            reasons.unshift('🎯 تحليل متعمق يشير إلى فرصة شراء قوية');
        } else if (score <= -25) {
            recommendation = 'بيع 🔴';
            className = 'sell';
            confidence = Math.min(95, 55 + Math.abs(score));
            reasons.unshift('🎯 تحليل متعمق يشير إلى فرصة بيع قوية');
        } else {
            recommendation = 'انتظار ⚪';
            className = 'wait';
            confidence = Math.max(40, 100 - Math.abs(score));
            reasons.unshift('🎯 السوق في حالة اتزان - الانتظار أفضل خيار');
        }

        return {
            recommendation,
            confidence: Math.round(confidence),
            className,
            reasons,
            timestamp: new Date().toLocaleString('ar-EG'),
            pair: pair,
            currentPrice: supportResistance.currentPrice,
            details: {
                price: supportResistance.currentPrice,
                candleStrength: candleAnalysis.strength,
                rsiValue: rsi.value,
                macdSignal: macd.signal,
                stochasticValue: stochastic.k,
                supportResistanceStrength: supportResistance.strength,
                liquidity: liquidityAnalysis.liquidity
            }
        };
    }

    async testAPI() {
        try {
            const testUrl = `${this.baseURL}/time_series?symbol=EUR/USD&interval=1min&outputsize=1&apikey=${this.apiKey}`;
            const response = await fetch(testUrl);
            const data = await response.json();
            return data.status !== 'error';
        } catch (error) {
            return false;
        }
    }

    // إنشاء رسم بياني مبسط للسعر
    createPriceChart(canvasId, candles) {
        const canvas = document.getElementById(canvasId);
        if (!canvas) return;
        
        const ctx = canvas.getContext('2d');
        const width = canvas.width;
        const height = canvas.height;
        
        // تنظيف canvas
        ctx.clearRect(0, 0, width, height);
        
        if (!candles || candles.length < 2) return;
        
        // استخراج الأسعار
        const prices = candles.map(c => parseFloat(c.close)).reverse(); // عكس البيانات لعرضها من اليسار لليمين
        const maxPrice = Math.max(...prices);
        const minPrice = Math.min(...prices);
        const priceRange = maxPrice - minPrice;
        
        // إعدادات الرسم
        const padding = 20;
        const chartWidth = width - 2 * padding;
        const chartHeight = height - 2 * padding;
        
        // رسم الشبكة
        ctx.strokeStyle = 'rgba(255, 255, 255, 0.1)';
        ctx.lineWidth = 1;
        
        // الخطوط الأفقية
        for (let i = 0; i <= 4; i++) {
            const y = padding + (i * chartHeight / 4);
            ctx.beginPath();
            ctx.moveTo(padding, y);
            ctx.lineTo(width - padding, y);
            ctx.stroke();
        }
        
        // رسم خط السعر
        ctx.beginPath();
        ctx.strokeStyle = '#3b82f6';
        ctx.lineWidth = 2;
        
        for (let i = 0; i < prices.length; i++) {
            const x = padding + (i * chartWidth / (prices.length - 1));
            const y = padding + chartHeight - ((prices[i] - minPrice) / priceRange * chartHeight);
            
            if (i === 0) {
                ctx.moveTo(x, y);
            } else {
                ctx.lineTo(x, y);
            }
        }
        
        ctx.stroke();
        
        // إضافة نقاط على الخط
        ctx.fillStyle = '#3b82f6';
        for (let i = 0; i < prices.length; i += Math.floor(prices.length / 5)) {
            const x = padding + (i * chartWidth / (prices.length - 1));
            const y = padding + chartHeight - ((prices[i] - minPrice) / priceRange * chartHeight);
            
            ctx.beginPath();
            ctx.arc(x, y, 3, 0, 2 * Math.PI);
            ctx.fill();
        }
    }
}

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', async function() {
    const traderAI = new ProfessionalTraderAI();
    const analyzeBtn = document.getElementById('analyzeBtn');
    const loadingElement = document.getElementById('loading');
    const resultElement = document.getElementById('analysisResult');
    const chartContainer = document.getElementById('chartContainer');
    const currentPriceElement = document.getElementById('currentPrice');
    const apiKeyInput = document.getElementById('apiKey');
    const saveApiBtn = document.getElementById('saveApiBtn');
    const apiTimestamp = document.getElementById('apiTimestamp');
    const apiStatus = document.getElementById('apiStatus');
    const currencyPairSelect = document.getElementById('currencyPair');
    const timeFrameSelect = document.getElementById('timeFrame');

    // **التحسين: تحميل مفتاح API عند بدء التشغيل**
    apiKeyInput.value = traderAI.apiKey;
    if (traderAI.apiKey.endsWith('2029d')) {
        apiTimestamp.textContent = `آخر تحديث: ${new Date().toLocaleString('ar-EG')} (مفتاح افتراضي)`;
    } else {
        apiTimestamp.textContent = `آخر تحديث: ${new Date().toLocaleString('ar-EG')} (مفتاح محفوظ)`;
    }


    // إخفاء التوصية عند تغيير الزوج أو الإطار الزمني
    function hideRecommendation() {
        resultElement.innerHTML = `
            <p>اختر زوج العملة والإطار الزمني ثم اضغط على "ابدأ التحليل الذكي"</p>
            <p style="font-size: 0.9rem; opacity: 0.7; margin-top: 10px;">
                يتم التحليل باستخدام بيانات حقيقية من Twelve Data API
            </p>
        `;
        chartContainer.classList.add('hidden');
    }

    currencyPairSelect.addEventListener('change', hideRecommendation);
    timeFrameSelect.addEventListener('change', hideRecommendation);

    // اختبار الاتصال بالـ API
    async function testConnection() {
        apiStatus.innerHTML = '🔄 جاري التحقق من اتصال API...';
        const isConnected = await traderAI.testAPI();
        if (isConnected) {
            apiStatus.innerHTML = '✅ اتصال API نشط وجاهز للعمل';
            apiStatus.style.color = 'var(--success)';
        } else {
            apiStatus.innerHTML = '❌ مشكلة في اتصال API - يرجى التحقق من المفتاح';
            apiStatus.style.color = 'var(--danger)';
        }
    }

    // اختبار الاتصال عند التحميل
    await testConnection();

    analyzeBtn.addEventListener('click', async function() {
        const pair = currencyPairSelect.value;
        const timeframe = timeFrameSelect.value;
        
        analyzeBtn.disabled = true;
        loadingElement.style.display = 'block';
        resultElement.style.display = 'none';
        chartContainer.classList.add('hidden');

        try {
            const analysis = await traderAI.analyzeMarket(pair, timeframe);
            displayAnalysisResult(analysis);
            
            // عرض الرسم البياني والسعر الحالي
            if (traderAI.currentData) {
                currentPriceElement.textContent = `السعر الحالي: ${analysis.currentPrice}`;
                
                // إنشاء عنصر canvas للرسم البياني
                const chartElement = document.getElementById('priceChart');
                chartElement.innerHTML = '';
                const canvas = document.createElement('canvas');
                canvas.width = chartElement.offsetWidth;
                canvas.height = chartElement.offsetHeight;
                canvas.id = 'priceCanvas';
                chartElement.appendChild(canvas);
                
                // رسم البيانات
                traderAI.createPriceChart('priceCanvas', traderAI.currentData);
                chartContainer.classList.remove('hidden');
            }
            
        } catch (error) {
            resultElement.innerHTML = `
                <div class="error-message">
                    <h3>❌ خطأ في التحليل</h3>
                    <p>${error.message}</p>
                    <p style="font-size: 0.9rem; margin-top: 10px;">
                        يرجى التأكد من:
                        <br>• صحة مفتاح API
                        <br>• أن الزوج مدعوم في Twelve Data
                        <br>• توفر البيانات للزوج المحدد
                    </p>
                </div>
            `;
            resultElement.style.display = 'block';
        } finally {
            analyzeBtn.disabled = false;
            loadingElement.style.display = 'none';
        }
    });

    // **التحسين: حفظ مفتاح API عند الضغط على "حفظ"**
    saveApiBtn.addEventListener('click', async function() {
        const newApiKey = apiKeyInput.value.trim();
        if (newApiKey) {
            // حفظ المفتاح في localStorage
            localStorage.setItem('traderApiKey', newApiKey);
            traderAI.apiKey = newApiKey;
            
            apiTimestamp.textContent = `آخر تحديث: ${new Date().toLocaleString('ar-EG')} (مفتاح محفوظ)`;
            
            // تأثير بصرية لتأكيد الحفظ
            saveApiBtn.textContent = '✓ جاري الاختبار...';
            saveApiBtn.style.background = 'var(--warning)';
            
            // اختبار المفتاح الجديد
            await testConnection();
            
            setTimeout(() => {
                saveApiBtn.textContent = 'حفظ المفتاح';
                saveApiBtn.style.background = '';
            }, 2000);
        }
    });

    function displayAnalysisResult(analysis) {
        resultElement.innerHTML = `
            <div class="recommendation ${analysis.className}">
                ${analysis.recommendation}
            </div>
            <div class="confidence">
                نسبة الثقة: ${analysis.confidence}%
            </div>
            <div class="analysis-details">
                <h4>📊 تحليل ${analysis.pair}</h4>
                ${analysis.reasons.map(reason => `
                    <div class="detail-item">
                        <span>${reason}</span>
                    </div>
                `).join('')}
                <div class="timestamp">
                    آخر تحديث: ${analysis.timestamp}
                </div>
            </div>
        `;
        resultElement.style.display = 'block';
    }
});
