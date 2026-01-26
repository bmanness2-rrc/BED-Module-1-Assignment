import { calculatePortfolioPerformance, PortfolioPerformance } from "../src/portfolio/portfolioPerformance";

describe("calculatePortfolioPerformance", () => {

    it("Returns excellent performance when gains are >= 30%", () => {
        const result: PortfolioPerformance = calculatePortfolioPerformance(10000, 16000);

        expect(result).toEqual({
            initialInvestment: 10000,
            currentValue: 16000,
            profitOrLoss: 6000,
            percentageChange: 60,
            performanceSummary: "Excellent performance! Your investments are doing great."
        });
    });

    it("Returns solid gain when gains are >= 10%", () => {
        const result: PortfolioPerformance = calculatePortfolioPerformance(10000, 11500);

        expect(result).toEqual({
            initialInvestment: 10000,
            currentValue: 11500,
            profitOrLoss: 1500,
            percentageChange: 15,
            performanceSummary: "Solid gain. Keep monitoring your investments."
        });
    });

    it("Returns modest gain when gains are < 10% but > 0", () => {
        const result: PortfolioPerformance = calculatePortfolioPerformance(10000, 10500);

        expect(result).toEqual({
            initialInvestment: 10000,
            currentValue: 10500,
            profitOrLoss: 500,
            percentageChange: 5,
            performanceSummary: "Modest gain. Your portfolio is growing slowly."
        });
    });

    it("Returns no change when gains and loss are 0", () => {
        const result: PortfolioPerformance = calculatePortfolioPerformance(10000, 10000);

        expect(result).toEqual({
            initialInvestment: 10000,
            currentValue: 10000,
            profitOrLoss: 0,
            percentageChange: 0,
            performanceSummary: "No change. Your portfolio is holding steady."
        });
    });

    it("Returns minor loss when loss is >= -10%", () => {
        const result: PortfolioPerformance = calculatePortfolioPerformance(10000, 9000);

        expect(result).toEqual({
            initialInvestment: 10000,
            currentValue: 9000,
            profitOrLoss: -1000,
            percentageChange: -10,
            performanceSummary: "Minor loss. Stay calm and review your options."
        });
    });
});