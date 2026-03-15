"use client";

import { useMemo, useState } from "react";
import {
  directionOptions,
  entryOptions,
  pullbackCases,
  slOptions,
  tpOptions,
  type Candle,
} from "@/lib/cases";

type AnswersState = {
  direction: string;
  entry: string;
  tp: string;
  sl: string;
};

const emptyAnswers: AnswersState = {
  direction: "",
  entry: "",
  tp: "",
  sl: "",
};

function ChartPreview({
  candles,
  futureCandles,
  currentBarIndex,
  revealFuture,
}: {
  candles: Candle[];
  futureCandles: Candle[];
  currentBarIndex: number;
  revealFuture: boolean;
}) {
  const visibleCandles = revealFuture ? [...candles, ...futureCandles] : candles;
  const width = 760;
  const height = 340;
  const padding = 24;
  const values = visibleCandles.flatMap((candle) => [candle.high, candle.low]);
  const max = Math.max(...values);
  const min = Math.min(...values);
  const scaleY = (value: number) =>
    height - padding - ((value - min) / (max - min || 1)) * (height - padding * 2);
  const gap = (width - padding * 2) / visibleCandles.length;
  const candleWidth = Math.max(8, gap * 0.48);

  const averageLine = visibleCandles.map((_, index) => {
    const start = Math.max(0, index - 3);
    const slice = visibleCandles.slice(start, index + 1);
    const avg = slice.reduce((sum, candle) => sum + candle.close, 0) / slice.length;
    return `${padding + gap * index + gap / 2},${scaleY(avg)}`;
  });

  return (
    <svg viewBox={`0 0 ${width} ${height}`} className="chart-svg" role="img" aria-label="Price action case chart">
      <rect x="0" y="0" width={width} height={height} rx="24" fill="#f4f4f2" />
      <g opacity="0.6">
        {[0.2, 0.4, 0.6, 0.8].map((ratio) => (
          <line
            key={ratio}
            x1={padding}
            y1={padding + (height - padding * 2) * ratio}
            x2={width - padding}
            y2={padding + (height - padding * 2) * ratio}
            stroke="#d6d6d2"
            strokeDasharray="4 6"
          />
        ))}
      </g>
      <polyline
        fill="none"
        stroke="#9c9c94"
        strokeWidth="3"
        strokeLinecap="round"
        strokeLinejoin="round"
        points={averageLine.join(" ")}
      />
      {revealFuture ? (
        <>
          <line
            x1={padding + gap * (currentBarIndex + 1)}
            y1={padding}
            x2={padding + gap * (currentBarIndex + 1)}
            y2={height - padding}
            stroke="#a6a6a0"
            strokeDasharray="8 8"
            strokeWidth="1.5"
          />
          <text
            x={padding + gap * (currentBarIndex + 1) + 10}
            y={padding + 16}
            textAnchor="start"
            fontSize="13"
            fill="#77776f"
            fontWeight="700"
          >
            答案后预期走势
          </text>
        </>
      ) : null}
      {visibleCandles.map((candle, index) => {
        const x = padding + gap * index + gap / 2;
        const openY = scaleY(candle.open);
        const closeY = scaleY(candle.close);
        const highY = scaleY(candle.high);
        const lowY = scaleY(candle.low);
        const bullish = candle.close >= candle.open;
        const isCurrent = index === currentBarIndex;
        const isFuture = index > currentBarIndex;
        return (
          <g key={`${index}-${candle.close.toFixed(2)}`}>
            {isCurrent ? (
              <>
                <rect
                  x={x - candleWidth * 0.95}
                  y={padding * 0.55}
                  width={candleWidth * 1.9}
                  height={height - padding * 1.1}
                  rx="12"
                  fill="rgba(255, 213, 79, 0.14)"
                  stroke="#d3a429"
                  strokeDasharray="6 6"
                  strokeWidth="1.5"
                />
                <text x={x} y={padding * 0.8} textAnchor="middle" fontSize="13" fill="#8a6712" fontWeight="700">
                  当前K
                </text>
              </>
            ) : null}
            <line
              x1={x}
              y1={highY}
              x2={x}
              y2={lowY}
              stroke={isFuture ? "#8e8e88" : "#6c6c67"}
              strokeWidth="2"
              opacity={isFuture ? 0.72 : 1}
            />
            <rect
              x={x - candleWidth / 2}
              y={Math.min(openY, closeY)}
              width={candleWidth}
              height={Math.max(4, Math.abs(closeY - openY))}
              rx="3"
              fill={bullish ? "#1f9d55" : "#d64545"}
              fillOpacity={isFuture ? 0.58 : 1}
              stroke={isCurrent ? "#332200" : bullish ? "#176f3d" : "#942c2c"}
              strokeWidth={isCurrent ? "2.2" : "1.2"}
            />
          </g>
        );
      })}
    </svg>
  );
}

function OptionGroup({
  label,
  value,
  options,
  name,
  onChange,
  correct,
  submitted,
}: {
  label: string;
  value: string;
  options: readonly string[];
  name: keyof AnswersState;
  onChange: (name: keyof AnswersState, next: string) => void;
  correct: string;
  submitted: boolean;
}) {
  return (
    <div className="option-group">
      <p>{label}</p>
      <div className="options-grid">
        {options.map((option) => {
          const selected = value === option;
          const isCorrect = submitted && option === correct;
          const isWrong = submitted && selected && option !== correct;

          return (
            <label
              key={option}
              className={[
                "option-card",
                selected ? "selected" : "",
                isCorrect ? "correct" : "",
                isWrong ? "wrong" : "",
              ]
                .filter(Boolean)
                .join(" ")}
            >
              <input
                type="radio"
                name={name}
                checked={selected}
                onChange={() => onChange(name, option)}
              />
              <span>{option}</span>
            </label>
          );
        })}
      </div>
    </div>
  );
}

export function PracticeApp() {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, AnswersState>>({});
  const [submittedIds, setSubmittedIds] = useState<number[]>([]);

  const currentCase = pullbackCases[currentIndex];
  const currentAnswers = answers[currentCase.id] ?? emptyAnswers;
  const submitted = submittedIds.includes(currentCase.id);

  const totalScore = useMemo(
    () =>
      submittedIds.reduce((score, id) => {
        const item = pullbackCases.find((entry) => entry.id === id);
        const answer = answers[id];
        if (!item || !answer) return score;
        return (
          score +
          Number(answer.direction === item.answers.direction) +
          Number(answer.entry === item.answers.entry) +
          Number(answer.tp === item.answers.tp) +
          Number(answer.sl === item.answers.sl)
        );
      }, 0),
    [answers, submittedIds],
  );

  const progress = ((currentIndex + 1) / pullbackCases.length) * 100;
  const answeredCount = submittedIds.length;

  const handleChange = (name: keyof AnswersState, next: string) => {
    setAnswers((prev) => ({
      ...prev,
      [currentCase.id]: {
        ...(prev[currentCase.id] ?? emptyAnswers),
        [name]: next,
      },
    }));
  };

  const handleSubmit = () => {
    if (submitted) return;
    setSubmittedIds((prev) => (prev.includes(currentCase.id) ? prev : [...prev, currentCase.id]));
  };

  const canSubmit = Object.values(currentAnswers).every(Boolean);

  const currentScore =
    Number(currentAnswers.direction === currentCase.answers.direction) +
    Number(currentAnswers.entry === currentCase.answers.entry) +
    Number(currentAnswers.tp === currentCase.answers.tp) +
    Number(currentAnswers.sl === currentCase.answers.sl);

  return (
    <main className="shell">
      <section className="hero">
        <div>
          <span className="eyebrow">Al Brooks Pullback Practice</span>
          <h1>100 道图表案例练习</h1>
          <p>
            每题先看图，再判断最合理的方向、开仓位置、止盈和止损。整体逻辑参考 Al Brooks 的 pullback / second-entry /
            breakout-pullback 训练思路。
          </p>
        </div>
        <div className="hero-panel">
          <div>
            <strong>{answeredCount}</strong>
            <span>已提交题数</span>
          </div>
          <div>
            <strong>{totalScore}</strong>
            <span>累计得分 / {answeredCount * 4}</span>
          </div>
        </div>
      </section>

      <section className="workspace">
        <aside className="sidebar">
          <div className="sidebar-card">
            <p className="sidebar-label">总体进度</p>
            <div className="progress-track">
              <div className="progress-fill" style={{ width: `${progress}%` }} />
            </div>
            <p className="sidebar-meta">
              第 {currentCase.id} / {pullbackCases.length} 题
            </p>
          </div>

          <div className="question-list">
            {pullbackCases.map((item, index) => (
              <button
                key={item.id}
                type="button"
                className={[
                  "question-pill",
                  index === currentIndex ? "active" : "",
                  submittedIds.includes(item.id) ? "done" : "",
                ]
                  .filter(Boolean)
                  .join(" ")}
                onClick={() => setCurrentIndex(index)}
              >
                {item.id}
              </button>
            ))}
          </div>
        </aside>

        <section className="case-panel">
          <div className="case-header">
            <div>
              <span className="case-tag">{currentCase.pattern}</span>
              <h2>{currentCase.title}</h2>
            </div>
            <div className="nav-actions">
              <button
                type="button"
                className="ghost-button"
                onClick={() => setCurrentIndex((prev) => Math.max(0, prev - 1))}
                disabled={currentIndex === 0}
              >
                上一题
              </button>
              <button
                type="button"
                className="ghost-button"
                onClick={() => setCurrentIndex((prev) => Math.min(pullbackCases.length - 1, prev + 1))}
                disabled={currentIndex === pullbackCases.length - 1}
              >
                下一题
              </button>
            </div>
          </div>

          <div className="info-strip">
            <div>
              <span>结构</span>
              <strong>{currentCase.setup}</strong>
            </div>
            <div>
              <span>背景</span>
              <strong>{currentCase.context}</strong>
            </div>
          </div>

          <ChartPreview
            candles={currentCase.candles}
            futureCandles={currentCase.futureCandles}
            currentBarIndex={currentCase.currentBarIndex}
            revealFuture={submitted}
          />

          <div className="form-layout">
            <OptionGroup
              label="1. 你会选择什么方向？"
              name="direction"
              value={currentAnswers.direction}
              options={directionOptions}
              onChange={handleChange}
              correct={currentCase.answers.direction}
              submitted={submitted}
            />
            <OptionGroup
              label="2. 更合理的开仓位置？"
              name="entry"
              value={currentAnswers.entry}
              options={entryOptions}
              onChange={handleChange}
              correct={currentCase.answers.entry}
              submitted={submitted}
            />
            <OptionGroup
              label="3. 更合理的 TP 处理？"
              name="tp"
              value={currentAnswers.tp}
              options={tpOptions}
              onChange={handleChange}
              correct={currentCase.answers.tp}
              submitted={submitted}
            />
            <OptionGroup
              label="4. 更合理的 SL 放置？"
              name="sl"
              value={currentAnswers.sl}
              options={slOptions}
              onChange={handleChange}
              correct={currentCase.answers.sl}
              submitted={submitted}
            />
          </div>

          <div className="footer-bar">
            <button type="button" className="primary-button" onClick={handleSubmit} disabled={!canSubmit || submitted}>
              {submitted ? "已提交" : "提交本题"}
            </button>
            <div className="score-box">
              <span>本题得分</span>
              <strong>
                {submitted ? currentScore : "-"} / 4
              </strong>
            </div>
          </div>

          {submitted ? (
            <div className="explanation-card">
              <h3>参考解析</h3>
              <p>{currentCase.explanation}</p>
              <p>
                正确答案：{currentCase.answers.direction} / {currentCase.answers.entry} / {currentCase.answers.tp} /{" "}
                {currentCase.answers.sl}
              </p>
            </div>
          ) : null}
        </section>
      </section>
    </main>
  );
}
