interface PortfolioPerformance {
    initialInvestment: number,
    currentValue: number,
    profitOrLoss: number,
    percentageChange: number,
    performanceSummary: string
}

function calculatePortfolioPerformance(
    initialInvestment: number, 
    currentValue: number
): PortfolioPerformance {
    let profitOrLoss = currentValue - initialInvestment;
    let percentageChange = profitOrLoss / initialInvestment * 100;

    let performanceSummary = percentageChange

    return {
        initialInvestment,
        currentValue,
        profitOrLoss,
        percentageChange,
        performanceSummary
    };
}