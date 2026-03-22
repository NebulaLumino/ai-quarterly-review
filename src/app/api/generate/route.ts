import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  const client = new OpenAI({
    baseURL: "https://api.deepseek.com/v1",
    apiKey: process.env.DEEPSEEK_API_KEY,
  });

  try {
    const { quarter, teamName, teamSize, revenueTarget, keyWins, keyLosses, topChallenges } = await req.json();

    const prompt = `You are a senior revenue operations leader and executive reporting expert. Generate a comprehensive quarterly business review (QBR) report for the following scenario:

**Quarter:** ${quarter || "Q1 2026"}
**Team / Department:** ${teamName || "Enterprise Sales Team"}
**Team Size:** ${teamSize || "8 Account Executives, 2 Sales Engineers"}
**Revenue Target:** ${revenueTarget || "$2.4M ARR"}
**Key Wins (3-5):** ${keyWins || "Closed 2 enterprise logos (>$100K ARR each), expanded 3 existing accounts, launched partner channel"}
**Key Losses (2-3):** ${keyLosses || "Lost 1 competitive deal to incumbent, 2 deals pushed to Q2, 1 enterprise deal lost on price"}
**Top Challenges:** ${topChallenges || "Longer sales cycles, competitive pressure on price, AE ramp time for 2 new hires"}

Generate a complete quarterly review report with ALL of the following sections:

## 1. Executive Summary (150 words)
A high-level summary for C-suite:
- Quarter performance vs. target (actual %, variance)
- Top 3 headline wins
- Top 3 concerns or risks
- One-sentence outlook for next quarter

## 2. Revenue Performance Analysis
Provide:
- Closed-won vs. target (with % attainment)
- Pipeline coverage ratio (actual vs. healthy benchmark of 3x)
- Average deal size (vs. previous quarter)
- Win rate % (deals closed vs. opportunities lost)
- Quarter-over-quarter growth %
- Breakdown: new business vs. expansion vs. renewal

## 3. Win Analysis
For each key win category:
- What made these deals close? (3 specific factors)
- Common themes across successful deals
- Which rep(s) performed best and why?
- What can be replicated next quarter?

## 4. Loss & Slip Analysis
For each loss category:
- Root cause breakdown: price, competition, timing, product, champion departure
- Were any losses preventable? What should have been done differently?
- At what stage did deals die? (early, mid, late)
- What systemic issues do these losses reveal?

## 5. Pipeline Analysis
- Beginning pipeline vs. end-of-quarter pipeline
- Pipeline created this quarter
- Pipeline consumed (closed won + lost)
- Pipeline coverage heading into next quarter
- Top 3 deals at risk of slipping to next quarter
- Recommended pipeline generation focus areas

## 6. Rep Performance Scorecard
Score each AE on (1-10 scale) with specific evidence:
- Revenue attainment vs. quota
- Pipeline quality and coverage
- Win rate
- Deal velocity (days to close)
- Collaboration with SE and CS
- Forecasting accuracy

## 7. Competitive Landscape Summary
- Win rate against each named competitor
- Key differentiators that won deals
- Competitive pricing pressure observed
- Recommended competitive messaging adjustments

## 8. Team & Hiring Update
- New hire ramp status (for any new AEs)
- Attrition / tenure risks
- Team morale and capacity assessment
- Training and enablement gaps identified

## 9. Top 5 Operational Issues
List the 5 biggest process or tool gaps:
- Issue 1: [description + recommended fix]
- Issue 2: [description + recommended fix]
- Issue 3: [description + recommended fix]

## 10. Next Quarter Plan
Set up Q2 with:
- Q2 revenue target and rationale
- Top 3 strategic priorities
- Key initiatives (process, hiring, enablement, tools)
- Resource requirements
- Risk factors and mitigation

## 11. Board-Level Metrics Summary
Create a clean table with:
- Metric | This Quarter | Last Quarter | Target | Status
- Quota Attainment | actual% | prev% | 100% | RAG
- Win Rate | actual% | prev% | target% | RAG
- Avg Deal Size | $ | $ | target$ | RAG
- Sales Cycle (days) | actual | prev | target | RAG
- Pipeline Coverage | actualx | prevx | 3x | RAG
- NRR (if applicable) | actual% | prev% | target% | RAG

Format as a professional executive report. Use real numbers and be specific. Every section should inform a strategic decision.`;

    const completion = await client.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        {
          role: "system",
          content:
            "You are a senior Revenue Operations executive who has prepared board-level QBR presentations for Fortune 500 companies and high-growth startups. You write quarterly reviews that are data-driven, honest, and actionable.",
        },
        { role: "user", content: prompt },
      ],
      temperature: 0.7,
      max_tokens: 5000,
    });

    const result = completion.choices[0]?.message?.content || "No response generated.";
    return NextResponse.json({ result });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
