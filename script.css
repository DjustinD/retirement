let spaghettiChart, histogramChart;

function boxMullerRandom() {
    let u = 0, v = 0;
    while(u === 0) u = Math.random();
    while(v === 0) v = Math.random();
    return Math.sqrt(-2.0 * Math.log(u)) * Math.cos(2.0 * Math.PI * v);
}

function runSimulation() {
    const initBal = parseFloat(document.getElementById('initBal').value);
    const mean = parseFloat(document.getElementById('meanRet').value) / 100;
    const stdDev = parseFloat(document.getElementById('volatility').value) / 100;
    const initWith = parseFloat(document.getElementById('initWith').value);
    const inflation = parseFloat(document.getElementById('inflation').value) / 100;
    const years = parseInt(document.getElementById('years').value);
    const numTrials = 1000;

    let allPaths = [];
    let endBalances = [];
    let successCount = 0;

    for (let t = 0; t < numTrials; t++) {
        let path = [initBal];
        let currentBal = initBal;
        let currentWith = initWith;

        for (let y = 1; y <= years; y++) {
            let marketReturn = mean + (stdDev * boxMullerRandom());
            currentBal = currentBal * (1 + marketReturn) - currentWith;
            currentBal = Math.max(0, currentBal);
            path.push(currentBal);
            currentWith *= (1 + inflation);
            if (currentBal <= 0) break;
        }
        
        // Fill remaining years with 0 if broke
        while (path.length <= years) path.push(0);
        
        allPaths.push(path);
        let finalBal = path[path.length - 1];
        endBalances.push(finalBal);
        if (finalBal > 0) successCount++;
    }

    updateDashboard(successCount, numTrials, endBalances);
    renderCharts(allPaths, endBalances, years);
}

function updateDashboard(successes, total, ends) {
    ends.sort((a, b) => a - b);
    const median = ends[Math.floor(total / 2)];
    const p10 = ends[Math.floor(total * 0.1)];

    document.getElementById('successRate').innerText = ((successes / total) * 100).toFixed(1) + '%';
    document.getElementById('medianEnd').innerText = '$' + median.toLocaleString(undefined, {maximumFractionDigits: 0});
    document.getElementById('worst10').innerText = '$' + p10.toLocaleString(undefined, {maximumFractionDigits: 0});
}

function renderCharts(paths, ends, years) {
    const labels = Array.from({length: years + 1}, (_, i) => `Year ${i}`);

    // 1. Spaghetti Chart (Show first 20 paths)
    if (spaghettiChart) spaghettiChart.destroy();
    const ctxS = document.getElementById('spaghettiChart').getContext('2d');
    spaghettiChart = new Chart(ctxS, {
        type: 'line',
        data: {
            labels: labels,
            datasets: paths.slice(0, 20).map((p, i) => ({
                label: `Trial ${i+1}`,
                data: p,
                borderColor: i === 0 ? '#2563eb' : 'rgba(100, 116, 139, 0.2)',
                borderWidth: i === 0 ? 3 : 1,
                pointRadius: 0
            }))
        },
        options: {
            plugins: { title: { display: true, text: 'Sample Portfolio Trajectories' }, legend: { display: false } },
            scales: { y: { beginAtZero: true, ticks: { callback: v => '$' + v/1000 + 'k' } } }
        }
    });

    // 2. Histogram (Simplified into buckets)
    if (histogramChart) histogramChart.destroy();
    const ctxH = document.getElementById('histogramChart').getContext('2d');
    histogramChart = new Chart(ctxH, {
        type: 'bar',
        data: {
            labels: ['Broke', '<$500k', '$500k-$1M', '$1M-$2M', '$2M+'],
            datasets: [{
                label: 'Number of Trials',
                data: [
                    ends.filter(v => v <= 0).length,
                    ends.filter(v => v > 0 && v <= 500000).length,
                    ends.filter(v => v > 500000 && v <= 1000000).length,
                    ends.filter(v => v > 1000000 && v <= 2000000).length,
                    ends.filter(v => v > 2000000).length,
                ],
                backgroundColor: '#2563eb'
            }]
        },
        options: { plugins: { title: { display: true, text: 'Ending Balance Distribution' } } }
    });
}

document.getElementById('runBtn').addEventListener('click', runSimulation);
window.onload = runSimulation;
