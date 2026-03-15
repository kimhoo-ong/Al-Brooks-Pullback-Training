export type DirectionOption = "做多" | "做空" | "观望";
export type EntryOption =
  | "回调到均线附近入场"
  | "突破前高/前低追单"
  | "第二次测试失败后入场"
  | "等待更深回调，不立刻进场";
export type TpOption =
  | "看到前高/前低先部分止盈"
  | "拿到 1:1 风险收益比"
  | "拿到通道另一侧"
  | "等待趋势反转再出场";
export type SlOption =
  | "放在信号K线外侧"
  | "放在回调结构低点/高点外"
  | "放在均线上下方一点"
  | "不设止损";

export type PullbackCase = {
  id: number;
  title: string;
  pattern: string;
  setup: string;
  context: string;
  candles: Candle[];
  futureCandles: Candle[];
  currentBarIndex: number;
  answers: {
    direction: DirectionOption;
    entry: EntryOption;
    tp: TpOption;
    sl: SlOption;
  };
  explanation: string;
};

type Template = {
  name: string;
  direction: DirectionOption;
  structure: "bull" | "bear" | "range";
  scenario:
    | "bull_pullback"
    | "bull_second_entry"
    | "bull_breakout_pullback"
    | "bear_pullback"
    | "bear_second_entry"
    | "bear_breakout_pullback"
    | "deep_pullback_no_trade"
    | "late_trend_no_trade"
    | "bull_wedge"
    | "bear_wedge";
  description: string;
  context: string;
  explanation: string;
  entry: EntryOption;
  tp: TpOption;
  sl: SlOption;
};

export type Candle = {
  open: number;
  high: number;
  low: number;
  close: number;
};

const templates: Template[] = [
  {
    name: "Bull Trend Pullback",
    direction: "做多",
    structure: "bull",
    scenario: "bull_pullback",
    description: "强势上涨后第一次回踩均线，回调幅度中等。",
    context: "趋势明确，回调中卖压减弱，符合顺势找多单。",
    explanation: "Al Brooks 的核心思路是先读出趋势强弱，再在正常回调里找顺势信号。这里的回调没有破坏多头结构，更像高概率继续段。",
    entry: "回调到均线附近入场",
    tp: "看到前高/前低先部分止盈",
    sl: "放在回调结构低点/高点外",
  },
  {
    name: "Second Entry Bull",
    direction: "做多",
    structure: "bull",
    scenario: "bull_second_entry",
    description: "上升趋势里第一次下探失败后，再次测试形成二次入场。",
    context: "二次测试常见于趋势恢复点，尤其当第二次下探力度减弱时。",
    explanation: "二次入场是 Al Brooks 很常用的结构语言。第一次回调后往往还会再试一次，第二次若没有新的强空头跟进，顺势多单更有优势。",
    entry: "第二次测试失败后入场",
    tp: "拿到通道另一侧",
    sl: "放在回调结构低点/高点外",
  },
  {
    name: "Breakout Pullback Long",
    direction: "做多",
    structure: "bull",
    scenario: "bull_breakout_pullback",
    description: "突破盘整上沿后回踩突破点，市场尝试继续向上。",
    context: "突破后首个回踩若守住，常是延续结构。",
    explanation: "突破回踩是典型的价格行为机会。关键不是单看突破，而是回踩时多头是否能守住新支撑。",
    entry: "回调到均线附近入场",
    tp: "拿到 1:1 风险收益比",
    sl: "放在信号K线外侧",
  },
  {
    name: "Bear Trend Pullback",
    direction: "做空",
    structure: "bear",
    scenario: "bear_pullback",
    description: "空头趋势中反弹到均线附近，出现弱反弹。",
    context: "下跌通道完整，反弹缺乏强劲延续K线。",
    explanation: "在明显空头背景下，反弹更像给空头更好的价格。重点是顺势，而不是猜底。",
    entry: "回调到均线附近入场",
    tp: "看到前高/前低先部分止盈",
    sl: "放在回调结构低点/高点外",
  },
  {
    name: "Second Entry Bear",
    direction: "做空",
    structure: "bear",
    scenario: "bear_second_entry",
    description: "空头趋势中第一次反弹失败后，再次测试高点形成二次做空。",
    context: "第二次上冲未能形成强突破，属于趋势恢复位置。",
    explanation: "二次做空与二次做多相同，核心是第二次测试失败说明对手盘不够强，顺势继续更合理。",
    entry: "第二次测试失败后入场",
    tp: "拿到通道另一侧",
    sl: "放在回调结构低点/高点外",
  },
  {
    name: "Breakout Pullback Short",
    direction: "做空",
    structure: "bear",
    scenario: "bear_breakout_pullback",
    description: "跌破区间下沿后回抽失败，价格重新转弱。",
    context: "跌破后的回抽没能重回区间，是典型的卖出续跌位置。",
    explanation: "Al Brooks 很强调失败回抽。价格跌破后如果不能迅速站回去，通常说明空头仍掌控局面。",
    entry: "回调到均线附近入场",
    tp: "拿到 1:1 风险收益比",
    sl: "放在信号K线外侧",
  },
  {
    name: "Deep Pullback, No Trade",
    direction: "观望",
    structure: "range",
    scenario: "deep_pullback_no_trade",
    description: "趋势后出现过深回调，已经打穿关键结构，方向不再清晰。",
    context: "回调过深且双向力量接近，不属于高质量 pullback。",
    explanation: "不是所有回调都值得做。Al Brooks 也会过滤掉结构被破坏、空间不足或上下都像的行情。",
    entry: "等待更深回调，不立刻进场",
    tp: "等待趋势反转再出场",
    sl: "放在信号K线外侧",
  },
  {
    name: "Late Trend Pullback",
    direction: "观望",
    structure: "range",
    scenario: "late_trend_no_trade",
    description: "趋势已走很远，回调后虽有信号，但上方/下方空间明显不足。",
    context: "晚期趋势常进入交易区间逻辑，继续追单性价比差。",
    explanation: "Al Brooks 会特别看空间。如果最近高低点太近、利润空间不够，即使方向对，交易质量也未必够好。",
    entry: "等待更深回调，不立刻进场",
    tp: "看到前高/前低先部分止盈",
    sl: "放在均线上下方一点",
  },
  {
    name: "Wedge Pullback Long",
    direction: "做多",
    structure: "bull",
    scenario: "bull_wedge",
    description: "上涨趋势中的三推回调接近结束，形成楔形回调。",
    context: "第三推衰竭后，市场更容易重新回归主趋势。",
    explanation: "楔形回调本质上是在趋势里出现三次尝试。第三次如果延续性差，经常给出不错的趋势恢复点。",
    entry: "第二次测试失败后入场",
    tp: "看到前高/前低先部分止盈",
    sl: "放在回调结构低点/高点外",
  },
  {
    name: "Wedge Pullback Short",
    direction: "做空",
    structure: "bear",
    scenario: "bear_wedge",
    description: "下跌趋势中的三推反弹逐渐衰竭，形成楔形反弹。",
    context: "第三推后买盘没有跟进，空头更容易恢复主导。",
    explanation: "在空头趋势里，楔形反弹经常是卖点而不是买点。关键是反弹的每一推都越来越弱。",
    entry: "第二次测试失败后入场",
    tp: "看到前高/前低先部分止盈",
    sl: "放在回调结构低点/高点外",
  },
];

function mulberry32(seed: number) {
  return function rand() {
    let t = (seed += 0x6d2b79f5);
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function buildCandle(prevClose: number, drift: number, volatility: number, rand: () => number): Candle {
  const open = prevClose + (rand() - 0.5) * volatility * 0.6;
  const close = open + drift + (rand() - 0.5) * volatility;
  const high = Math.max(open, close) + rand() * volatility * 0.7;
  const low = Math.min(open, close) - rand() * volatility * 0.7;
  return { open, high, low, close };
}

function createBiasedCandle(
  prevClose: number,
  target: "bull" | "bear" | "neutral",
  volatility: number,
  rand: () => number,
): Candle {
  const bias = target === "bull" ? 1 : target === "bear" ? -1 : 0;
  const open = prevClose + (rand() - 0.5) * volatility * 0.35;
  const close =
    open +
    bias * (volatility * (0.55 + rand() * 0.35)) +
    (rand() - 0.5) * volatility * (target === "neutral" ? 0.8 : 0.2);
  const high = Math.max(open, close) + volatility * (0.18 + rand() * 0.42);
  const low = Math.min(open, close) - volatility * (0.18 + rand() * 0.42);
  return { open, high, low, close };
}

function stepSeries(
  startClose: number,
  drifts: number[],
  volatility: number,
  rand: () => number,
): { candles: Candle[]; close: number } {
  const candles: Candle[] = [];
  let close = startClose;

  for (const drift of drifts) {
    const candle = buildCandle(close, drift, volatility, rand);
    candles.push(candle);
    close = candle.close;
  }

  return { candles, close };
}

function generateScenario(template: Template, seed: number): Candle[] {
  const rand = mulberry32(seed);
  const candles: Candle[] = [];
  let close = 100;
  const add = (drifts: number[], volatility: number) => {
    const series = stepSeries(close, drifts, volatility, rand);
    candles.push(...series.candles);
    close = series.close;
  };

  switch (template.scenario) {
    case "bull_pullback":
      add([2.1, 1.8, 2.4, 1.7, 2.3, 1.9, 2.2], 2.1);
      add([-1.4, -1.1, -0.8, -0.4, 0.2], 1.8);
      candles.push(createBiasedCandle(close, "bull", 2.2, rand));
      break;
    case "bull_second_entry":
      add([1.9, 2.2, 1.8, 2.1, 2.0, 1.7], 2.1);
      add([-1.3, -1.0, 0.8, -0.9, -0.5], 1.7);
      candles.push(createBiasedCandle(close, "bull", 2.1, rand));
      break;
    case "bull_breakout_pullback":
      add([0.4, -0.2, 0.5, -0.3, 0.4], 1.1);
      add([2.8, 2.2, 1.7], 2.4);
      add([-1.0, -0.7, -0.3, 0.1], 1.6);
      candles.push(createBiasedCandle(close, "bull", 2.2, rand));
      break;
    case "bear_pullback":
      add([-2.0, -1.8, -2.3, -1.9, -2.2, -1.7, -2.0], 2.1);
      add([1.2, 1.0, 0.7, 0.3, -0.2], 1.8);
      candles.push(createBiasedCandle(close, "bear", 2.2, rand));
      break;
    case "bear_second_entry":
      add([-1.8, -2.1, -1.9, -2.0, -1.7, -2.2], 2.1);
      add([1.2, 0.8, -0.7, 0.9, 0.4], 1.7);
      candles.push(createBiasedCandle(close, "bear", 2.1, rand));
      break;
    case "bear_breakout_pullback":
      add([0.3, -0.4, 0.2, -0.2, 0.1], 1.1);
      add([-2.9, -2.0, -1.6], 2.4);
      add([0.9, 0.6, 0.4, -0.2], 1.6);
      candles.push(createBiasedCandle(close, "bear", 2.2, rand));
      break;
    case "deep_pullback_no_trade":
      add([2.2, 1.8, 2.0, 1.7, 2.1, 1.8], 2.1);
      add([-1.7, -2.0, -2.3, -1.9, 1.1, -1.2], 2.2);
      candles.push(createBiasedCandle(close, "neutral", 2.4, rand));
      break;
    case "late_trend_no_trade":
      add([2.5, 2.3, 2.1, 1.8, 1.1, 0.7, 0.4], 1.9);
      add([-0.8, -0.5, 0.7, -0.3, 0.5], 1.4);
      candles.push(createBiasedCandle(close, "neutral", 1.7, rand));
      break;
    case "bull_wedge":
      add([2.2, 2.0, 2.3, 1.8, 2.1], 2.0);
      add([-1.0, 0.5, -1.1, 0.4, -0.8, 0.3], 1.6);
      candles.push(createBiasedCandle(close, "bull", 2.0, rand));
      break;
    case "bear_wedge":
      add([-2.1, -1.9, -2.2, -1.8, -2.0], 2.0);
      add([0.9, -0.4, 1.0, -0.3, 0.8, -0.2], 1.6);
      candles.push(createBiasedCandle(close, "bear", 2.0, rand));
      break;
  }

  return candles;
}

function generateExpectedMove(structure: Template["structure"], signalCandle: Candle, seed: number): Candle[] {
  const rand = mulberry32(seed + 1000);
  const candles: Candle[] = [];
  let close = signalCandle.close;
  const volatility = 2.2;

  for (let i = 0; i < 5; i += 1) {
    let drift = 0;
    if (structure === "bull") drift = 1.3 + rand() * 1.2;
    if (structure === "bear") drift = -1.3 - rand() * 1.2;
    if (structure === "range") drift = (rand() - 0.5) * 1.8;
    const candle = buildCandle(close, drift, volatility, rand);
    candles.push(candle);
    close = candle.close;
  }

  return candles;
}

function buildCase(id: number): PullbackCase {
  const template = templates[(id - 1) % templates.length];
  const variation = Math.floor((id - 1) / templates.length) + 1;
  const candles = generateScenario(template, id * 97);
  const currentBarIndex = candles.length - 1;
  const futureCandles = generateExpectedMove(template.structure, candles[currentBarIndex], id * 97);

  return {
    id,
    title: `案例 ${id}`,
    pattern: `${template.name} #${variation}`,
    setup: template.description,
    context: template.context,
    candles,
    futureCandles,
    currentBarIndex,
    answers: {
      direction: template.direction,
      entry: template.entry,
      tp: template.tp,
      sl: template.sl,
    },
    explanation: `${template.explanation} 这题的重点是：${template.context}`,
  };
}

export const pullbackCases: PullbackCase[] = Array.from({ length: 100 }, (_, index) =>
  buildCase(index + 1),
);

export const directionOptions: DirectionOption[] = ["做多", "做空", "观望"];
export const entryOptions: EntryOption[] = [
  "回调到均线附近入场",
  "突破前高/前低追单",
  "第二次测试失败后入场",
  "等待更深回调，不立刻进场",
];
export const tpOptions: TpOption[] = [
  "看到前高/前低先部分止盈",
  "拿到 1:1 风险收益比",
  "拿到通道另一侧",
  "等待趋势反转再出场",
];
export const slOptions: SlOption[] = [
  "放在信号K线外侧",
  "放在回调结构低点/高点外",
  "放在均线上下方一点",
  "不设止损",
];
