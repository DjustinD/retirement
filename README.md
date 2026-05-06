# 🏦 Retirement Lifecycle & Cash Flow Simulator

An advanced, browser-based Monte Carlo simulator designed to model the three great risks of retirement: **Market Volatility**, **Inflation Volatility**, and **Longevity Risk**.

## 🚀 Key Features

*   **Actuarial Longevity Engine:** Uses Canadian CPM2014 mortality approximations to determine when a trial ends based on probability, rather than a fixed year[cite: 5].
*   **Dynamic Withdrawal Strategy:** Implements an age-based escalator. The withdrawal rate is the greater of your "Base Rate" or $1 / (105 - \text{Age})$, ensuring the portfolio is purposefully depleted as you approach 100[cite: 2].
*   **Stochastic Variables:** Every trial generates unique, random paths for:
    *   **Market Returns:** Using a Gaussian bell curve (Box-Muller transform)[cite: 2, 5].
    *   **Inflation:** Modeling the fluctuation of purchasing power over time[cite: 5].
*   **Comprehensive Visualizations:** 
    *   **Portfolio Trajectories:** Every single life trial is mapped to show the density of outcomes[cite: 2].
    *   **Annual Cash Flow:** Visualizes the "pay raise" effect of increasing withdrawal percentages[cite: 2].
    *   **Longevity Bins:** Organizes outcomes into 5-year windows to show the statistical probability of surviving to specific ages[cite: 5].

## 📊 How to Interpret the Results

### 1. The Success Rate
This is the percentage of trials where you passed away (statistically) before the portfolio hit $0. Because the withdrawal rate increases as you age, the goal is often to have a lower ending balance while maximizing lifetime spending[cite: 2, 5].

### 2. The Spaghetti Chart
*   **Blue Lines:** Trials where you passed away with a remaining balance.
*   **Red Lines:** Trials where the portfolio was depleted before the end of life[cite: 2].

### 3. Longevity Bins
This chart helps you realize that "running out of money at 98" is a different risk than "running out at 75." It shows the frequency of death within each age bracket to put the financial risk into a biological context[cite: 5].

## 🛠️ Technical Setup

1.  Upload `index.html`, `style.css`, and `script.js` to a GitHub repository[cite: 2, 4].
2.  Enable **GitHub Pages** in the repository settings.
3.  Adjust the **Number of Trials** in the UI to balance between speed (100 trials) and high precision (1,000+ trials).

## ⚖️ Disclaimer
This tool is for educational and illustrative purposes only. It uses historical averages and actuarial approximations which do not guarantee future results.