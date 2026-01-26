import express, { Express } from "express";
import { calculatePortfolioPerformance, PortfolioPerformance } from "./portfolio/portfolioPerformance";

// Initialize Express application
const app: Express = express();

// Health check
app.get("/api/v1/health", (req, res) => {
    res.json({
        status: "OK",
        uptime: process.uptime(),
        timestamp: new Date().toISOString(),
        version: "1.0.0",
    });
});

app.get("/api/v1/portfolio/performance", (req, res) => {
    const investment: number = Number(req.query.initialInvestment);
    const value: number = Number(req.query.currentValue);
    const calculation: PortfolioPerformance = calculatePortfolioPerformance(investment, value);

    res.json(calculation);
});

export default app;