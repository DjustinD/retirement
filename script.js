let lifecycleChart, cashFlowChart, longevityBinsChart;

function boxMuller() {
    let u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

// CPM2014 Mortality Approximation
function getDeathProb(age) {
    return 0.0001 * Math.exp(0.075 * (age - 50));
}

function runSimulation() {
    const numTrials = parseInt(document.getElementById('numTrials').value);
    const inputs = {
        bal: parseFloat(document.getElementById('initBal').value),
        age: parseInt(document.getElementById('currentAge').value),
        baseRate: parseFloat(document.getElementById('withRate').value) / 100,
        mMean: parseFloat(document.getElementById('meanRet').value) / 100,
        mVol: parseFloat(document.getElementById('volRet').value) / 100,
        iMean: 0.025 // 2.5% inflation mean
    };

    let allPaths = [];
    let allWithdrawals = [];
    let longevityBins = {"55-60":0, "60-65":0, "65-70":0, "70-75":0, "75-80":0, "80-85":0, "85-90":0, "90-95":0, "95-100":0, "100+":0};
    let results = { success: 0, fail: 0, peakDraws: [] };
    let brokeAges = [];

    for (let t = 0; t < numTrials; t++) {
        let currentBal = inputs.bal;
        let currentAge = inputs.age;
        let path = [{x: currentAge, y: currentBal}];
        let draws = [];
        let died = false;

        while (currentAge < 105) {
            // Dynamic Withdrawal Rate: Max of baseRate or 1/(100-age) to deplete account
            let ageFactor = 1 / (105 - currentAge);
            let effectiveRate = Math.max(inputs.baseRate, ageFactor);
            
            let annualDraw = currentBal * effectiveRate;
            draws.push({x: currentAge, y: annualDraw});

            let mRet = inputs.mMean + (inputs.mVol * boxMuller());
            currentBal = (currentBal - annualDraw) * (1 + mRet);
            currentAge++;
            
            path.push({x: currentAge, y: Math.max(0, currentBal)});

            if (Math.random() < getDeathProb(currentAge)) {
                died = true;
                break;
            }
            if (currentBal <= 0) break;
        }

        // Categorize Longevity Bin
        let bin = currentAge < 60 ? "55-60" : currentAge < 65 ? "60-65" : currentAge < 70 ? "65-70" : currentAge < 75 ? "70-75" : 
                  currentAge < 80 ? "75-80" : currentAge < 85 ? "80-85" : currentAge < 90 ? "85-90" : 
                  currentAge < 95 ? "90-95" : currentAge < 100 ? "95-100" : "100+";
        longevityBins[bin]++;

        allPaths.push(path);
        allWithdrawals.push(draws);
        results.peakDraws.push(Math.max(...draws.map(d => d.y)));
        
        if (died) results.success++; else { results.fail++; brokeAges.push(currentAge); }
    }

    updateDashboard(results, brokeAges, numTrials);
    renderAllCharts(allPaths, allWithdrawals, longevityBins);
}

function updateDashboard(results, brokeAges, total) {
    const successRate = ((results.success / total) * 100).toFixed(1) + "%";
    const avgPeak = (results.peakDraws.reduce((a,b)=>a+b, 0) / total);
    const medBroke = brokeAges.length ? brokeAges.sort((a,b)=>a-b)[Math.floor(brokeAges.length/2)] : "N/A";

    document.getElementById('successRate').innerText = successRate;
    document.getElementById('avgMaxDraw').innerText = "$" + avgPeak.toLocaleString(undefined, {maximumFractionDigits:0});
    document.getElementById('medianBrokeAge').innerText = medBroke;
}

function renderAllCharts(paths, draws, bins) {
    // 1. Lifecycle Spaghetti (No Legend, Sample up to 200 Trials for performance)
    if (lifecycleChart) lifecycleChart.destroy();
    const samplePaths = paths.length > 200 ? paths.filter((_, i) => i % Math.ceil(paths.length / 200) === 0) : paths;
    lifecycleChart = new Chart(document.getElementById('lifecycleChart'), {
        type: 'line',
        data: {
            datasets: samplePaths.map(p => ({
                data: p, borderColor: p[p.length-1].y > 0 ? 'rgba(56, 189, 248, 0.2)' : 'rgba(244, 63, 94, 0.3)',
                borderWidth: 1, pointRadius: 0
            }))
        },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false }, title: { display: true, text: 'Portfolio Trajectories (Blue=Pass Away with $, Red=Ran Out)' } } }
    });

    // 2. Annual Withdrawals (Nominal $)
    if (cashFlowChart) cashFlowChart.destroy();
    cashFlowChart = new Chart(document.getElementById('cashFlowChart'), {
        type: 'line',
        data: {
            datasets: draws.slice(0, 10).map(d => ({
                data: d, borderColor: '#38bdf8', borderWidth: 2, pointRadius: 0
            }))
        },
        options: { maintainAspectRatio: false, plugins: { legend: { display: false }, title: { display: true, text: 'Sample Annual Cash Flows (Nominal $)' } } }
    });

    // 3. Longevity Risk Bins
    if (longevityBinsChart) longevityBinsChart.destroy();
    longevityBinsChart = new Chart(document.getElementById('longevityBinsChart'), {
        type: 'bar',
        data: {
            labels: Object.keys(bins),
            datasets: [{ label: 'Number of Deaths/Outcomes', data: Object.values(bins), backgroundColor: '#38bdf8' }]
        },
        options: { maintainAspectRatio: false, plugins: { title: { display: true, text: 'Longevity Bins: When the Trial Ends' } } }
    });
}

document.getElementById('runBtn').addEventListener('click', runSimulation);
window.onload = runSimulation;