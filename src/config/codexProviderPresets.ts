/**
 * Codex 预设供应商配置模板
 */
import { ProviderCategory } from "../types";
import type {
  CodexApiFormat,
  CodexCatalogModel,
  CodexChatReasoning,
  PromptCacheRoutingMode,
} from "../types";
import type { PresetTheme } from "./claudeProviderPresets";
import type { PresetFamilyFields } from "./presetFamilies";

// MiMo 官方 Codex 目录的系统提示词。
// https://mimo.mi.com/docs/tokenplan/integration/codex-configuration
const MIMO_CODEX_BASE_INSTRUCTIONS =
  "You are MiMo, an AI assistant developed by Xiaomi. Today's date: {date} {week}. Your knowledge cutoff date is December 2024.";

export interface CodexProviderPreset extends PresetFamilyFields {
  name: string;
  nameKey?: string; // i18n key for localized display name
  websiteUrl: string;
  // 第三方供应商可提供单独的获取 API Key 链接
  apiKeyUrl?: string;
  auth: Record<string, any>; // 将写入 ~/.codex/auth.json
  config: string; // 将写入 ~/.codex/config.toml（TOML 字符串）
  isOfficial?: boolean; // 标识是否为官方预设
  isPartner?: boolean; // 标识是否为商业合作伙伴
  primePartner?: boolean; // 旧版的置顶合作伙伴标记；v7 起界面不再读取，新预设不写
  partnerPromotionKey?: string; // 合作伙伴促销信息的 i18n key
  category?: ProviderCategory; // 新增：分类
  isCustomTemplate?: boolean; // 标识是否为自定义模板
  // 新增：请求地址候选列表（用于地址管理/测速）
  endpointCandidates?: string[];
  // 新增：视觉主题配置
  theme?: PresetTheme;
  // 图标配置
  icon?: string; // 图标名称
  iconColor?: string; // 图标颜色
  // Codex API 格式
  apiFormat?: CodexApiFormat;
  // 仅用于区分托管认证来源；各 OAuth provider 的认证流程彼此独立。
  providerType?: "codex_oauth" | "xai_oauth" | "github_copilot";
  // OAuth 预设：隐藏 API Key 输入，保存前要求已登录托管账号
  requiresOAuth?: boolean;
  // Codex Chat 本地路由模式下的模型目录
  modelCatalog?: CodexCatalogModel[];
  // Codex Responses -> Chat Completions reasoning capability defaults
  codexChatReasoning?: CodexChatReasoning;
  // Session-based prompt-cache routing override for Chat Completions upstreams
  promptCacheRouting?: PromptCacheRoutingMode;
  // 是否在 UI 中隐藏该预设（预设仍存在，仅不在列表中显示）
  hidden?: boolean;
}

/**
 * 生成第三方供应商的 auth.json
 */
export function generateThirdPartyAuth(apiKey: string): Record<string, any> {
  return {
    OPENAI_API_KEY: apiKey || "",
  };
}

/**
 * 生成第三方供应商的 config.toml
 */
export function generateThirdPartyConfig(
  providerName: string,
  baseUrl: string,
  modelName = "gpt-5.6-sol",
  options?: {
    // 托管 OAuth 预设（requiresOAuth 卡）必须传 false：这类卡无静态 key，
    // requires_openai_auth = true 会被后端 keyless 安全闸拒绝切换
    // （provider.codex.config.official_auth_fallback）。
    requiresOpenAiAuth?: boolean;
    reasoningEffort?: string;
  },
): string {
  const tomlString = (value: string) => JSON.stringify(value);
  const requiresOpenAiAuth = options?.requiresOpenAiAuth ?? true;

  return `model_provider = "custom"
model = ${tomlString(modelName)}
model_reasoning_effort = ${tomlString(options?.reasoningEffort ?? "high")}

[model_providers.custom]
name = ${tomlString(providerName)}
base_url = ${tomlString(baseUrl)}
wire_api = "responses"
requires_openai_auth = ${requiresOpenAiAuth}`;
}

function modelCatalog(
  models: Array<
    | string
    | {
        model: string;
        displayName?: string;
        contextWindow?: number;
        // Native Responses (direct) overrides for the generated
        // model-catalogs.json. Omitted input modalities are inferred by the
        // backend: confirmed text-only models stay text-only; everything else
        // defaults to text+image.
        supportsParallelToolCalls?: boolean;
        inputModalities?: string[];
        // Vendor's OFFICIAL base_instructions; omit to inherit the neutral
        // template default. Required by Codex, so the backend always emits one.
        baseInstructions?: string;
        // Reasoning efforts the vendor's endpoint actually accepts (subset of
        // none/minimal/low/medium/high/xhigh/max/ultra). Omit to keep the
        // template's conservative none/high default. Pre-filled from official
        // vendor docs; users can still edit per provider in the form.
        reasoningLevels?: string[];
        defaultReasoningLevel?: string;
      }
  >,
): CodexCatalogModel[] {
  return models.map((entry) =>
    typeof entry === "string"
      ? { model: entry }
      : {
          model: entry.model,
          displayName: entry.displayName,
          contextWindow: entry.contextWindow,
          supportsParallelToolCalls: entry.supportsParallelToolCalls,
          inputModalities: entry.inputModalities,
          baseInstructions: entry.baseInstructions,
          reasoningLevels: entry.reasoningLevels,
          defaultReasoningLevel: entry.defaultReasoningLevel,
        },
  );
}

// Model lists that several presets share, each named after the first preset
// that uses it. Every call builds fresh objects, so presets never share state.
const stepFunApiModels = (): CodexCatalogModel[] =>
  modelCatalog([
    // 2026-12-18：Step 5 正式版，1M 窗口；Responses 参考页列出 step-5，effort 五档，
    // 日常推荐 high（platform.stepfun.com/docs/zh/guides/models/step-5）
    {
      model: "step-5",
      displayName: "Step 5",
      contextWindow: 1000000,
      inputModalities: ["text", "image"],
      reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
      defaultReasoningLevel: "high",
    },
    {
      model: "step-3.7-flash",
      displayName: "Step 3.7 Flash",
      contextWindow: 262144,
      inputModalities: ["text", "image"],
      reasoningLevels: ["low", "medium", "high"],
      defaultReasoningLevel: "high",
    },
  ]);

const stepFunModels = (): CodexCatalogModel[] =>
  modelCatalog([
    // 档位照抄官方两站模型页与 reasoning 指南（2026-08-15 盘点）：
    // 3.7-flash 三档默认 medium、2603 两档；无后缀 3.5-flash 官方未暴露
    // effort，不填。全系无关思考形态，none 一律不列。effort 下发由后端
    // 按模型推断（2603=low_high 收敛、3.7=passthrough），预设不加
    // codexChatReasoning——显式声明是 provider 级会丢 per-model 门控。
    // step-5（2026-12-18）五档、日常推荐 high，后端同样按 passthrough 下发
    {
      model: "step-5",
      displayName: "Step 5",
      contextWindow: 1000000,
      inputModalities: ["text", "image"],
      reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
      defaultReasoningLevel: "high",
    },
    {
      model: "step-3.7-flash",
      displayName: "Step 3.7 Flash",
      contextWindow: 262144,
      reasoningLevels: ["low", "medium", "high"],
    },
    {
      model: "step-3.5-flash-2603",
      displayName: "Step 3.5 Flash 2603",
      contextWindow: 262144,
      reasoningLevels: ["low", "high"],
    },
    {
      model: "step-3.5-flash",
      displayName: "Step 3.5 Flash",
      contextWindow: 262144,
    },
  ]);

const streamLakeModels = (): CodexCatalogModel[] =>
  modelCatalog([
    {
      model: "kat-coder-pro-v2.5",
      displayName: "KAT-Coder Pro V2.5",
      contextWindow: 262144,
      inputModalities: ["text"],
      reasoningLevels: ["high"],
    },
  ]);

const miniMaxPaygModelEntries = [
  {
    model: "MiniMax-M4",
    displayName: "MiniMax-M4",
    contextWindow: 1000000,
    reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
    defaultReasoningLevel: "max",
    supportsParallelToolCalls: true,
    inputModalities: ["text", "image"],
    baseInstructions:
      "You are Codex, a coding agent based on MiniMax-M4. You and the user share the same workspace and collaborate to achieve the user's goals.",
  },
  {
    model: "MiniMax-M3.1-Flash",
    displayName: "MiniMax-M3.1-Flash",
    contextWindow: 1000000,
    reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
    supportsParallelToolCalls: true,
    inputModalities: ["text", "image"],
    baseInstructions:
      "You are Codex, a coding agent based on MiniMax-M3.1-Flash. You and the user share the same workspace and collaborate to achieve the user's goals.",
  },
];

const miniMaxPaygModels = (): CodexCatalogModel[] =>
  modelCatalog(miniMaxPaygModelEntries);

const miniMaxPlanModels = (): CodexCatalogModel[] =>
  modelCatalog([
    ...miniMaxPaygModelEntries,
    {
      model: "DeepSeek-Flash",
      displayName: "DeepSeek-Flash",
      contextWindow: 1000000,
      reasoningLevels: ["none", "low", "medium", "high", "xhigh", "max"],
      defaultReasoningLevel: "max",
      supportsParallelToolCalls: true,
      inputModalities: ["text", "image"],
      baseInstructions:
        "You are Codex, a coding agent based on DeepSeek-Flash. You and the user share the same workspace and collaborate to achieve the user's goals.",
    },
  ]);

export const codexProviderPresets: CodexProviderPreset[] = [
  {
    name: "OpenAI Official",
    websiteUrl: "https://chatgpt.com/codex",
    isOfficial: true,
    category: "official",
    providerType: "codex_oauth",
    auth: {},
    config: ``,
    theme: {
      icon: "codex",
      backgroundColor: "#1F2937", // gray-800
      textColor: "#FFFFFF",
    },
    icon: "openai",
    iconColor: "#00A67E",
  },
  {
    name: "GitHub Copilot",
    websiteUrl: "https://github.com/features/copilot",
    auth: {},
    // Codex talks Responses to the local proxy. The proxy selects Copilot's
    // native Responses or Chat Completions transport from model capabilities.
    config: generateThirdPartyConfig(
      "github-copilot",
      "https://api.githubcopilot.com",
      "gpt-6-astra",
      { requiresOpenAiAuth: false },
    ),
    endpointCandidates: ["https://api.githubcopilot.com"],
    providerType: "github_copilot",
    requiresOAuth: true,
    // Image modalities come from live Copilot capabilities; otherwise infer them.
    modelCatalog: modelCatalog([
      {
        model: "gpt-6-astra",
        displayName: "GPT-6 Astra",
        contextWindow: 272000,
        reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
        supportsParallelToolCalls: true,
      },
      {
        model: "gpt-5.6-sol",
        displayName: "GPT-5.6 Sol",
        contextWindow: 272000,
        reasoningLevels: ["none", "low", "medium", "high", "xhigh", "max"],
        supportsParallelToolCalls: true,
      },
      {
        model: "gpt-5.6-terra",
        displayName: "GPT-5.6 Terra",
        contextWindow: 272000,
        reasoningLevels: ["none", "low", "medium", "high", "xhigh", "max"],
        supportsParallelToolCalls: true,
      },
      {
        model: "gpt-5.6-luna",
        displayName: "GPT-5.6 Luna",
        contextWindow: 200000,
        reasoningLevels: ["none", "low", "medium", "high", "xhigh", "max"],
        supportsParallelToolCalls: true,
      },
      {
        model: "gpt-5.5",
        displayName: "GPT-5.5",
        contextWindow: 272000,
        reasoningLevels: ["none", "low", "medium", "high", "xhigh"],
        supportsParallelToolCalls: true,
      },
    ]),
    category: "third_party",
    icon: "github",
    iconColor: "#000000",
  },
  // ===== 赞助商预设：文件顺序与 README 赞助商表对齐（仅维护约定；应用内一律按显示名排序，不置顶）=====
  {
    name: "Kimi",
    family: "kimi",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://platform.kimi.com",
    apiKeyUrl: "https://platform.kimi.com/console/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "kimi",
      "https://api.moonshot.cn/v1",
      "kimi-k3.1-pro",
    ),
    endpointCandidates: ["https://api.moonshot.cn/v1"],
    // 原生 Responses 直连（不需要本地路由接管）：官方 Codex 接入文档
    //（platform.kimi.com/docs/guide/codex-kimi.md，直接以 CC Switch 为例）
    // 给出 base_url = https://api.moonshot.cn/v1 + wire_api = "responses"，
    // 并明写开放平台「原生支持 Codex 使用的 Responses API，无需协议转换或本
    // 地代理」；接口参考 platform.kimi.com/docs/api/responses.md（POST
    // /v1/responses、reasoning.effort 枚举 low/high/max、tool_choice 仅
    // auto、支持 prompt_cache_key，usage 带 cached_tokens）。2026-09-09 真
    // Key 探针：Codex 0.153.4 的全量请求形态（include
    // reasoning.encrypted_content + reasoning.summary + text.verbosity）与
    // 流式事件序列均 200（当时测的是 kimi-k3）。存量 openai_chat 卡片的
    // thinking/reasoning_effort 注入来自卡片自身 meta.codexChatReasoning
    //（预设已不再携带），那条路径的 Kimi 400 仍首查该注入
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      // 首行 = 默认模型（catalog[0] 须与 config.toml 的 model 一致）。
      // 2026-12-17 核对官方文档：Codex 接入教程改用 kimi-k3.1-pro，Responses
      // 接口支持的就是下面这些；K2 系列 2026-12 月底下线，已删。
      // 都关不掉思考，none 不列；档位 low/high/max，K3.2 Flash 另有 medium/xhigh
      //（2026-12-29 核对 platform.kimi.ai/docs/api/responses.md）。不声明 default：
      // native 模板默认 high ∈ 子集 → 后端保留 high，与本预设 config.toml 顶层
      // model_reasoning_effort = "high"（实际下发值）一致；声明官方默认的 max
      // 会在 /model 选择器里展示一个实际不下发的默认值。
      // supportsParallelToolCalls 填 true：Kimi Code 官方 catalog 同系模型明写
      // true；不填会让 Codex ≤0.148 用户从 ProxyChat 模板的 true 退化成 native
      // 模板的 false（0.153.4 起该字段已不存在，填了无害）
      {
        model: "kimi-k3.1-pro",
        displayName: "Kimi K3.1 Pro",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "kimi-k3.1-pro-highspeed",
        displayName: "Kimi K3.1 Pro HighSpeed",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "kimi-k3.2-flash",
        displayName: "Kimi K3.2 Flash",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
      },
      {
        model: "kimi-k3",
        displayName: "Kimi K3",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
    ]),
    category: "cn_official",
    icon: "kimi",
  },
  // API 开放平台海外/Global 变体：platform.kimi.ai + api.moonshot.ai 端点；
  // 接入形态与国内版一致（原生 Responses 直连），依据见上方国内版注释
  {
    name: "Kimi Global",
    family: "kimi",
    planKey: "payg",
    regionKey: "intl",
    websiteUrl: "https://platform.kimi.ai",
    apiKeyUrl: "https://platform.kimi.ai/console/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "kimi",
      "https://api.moonshot.ai/v1",
      "kimi-k3.1-pro",
    ),
    endpointCandidates: ["https://api.moonshot.ai/v1"],
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "kimi-k3.1-pro",
        displayName: "Kimi K3.1 Pro",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "kimi-k3.1-pro-highspeed",
        displayName: "Kimi K3.1 Pro HighSpeed",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "kimi-k3.2-flash",
        displayName: "Kimi K3.2 Flash",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
      },
      {
        model: "kimi-k3",
        displayName: "Kimi K3",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
      },
    ]),
    category: "cn_official",
    icon: "kimi",
  },
  {
    name: "Kimi For Coding",
    family: "kimi",
    planKey: "coding",
    regionKey: "cn",
    websiteUrl: "https://www.kimi.com/code/",
    apiKeyUrl: "https://www.kimi.com/code/",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "kimi_coding",
      "https://api.kimi.com/coding/v1",
      "k3.2-flash",
    ),
    endpointCandidates: ["https://api.kimi.com/coding/v1"],
    // 原生 Responses 直连（不需要本地路由接管）：官方 Codex 接入文档
    //（kimi.com/code/docs/third-party-tools/codex.html，以 CC Switch 为例）
    // 给出 base_url = https://api.kimi.com/coding/v1 且 wire_api「必须填
    // responses」，并明写「Kimi Code 服务端原生支持 OpenAI Responses API
    //（流式/非流式、reasoning、function calling 均可用），无需任何本地路由
    // 或协议转换工具」。2026-09-09 真 Key 探针：四个模型在 Codex 全量请求
    // 形态下均 200，reasoning item 带真实 encrypted_content；同
    // prompt_cache_key 的二次请求命中 cached_tokens——直连时
    // prompt_cache_key 由 Codex 自己发，不再需要转换层的 promptCacheRouting
    // 重注入
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      // 官方 Codex 指南（2026-09-15）：kimi-for-coding 已升级 K2.8 Preview，
      // 最高 1M 上下文、low/high/max。高速版仍为 256K，独立保留其档位。
      // k3 / k3-256k 于 2026-12-18 20:00（UTC+8）从套餐下线，换成 k3.1-pro 两款，
      // 参数照官方 Codex 教程的 models.json。Plus / Moderato 的 k3.1-pro 只有
      // 256K（超出报 403），官方示例仍统一写 1M。k3.2-flash 各可用档位都是 1M，
      // 参数同样照官方 models.json，也是官方教程的默认模型（2026-12-29 核对）。
      // kimi-for-coding 两款 2027-01-12 20:00（UTC+8）下线，不再作默认。
      {
        model: "k3.2-flash",
        displayName: "Kimi K3.2 Flash",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
      {
        model: "kimi-for-coding",
        displayName: "Kimi For Coding (K2.8 Preview)",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
      {
        model: "kimi-for-coding-highspeed",
        displayName: "Kimi For Coding HighSpeed",
        contextWindow: 262144,
        supportsParallelToolCalls: true,
        reasoningLevels: ["high"],
      },
      {
        model: "k3.1-pro",
        displayName: "Kimi K3.1 Pro",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
      {
        model: "k3.1-pro-highspeed",
        displayName: "Kimi K3.1 Pro HighSpeed",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
    ]),
    category: "cn_official",
    icon: "kimi",
  },
  // 海外/Global 变体：kimi.ai/code + api.kimi.ai 端点；接入形态与国内版一致
  //（原生 Responses 直连，wire_api = "responses"），依据见上方国内版注释
  {
    name: "Kimi For Coding Global",
    family: "kimi",
    planKey: "coding",
    regionKey: "intl",
    websiteUrl: "https://www.kimi.ai/code",
    apiKeyUrl: "https://www.kimi.ai/code",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "kimi_coding",
      "https://api.kimi.ai/coding/v1",
      "k3.2-flash",
    ),
    endpointCandidates: ["https://api.kimi.ai/coding/v1"],
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "k3.2-flash",
        displayName: "Kimi K3.2 Flash",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
      {
        model: "kimi-for-coding",
        displayName: "Kimi For Coding",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "kimi-for-coding-highspeed",
        displayName: "Kimi For Coding HighSpeed",
        contextWindow: 262144,
        supportsParallelToolCalls: true,
        reasoningLevels: ["high"],
      },
      {
        model: "k3.1-pro",
        displayName: "Kimi K3.1 Pro",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
      {
        model: "k3.1-pro-highspeed",
        displayName: "Kimi K3.1 Pro HighSpeed",
        contextWindow: 1048576,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "high",
      },
    ]),
    category: "cn_official",
    icon: "kimi",
  },
  {
    name: "火山 Agent Plan",
    family: "volcengine",
    planKey: "agentPlan",
    websiteUrl: "https://www.volcengine.com/activity/agentplan",
    apiKeyUrl: "https://www.volcengine.com/activity/agentplan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "ark_agentplan",
      "https://ark.cn-beijing.volces.com/api/plan/v3",
      "ark-code-latest",
    ),
    // ⚠️ 计费红线（官方 warning）：Agent Plan 必须走 /api/plan/v3；
    // 按量端点 /api/v3 不消耗套餐额度、按量另计费，Coding Plan 的
    // /api/coding/v3 是另一份订阅——两者都绝不能混入候选
    endpointCandidates: ["https://ark.cn-beijing.volces.com/api/plan/v3"],
    // 官方 Codex 文档（docs.volcengine.com/docs/82379/2556054，2026-08-24 更新）：
    // Agent Plan /api/plan/v3 与 Coding Plan /api/coding/v3 均已支持
    // Responses API（wire_api=responses），无需路由接管转换
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "ark-code-latest",
        displayName: "Ark Code Latest",
        contextWindow: 256000,
        // 四份官方 Codex 接入文档（82379/2556054~2556057）一致限定
        // model_reasoning_effort 只能是 low/medium/high；none/xhigh/max 是
        // glm-5-2 专属值（82379/1449737），别名可指向任意后端模型故不可填
        reasoningLevels: ["low", "medium", "high"],
      },
    ]),
    category: "cn_official",
    icon: "huoshan",
    iconColor: "#3370FF",
  },
  {
    name: "火山 Coding Plan",
    family: "volcengine",
    planKey: "codingPlan",
    websiteUrl: "https://www.volcengine.com/activity/codingplan",
    apiKeyUrl: "https://www.volcengine.com/activity/codingplan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "ark_codingplan",
      "https://ark.cn-beijing.volces.com/api/coding/v3",
      "ark-code-latest",
    ),
    // ⚠️ 计费红线（官方 warning）：Coding Plan 必须走 /api/coding/v3；
    // 按量端点 /api/v3 不消耗套餐额度、按量另计费，Agent Plan 的
    // /api/plan/v3 是另一份订阅——两者都绝不能混入候选
    endpointCandidates: ["https://ark.cn-beijing.volces.com/api/coding/v3"],
    // 官方 Codex 文档（volcengine.com/docs/82379/2556056，2026-07 更新）：
    // Coding Plan /api/coding/v3 已支持 Responses API（wire_api=responses），
    // 无需路由接管转换
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "ark-code-latest",
        displayName: "Ark Code Latest",
        contextWindow: 256000,
        // 同 Agent Plan：官方 Codex 文档钉死 low/medium/high 三档
        reasoningLevels: ["low", "medium", "high"],
      },
    ]),
    category: "cn_official",
    icon: "huoshan",
    iconColor: "#3370FF",
  },
  {
    name: "BytePlus",
    websiteUrl: "https://www.byteplus.com/en/product/modelark",
    apiKeyUrl: "https://www.byteplus.com/en/product/modelark",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "byteplus",
      "https://ark.ap-southeast.bytepluses.com/api/coding/v3",
      "ark-code-latest",
    ),
    endpointCandidates: [
      "https://ark.ap-southeast.bytepluses.com/api/coding/v3",
    ],
    // 国际站已核实（2026-08-15 盘点）：BytePlus 官方 Codex 接入文档
    //（docs.byteplus.com/en/docs/ModelArk/2556056）标准 config.toml 的
    // base_url 就是本端点且 wire_api="responses"，OpenCode 文档亦明写
    // Responses 优先——与国内站火山双 Plan 对齐切原生直连
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "ark-code-latest",
        displayName: "Ark Code Latest",
        contextWindow: 256000,
        // 官方 Codex 文档 model_reasoning_effort 限定 low/medium/high，与
        // 国内站同名模型四份文档交叉印证。⚠️auto 路由别名固有不确定性：
        // 路由到 glm-5-2-260617 时官方明载 low/medium 按 high 等价处理
        reasoningLevels: ["low", "medium", "high"],
      },
    ]),
    category: "cn_official",
    icon: "byteplus",
    iconColor: "#3370FF",
  },
  {
    name: "Volcengine Doubao",
    family: "volcengine",
    planKey: "payg",
    nameKey: "providerForm.presets.doubaoseed",
    websiteUrl:
      "https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey?apikey=%7B%7D",
    apiKeyUrl:
      "https://console.volcengine.com/ark/region:ark+cn-beijing/apiKey?apikey=%7B%7D",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "doubaoseed",
      "https://ark.cn-beijing.volces.com/api/v3",
      "doubao-seed-2-1-pro-260915",
    ),
    endpointCandidates: ["https://ark.cn-beijing.volces.com/api/v3"],
    // 火山方舟主数据面 /api/v3 原生支持 Responses API（/api/v3/responses），无需路由接管转换
    apiFormat: "openai_responses",
    // 无官方 catalog：合成 MiMo 式（shell_command 编辑、不发 freeform apply_patch），
    // 让 Codex 直连显示模型并避免 custom 工具被网关拒绝
    modelCatalog: modelCatalog([
      {
        model: "doubao-seed-2-1-pro-260915",
        displayName: "Doubao Seed 2.1 Pro",
        contextWindow: 262144,
        // 方舟深度思考文档（82379/1449737）7 值枚举中本模型无限制的通用四档；
        // none/xhigh 仅 glm-5-2、max 的 deepseek 名单标注 Responses 待支持。
        // minimal=方舟的"关闭思考直接回答"档；官方点名本模型服务端默认 high
        reasoningLevels: ["minimal", "low", "medium", "high"],
      },
    ]),
    category: "cn_official",
    icon: "doubao",
    iconColor: "#3370FF",
  },
  // ===== 非赞助商预设：应用内展示按显示名排序，此处文件顺序不影响展示 =====
  {
    name: "Azure OpenAI",
    websiteUrl:
      "https://learn.microsoft.com/en-us/azure/ai-foundry/openai/how-to/codex",
    category: "third_party",
    isOfficial: true,
    auth: generateThirdPartyAuth(""),
    config: `model_provider = "custom"
model = "gpt-5.6-sol"
model_reasoning_effort = "high"

[model_providers.custom]
name = "Azure OpenAI"
base_url = "https://YOUR_RESOURCE_NAME.openai.azure.com/openai"
query_params = { "api-version" = "2025-04-01-preview" }
wire_api = "responses"
requires_openai_auth = true`,
    endpointCandidates: ["https://YOUR_RESOURCE_NAME.openai.azure.com/openai"],
    theme: {
      icon: "codex",
      backgroundColor: "#0078D4",
      textColor: "#FFFFFF",
    },
    icon: "azure",
    iconColor: "#0078D4",
  },
  {
    // OpenAI 平台 API Key 直连（按量计费，和上面的 ChatGPT 登录卡是两套额度）。
    // api.openai.com 已在原生 Responses 白名单里，GPT 行由后端镜像官方目录，不另写 modelCatalog。
    name: "OpenAI API",
    websiteUrl: "https://platform.openai.com",
    apiKeyUrl: "https://platform.openai.com/api-keys",
    auth: generateThirdPartyAuth(""),
    // 2026-12-11：日常默认 gpt-6.2-sol。gpt-6.3-astra 由后端镜像的官方目录
    // 带出，不写进默认模型。Codex 对 Sol 的默认窗口是 500K。
    config: generateThirdPartyConfig(
      "openai",
      "https://api.openai.com/v1",
      "gpt-6.2-sol",
    ),
    endpointCandidates: ["https://api.openai.com/v1"],
    category: "cn_official",
    icon: "openai",
    iconColor: "#00A67E",
  },
  {
    // Google Gemini 官方 OpenAI 兼容端点（Chat Completions，不支持原生 /v1/responses）：
    // - API 请求地址与官网对齐用户/AI Studio 配置（/v1beta/openai/v1/）
    // - gemini-4-carbon（low/medium/high）、gemini-4-hydrogen & gemini-4-neon（low/medium/high/xhigh）
    //   均为 1M（1,048,576）上下文、支持图文输入，且均不支持关闭思考或 minimal
    // - 后端已对 Chat 历史中的 Gemini thought_signature 自动回填兜底
    name: "Gemini",
    websiteUrl: "https://aistudio.google.com/",
    apiKeyUrl: "https://aistudio.google.com/app/apikey",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "gemini",
      "https://generativelanguage.googleapis.com/v1beta/openai/v1/",
      "gemini-4-carbon",
    ),
    endpointCandidates: [
      "https://generativelanguage.googleapis.com/v1beta/openai/v1/",
    ],
    apiFormat: "openai_chat",
    modelCatalog: [
      {
        model: "gemini-4-carbon",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high"],
      },
      {
        model: "gemini-4-hydrogen",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high", "xhigh"],
      },
      {
        model: "gemini-4-neon",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high", "xhigh"],
      },
    ],
    codexChatReasoning: {
      supportsThinking: false,
      supportsEffort: true,
      thinkingParam: "none",
      effortParam: "reasoning_effort",
      effortValueMode: "passthrough",
      outputFormat: "auto",
    },
    category: "cn_official",
    icon: "gemini",
    iconColor: "#4285F4",
  },
  {
    name: "DeepSeek",
    websiteUrl: "https://platform.deepseek.com",
    apiKeyUrl: "https://platform.deepseek.com/api_keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "deepseek",
      "https://api.deepseek.com",
      "deepseek-flash",
    ),
    endpointCandidates: ["https://api.deepseek.com"],
    // DeepSeek 官方 Codex 文档（api-docs.deepseek.com → agent_integrations/codex）：
    // 当前官方推荐 deepseek-flash（V4.1 Flash）；旧 v4-flash 别名继续由后端兼容。
    // deepseek-flash 原生 Responses（wire_api=responses 对自家 base_url），无需路由接管转换。
    // 后端按 deepseek.com host 直接镜像官方 models.json（freeform apply_patch +
    // GPT-5 harness + low/high/max 思考档，需 codex >= 0.144.0），这里只保留行清单与展示名。
    // 档位照抄官方 catalog（low/high/max 默认 high，2026-08-15 复核 flash/pro
    // 逐字节一致）：per-row 值会覆盖官方镜像，DeepSeek 官方目录变更时须同步这里
    // （Jason 2026-08-15 拍板：表单可见性优先于快照过时风险，"未设置"误导性更大）
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "deepseek-flash",
        displayName: "DeepSeek V4.1 Flash",
        inputModalities: ["text", "image"],
        contextWindow: 1048576,
        reasoningLevels: ["low", "high", "max"],
      },
      // 2026-10-25 起不再列 deepseek-v4-pro：Pro 贵且效果不如 Flash
    ]),
    category: "cn_official",
    icon: "deepseek",
    iconColor: "#1E88E5",
  },
  {
    name: "Zhipu GLM",
    family: "zhipu",
    regionKey: "cn",
    websiteUrl: "https://open.bigmodel.cn",
    apiKeyUrl: "https://www.bigmodel.cn/claude-code",
    auth: generateThirdPartyAuth(""),
    // 智谱三端点分立（docs.bigmodel.cn/cn/coding-plan/tool/others）：Anthropic
    // /api/anthropic、OpenAI Chat /api/coding/paas/v4、OpenAI Responses /api/v1，
    // 并明示「错误配置端点将导致无法使用 GLM Coding Plan 套餐额度」。Codex 直连
    // 发的是 Responses wire，base_url 必须是 /api/v1；Chat 端点上的 /responses
    // 是严格旧网关（拒 type=custom 工具 → #6944 的 400）
    config: generateThirdPartyConfig(
      "zhipu_glm",
      "https://open.bigmodel.cn/api/v1",
      "glm-5.4",
    ),
    endpointCandidates: ["https://open.bigmodel.cn/api/v1"],
    // 官方 Codex 接入页（docs.bigmodel.cn/cn/coding-plan/tool/codex，2026-09-04
    // 核对）：wire_api=responses 对自家 /api/v1，与 MiMo/MiniMax 同为原生直连
    // → NativeResponses profile（shell_command 编辑、不发 freeform apply_patch；
    // 官方目录虽声明 freeform，无真机验证前按保守口径，不引入 400 风险）
    apiFormat: "openai_responses",
    // 档位/上下文/模态照抄官方 models.json：glm-5.4（2026-12-18 核对，多模态）与
    // glm-5.3 均为 low/high/max 默认 max；
    // glm-5-turbo 官方档位为空、默认 max——cc-switch 表达不了空档位（回落会得到
    // 模板 none/high，none 在原生直连下没有转换层兜底、会原样发给严格网关），
    // 按官方默认收成单档 max。两模型为纯文本、并行工具调用 true。
    // glm-5.3-flash 例外：官方 Codex models.json 尚未收录（2026-09-26 核对），
    // 依据是模型页 docs.bigmodel.cn/cn/guide/models/vlm/glm-5.3-flash——原生
    // 多模态、1M 上下文、「文本参数与 GLM-5.3 保持一致」、GLM Coding Plan 已全量
    // 开放；档位与并行工具调用据此对齐 glm-5.3。预设自带这一行，用户就不必把
    // glm-5.3 行改名成 flash（改名会连带继承该行隐藏的 ["text"] 声明，Codex
    // 因此拦截图片，见 #7688）。
    modelCatalog: modelCatalog([
      {
        model: "glm-5.4",
        displayName: "GLM-5.4",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "glm-5.3-flash",
        displayName: "GLM-5.3-Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "glm-5-turbo",
        displayName: "GLM-5-Turbo",
        contextWindow: 204800,
        inputModalities: ["text"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["max"],
      },
    ]),
    category: "cn_official",
    icon: "zhipu",
    iconColor: "#0F62FE",
  },
  {
    name: "Zhipu GLM en",
    family: "zhipu",
    regionKey: "intl",
    websiteUrl: "https://z.ai",
    apiKeyUrl: "https://z.ai/subscribe",
    auth: generateThirdPartyAuth(""),
    // 国际站同上（docs.z.ai/devpack/tool/others + devpack/tool/codex，2026-09-04
    // 核对）：Responses 端点 /api/v1。官方 models.json 2026-12-18 起只列 glm-5.4，
    // glm-5.3 保留给已在用的会话。
    // glm-5.3-flash 同国内站：依据国际站模型页 docs.z.ai/guides/vlm/glm-5.3-flash
    // （Coding Plan 同样全量开放），models.json 尚未收录（2026-09-26 核对）
    config: generateThirdPartyConfig(
      "zhipu_glm_en",
      "https://api.z.ai/api/v1",
      "glm-5.4",
    ),
    endpointCandidates: ["https://api.z.ai/api/v1"],
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "glm-5.4",
        displayName: "GLM-5.4",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
      {
        model: "glm-5.3-flash",
        displayName: "GLM-5.3-Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["low", "high", "max"],
        defaultReasoningLevel: "max",
      },
    ]),
    category: "cn_official",
    icon: "zhipu",
    iconColor: "#0F62FE",
  },
  {
    name: "Baidu Qianfan",
    family: "baidu-qianfan",
    planKey: "payg",
    websiteUrl: "https://cloud.baidu.com/product/qianfan_modelbuilder",
    apiKeyUrl:
      "https://console.bce.baidu.com/qianfan/ais/console/applicationConsole/application",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qianfan",
      "https://qianfan.baidubce.com/v2",
      "deepseek-v4-flash",
    ),
    // 通用按量 Responses：cloud.baidu.com/doc/qianfan-docs/s/4mi400l1m。
    // 与 /v2/coding、/v2/tokenplan/personal 的专属 Key/额度分开，不互作候选。
    endpointCandidates: ["https://qianfan.baidubce.com/v2"],
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      // 官方 Responses 支持名单中的 V4 两款只收 Flash（2026-10-25 起不用 Pro：
      // 贵且效果不如 Flash），窗口按千帆部署的 1M。
      // 纯文本，不继承 DeepSeek 原厂将旧 Flash 别名升级为视觉模型的行为。
      // high 与生成的配置一致；不把 Chat 的 thinking 开关当成 Responses none。
      {
        model: "deepseek-v4-flash",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        inputModalities: ["text"],
        reasoningLevels: ["high"],
      },
    ]),
    category: "cn_official",
    icon: "baidu",
    iconColor: "#2932E1",
  },
  {
    name: "Baidu Qianfan Coding Plan",
    family: "baidu-qianfan",
    planKey: "codingPlan",
    websiteUrl: "https://cloud.baidu.com/product/qianfan_modelbuilder",
    apiKeyUrl:
      "https://console.bce.baidu.com/qianfan/ais/console/applicationConsole/application",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qianfan_coding",
      "https://qianfan.baidubce.com/v2/coding",
      "qianfan-code-latest",
    ),
    endpointCandidates: ["https://qianfan.baidubce.com/v2/coding"],
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 两态（2026-08-15 盘点）：千帆 v2 官方 thinking:{type:enabled/disabled}
      // 覆盖 Coding Plan 主力六模型，官方 OpenCode 接入文档在 /v2/coding 上
      // 对 minimax-m2.5/glm-5/kimi-k2.5 照发该字段。⚠️别名固有缺陷：控制台把
      // qianfan-code-latest 解析到 ernie-4.5-turbo 时 none 不会真关思考
      {
        model: "qianfan-code-latest",
        displayName: "Qianfan Code Latest",
        contextWindow: 131072,
        reasoningLevels: ["none", "high"],
      },
    ]),
    // 千帆 v2 Chat API 官方顶层参数（与智谱同形态）；平台对不支持的参数
    // "忽略不报错"（官方多处明载），别名解析到非清单模型时只失效不 400
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: false,
      thinkingParam: "thinking",
      effortParam: "none",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "baidu",
    iconColor: "#2932E1",
  },
  {
    // Token Plan 个人版：2026-07-13 起替代 Coding Plan 发售（Coding Plan
    // 停止新购、存量可用至到期，故上面的旧预设保留）。无别名机制，直接
    // 指定真实模型 id；官方 Codex 接入指南 wire_api 省略=chat 默认，与
    // Coding Plan 同走本地路由。API Key 是订阅页专属 Key（非通用应用 Key）
    name: "Baidu Qianfan Token Plan",
    family: "baidu-qianfan",
    planKey: "tokenPlan",
    websiteUrl: "https://cloud.baidu.com/product/codingplan.html",
    apiKeyUrl: "https://console.bce.baidu.com/qianfan/resource/token-plan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qianfan_tokenplan",
      "https://qianfan.baidubce.com/v2/tokenplan/personal",
      "deepseek-v4-flash",
    ),
    endpointCandidates: ["https://qianfan.baidubce.com/v2/tokenplan/personal"],
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 阵容与排序=Token Plan 个人版文档（2026-08-14 版）；ernie-5.1 官方
      // 标注 8/20 下线不收。窗口=千帆平台模型列表页口径（2026-08-06 版，
      // glm-5.1 与官方 OpenCode 接入页 198000 双重印证）。2026-10-25 起不列
      // deepseek-v4-pro（贵且效果不如 Flash），默认改为 deepseek-v4-flash
      {
        // 千帆 Token Plan 托管的 DeepSeek V4 是纯文本部署（Coding Plan 文档明写"暂未支持图像理解能力"，附图 400），
        // 与官方端点把 v4-flash 路由到识图的 V4.1 Flash 不同——显式声明纯文本，勿依赖全局名单（#7283 follow-up）
        model: "deepseek-v4-flash",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high", "max"],
        inputModalities: ["text"],
      },
      {
        // 平台模型列表无独立条目、思考双清单均未收录——窗口按 v4-flash
        // 同款填，档位无证据不造
        model: "deepseek-v4-flash-0731",
        displayName: "DeepSeek V4 Flash 0731",
        contextWindow: 1048576,
        inputModalities: ["text"],
      },
      {
        // 千帆平台标 1M（≠智谱自家 coding 端点 200K 口径，窗口是平台部署
        // 属性）；thinking 清单（2026-05-27 版）未收录，档位不填
        model: "glm-5.2",
        displayName: "GLM-5.2",
        contextWindow: 1048576,
      },
      {
        model: "glm-5.1",
        displayName: "GLM-5.1",
        contextWindow: 198000,
        // thinking 清单内，且官方 OpenCode 接入页在 Token Plan 端点上对它
        // 一手下发 thinking:{type:"enabled"} → 真实两态
        reasoningLevels: ["none", "high"],
      },
      {
        // thinking 清单未收录，档位不填
        model: "kimi-k2.6",
        displayName: "Kimi K2.6",
        contextWindow: 262144,
      },
    ]),
    // 与 Coding Plan 的差异：这里开 supportsEffort——Coding Plan 因别名不知
    // 解析到谁而保持 false；Token Plan catalog 全为显式模型，默认模型
    // deepseek-v4-flash 在 reasoning_effort 官方清单内（清单仅 v4-pro/v4-flash，
    // 档位仅 high/max）。effortValueMode:"deepseek"（max/xhigh/ultra→max、
    // 其余→high）与千帆官方向下兼容映射（low/medium→high、xhigh→max）逐字
    // 吻合；非清单模型收到 reasoning_effort 按平台明文"忽略不报错"，无害
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      effortValueMode: "deepseek",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "baidu",
    iconColor: "#2932E1",
  },
  {
    name: "千问AI平台",
    family: "qianwen",
    planKey: "payg",
    websiteUrl: "https://platform.qianwenai.com/",
    apiKeyUrl: "https://platform.qianwenai.com/home/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qianwenai",
      "https://maas.qianwenaiapi.com/compatible-mode/v1",
      "qwen3.8-max",
    ),
    endpointCandidates: [
      "https://maas.qianwenaiapi.com/compatible-mode/v1",
      "https://dashscope.aliyuncs.com/compatible-mode/v1",
    ],
    // DashScope 原生支持 OpenAI Responses API（/compatible-mode/v1/responses，同一 base_url），无需路由接管转换
    apiFormat: "openai_responses",
    // 档位与窗口照抄官方 Codex model-catalog.local.json——该元数据段落不分
    // 套餐，按量付费与 Token Plan 用同一份（qwen3.8 系只收 low/medium/xhigh，
    // 默认 xhigh；无 high 档，勿按常规四档补齐）
    modelCatalog: modelCatalog([
      {
        model: "qwen3.8-max",
        displayName: "Qwen3.8 Max",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      // 官方 Responses 支持清单中的开放权重型号（2026-09-15）。模型页
      // model-studio/qwen3-8-2-4t-a95b、qwen3-8-27b：总窗口 1000000、思考模式
      // 最大输入 983616；2.4T 纯文本，27B 支持图片/视频。HF 模型卡：effort
      // low/medium/xhigh（默认 xhigh），2.4T 不可关思考。
      // 仅加入按量平台；可用模型受地域与套餐约束，不复制到 Token Plan。
      {
        model: "qwen3.8-2.4t-a95b",
        displayName: "Qwen3.8 2.4T A95B",
        contextWindow: 983616,
        inputModalities: ["text"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.8-27b",
        displayName: "Qwen3.8 27B",
        contextWindow: 983616,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
    ]),
    category: "cn_official",
    icon: "qianwenai",
    iconColor: "#624AFF",
  },
  {
    name: "千问AI平台 Token Plan",
    family: "qianwen",
    planKey: "tokenPlan",
    websiteUrl: "https://platform.qianwenai.com/pricing/token-plan",
    apiKeyUrl: "https://platform.qianwenai.com/home/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qianwenai_token_plan",
      "https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1",
      "qwen4-max",
    ),
    endpointCandidates: [
      "https://token-plan.maas.qianwenaiapi.com/compatible-mode/v1",
      "https://token-plan.cn-beijing.maas.aliyuncs.com/compatible-mode/v1",
    ],
    apiFormat: "openai_responses",
    // 档位与窗口照抄官方 Codex model-catalogs.json（qwen3.8 系只收
    // low/medium/xhigh，默认 xhigh；无 high 档，勿按常规四档补齐）
    modelCatalog: modelCatalog([
      // 2026-12-18：官方 Token Plan 目录（个人版与团队版）已列 qwen4-max，档位
      // low/high/xhigh、默认 high（与 qwen3.8 系不同）；按量计费目录未列，不复制过去
      {
        model: "qwen4-max",
        displayName: "Qwen4 Max",
        contextWindow: 983616,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "high", "xhigh"],
        defaultReasoningLevel: "high",
      },
      {
        model: "qwen3.8-max",
        displayName: "Qwen3.8 Max",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.8-flash",
        displayName: "Qwen3.8 Flash",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
    ]),
    category: "cn_official",
    icon: "qianwenai",
    iconColor: "#624AFF",
  },
  // ===== QwenCloud（DashScope 国际站）=====
  // 与上面国内条目是两套独立站点：域名、控制台、密钥互不通用。
  // 按量付费与 Token Plan 走 /compatible-mode/v1 原生 Responses。
  {
    name: "QwenCloud",
    family: "qwencloud",
    planKey: "payg",
    websiteUrl: "https://home.qwencloud.com/",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qwencloud",
      "https://ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1",
      "qwen3.8-max",
    ),
    endpointCandidates: [
      "https://ap-southeast-1.maas.qwencloudapi.com/compatible-mode/v1",
      "https://dashscope-intl.aliyuncs.com/compatible-mode/v1",
    ],
    apiFormat: "openai_responses",
    // 档位与窗口照抄官方 Codex model-catalogs.json（qwen3.8 系只收
    // low/medium/xhigh，默认 xhigh；无 high 档，勿按常规四档补齐）
    modelCatalog: modelCatalog([
      {
        model: "qwen3.8-max",
        displayName: "Qwen3.8 Max",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.8-flash",
        displayName: "Qwen3.8 Flash",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.7-max",
        displayName: "Qwen3.7 Max",
        contextWindow: 1000000,
        inputModalities: ["text"],
      },
      // 官方 Responses 支持清单中的开放权重型号（2026-09-15）。模型页
      // model-studio/qwen3-8-2-4t-a95b、qwen3-8-27b：总窗口 1000000、思考模式
      // 最大输入 983616；2.4T 纯文本，27B 支持图片/视频。HF 模型卡：effort
      // low/medium/xhigh（默认 xhigh），2.4T 不可关思考。
      // 仅加入按量平台；可用模型受地域与套餐约束，不复制到 Token Plan。
      {
        model: "qwen3.8-2.4t-a95b",
        displayName: "Qwen3.8 2.4T A95B",
        contextWindow: 983616,
        inputModalities: ["text"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.8-27b",
        displayName: "Qwen3.8 27B",
        contextWindow: 983616,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
    ]),
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
  },
  {
    name: "QwenCloud For Coding",
    family: "qwencloud",
    planKey: "coding",
    websiteUrl: "https://www.qwencloud.com",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qwencloud_coding",
      "https://coding-intl.dashscope.aliyuncs.com/v1",
      "qwen3.7-plus",
    ),
    endpointCandidates: ["https://coding-intl.dashscope.aliyuncs.com/v1"],
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      {
        model: "qwen3.7-plus",
        displayName: "Qwen3.7 Plus",
        contextWindow: 1000000,
      },
      {
        model: "qwen3.6-plus",
        displayName: "Qwen3.6 Plus",
        contextWindow: 1000000,
      },
      {
        model: "qwen3-coder-plus",
        displayName: "Qwen3 Coder Plus",
        contextWindow: 131072,
        inputModalities: ["text"],
      },
    ]),
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
  },
  {
    name: "QwenCloud Token Plan",
    family: "qwencloud",
    planKey: "tokenPlan",
    websiteUrl: "https://www.qwencloud.com/pricing/token-plan",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "qwencloud_token_plan",
      "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1",
      "qwen4-max",
    ),
    endpointCandidates: [
      "https://token-plan.maas.qwencloudapi.com/compatible-mode/v1",
      "https://token-plan.ap-southeast-1.maas.aliyuncs.com/compatible-mode/v1",
    ],
    apiFormat: "openai_responses",
    // 档位与窗口照抄官方 Codex model-catalogs.json（qwen3.8 系只收
    // low/medium/xhigh，默认 xhigh；无 high 档，勿按常规四档补齐）
    modelCatalog: modelCatalog([
      // 2026-12-18：官方 Token Plan 目录（个人版与团队版）已列 qwen4-max，档位
      // low/high/xhigh、默认 high（与 qwen3.8 系不同）；按量计费目录未列，不复制过去
      {
        model: "qwen4-max",
        displayName: "Qwen4 Max",
        contextWindow: 983616,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "high", "xhigh"],
        defaultReasoningLevel: "high",
      },
      {
        model: "qwen3.8-max",
        displayName: "Qwen3.8 Max",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.8-flash",
        displayName: "Qwen3.8 Flash",
        contextWindow: 983616,
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "xhigh"],
        defaultReasoningLevel: "xhigh",
      },
      {
        model: "qwen3.7-max",
        displayName: "Qwen3.7 Max",
        contextWindow: 1000000,
        inputModalities: ["text"],
      },
    ]),
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
  },
  {
    name: "Tencent Hunyuan",
    family: "tencent",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/apikey",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "hy3_tokenhub",
      "https://tokenhub.tencentmaas.com/v1",
      "hy3",
    ),
    // 官方备用域名 tencentmaas.cn（文档 1823/130078）；国际站 tokenhub-intl
    // 属不同地域，API Key 不跨站通用，不作候选
    endpointCandidates: [
      "https://tokenhub.tencentmaas.com/v1",
      "https://tokenhub.tencentmaas.cn/v1",
    ],
    // 腾讯 TokenHub 官方 Codex 文档（cloud.tencent.com/document/product/1823/133532）：
    // hy3 原生 Responses（wire_api=responses；官方要求的
    // disable_response_storage=true 在 Codex 里已是恒定行为，恒发 store:false）。
    // ⚠️ 须用 TokenHub API Key（创建时范围需勾选 Hy3）；Coding Plan / Token Plan
    // 订阅 Key 只能走各自 /plan 端点，对本预设的 /v1 不通。
    // hy3 在带 tools 的请求里会把 reasoning_effort=low 服务端自动升为 high
    // （Codex 恒带 tools），默认 high 即真实行为。
    apiFormat: "openai_responses",
    // 无官方 catalog：合成 MiMo 式（shell_command 编辑、不发 freeform apply_patch）
    modelCatalog: modelCatalog([
      {
        model: "hy3",
        displayName: "Hy3",
        contextWindow: 256000,
        // hy3 不在官方图片理解模型名单（1823/136956），纯文本
        inputModalities: ["text"],
        // 官方档位枚举只有 low/high（1823/131208 + 开源权重 chat template
        // 对其他 effort 值直接 raise）；带 tools 时 low 被服务端升为 high
        reasoningLevels: ["low", "high"],
      },
      {
        // 混元指南（1300/80695）：总窗口 1M、最大输入 960k、最大输出 64k，
        // 按最大输入口径填（同千问 983616）；深度思考文档（1300/80637）：
        // reasoning_effort 默认 high，支持 none/high。保留 Hy3 为默认模型。
        model: "hy4-preview",
        displayName: "Hy4 Preview",
        contextWindow: 960000,
        inputModalities: ["text"],
        reasoningLevels: ["none", "high"],
        defaultReasoningLevel: "high",
      },
      {
        model: "hy3-preview",
        displayName: "Hy3 Preview",
        contextWindow: 256000,
        inputModalities: ["text"],
        // 同 hy3：官方枚举 low/high（1823/130930 交错式思考模式文档）
        reasoningLevels: ["low", "high"],
      },
    ]),
    category: "cn_official",
    icon: "hunyuan",
    iconColor: "#0055E9",
  },
  {
    // 腾讯云 Token Plan 个人版（1823/130060，2026-08-21 版）：通用 + Hy 两
    // 系列共用同一端点与 API Key，catalog 合并两系列；Auto 智能路由的调用
    // ID 是 tc-code-latest。kimi-k2.5 官方标注 2026-08-31 下线不收（真 Key
    // 实测仍通，过期即弃）。minimax-m2.5 不在套餐文档表内、但 /plan/v3/models
    // 收录且真 Key 实测可用，照实收录。
    // 注意与 TokenHub 按量 API 市场（1823 线，Hunyuan 预设的 /v1 端点）是
    // 两条产品线：订阅 Key 只能走 /plan 端点，TokenHub Key 对 /plan 不通
    name: "Tencent Token Plan",
    family: "tencent",
    planKey: "tokenPlan",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan",
      "https://api.lkeap.cloud.tencent.com/plan/v3",
      "tc-code-latest",
    ),
    endpointCandidates: ["https://api.lkeap.cloud.tencent.com/plan/v3"],
    // Token Plan 仅提供 Chat Completions；Codex 需要本地路由转换
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 阵容=个人版文档（2026-08-21 版）+ /models 实测；窗口=平台型号列表页
      // （intl 1300/78934，2026-08-28 版）口径。思考档位全部真 Key 实测
      // （2026-08-31）：thinking 开关对 tc-code-latest/deepseek/GLM/hy3
      // 真实生效；minimax-m2.5/m2.7 关不掉（参数被静默忽略，非报错），
      // 只列 high 防"选 none 却照样思考"的假档
      {
        model: "tc-code-latest",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "deepseek-v4-flash-202605",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "minimax-m2.7",
        displayName: "MiniMax M2.7",
        contextWindow: 200000,
        reasoningLevels: ["high"],
      },
      {
        model: "glm-5",
        displayName: "GLM-5",
        contextWindow: 200000,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5.1",
        displayName: "GLM-5.1",
        contextWindow: 200000,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5.2",
        displayName: "GLM-5.2",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      // Hy Token Plan 系列（与通用系列共用端点与 Key）；hy3-preview
      // 调用自动路由至 hy3（官方公告）；纯文本（1823/136956 名单无 hy3）
      {
        model: "hy3",
        displayName: "Hy3",
        contextWindow: 256000,
        inputModalities: ["text"],
        reasoningLevels: ["none", "high"],
      },
      {
        model: "hy3-preview",
        displayName: "Hy3 Preview",
        contextWindow: 256000,
        inputModalities: ["text"],
        reasoningLevels: ["none", "high"],
      },
    ]),
    // 真 Key 实测（2026-08-31）：thinking 参数在 /plan 端点真实生效
    // （开/关均验证，thinking 文档 1300/80637 覆盖 /plan）；reasoning_effort
    // 全模型容忍不报错（含默认 high）。effortValueMode 不声明=passthrough，
    // 档位值域已由各模型 reasoningLevels 限定为实测安全集
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    // 国际站（新加坡地域）个人版（intl 1300/81315，2026-08-20 版）：
    // Auto 调用 ID 是 auto（≠国内个人版 tc-code-latest），阵容与国内不同
    // （无 GLM-5/5.1/Hy3，多 GLM-5.2/MiniMax-M3）。端点用国际站文档钦定的
    // tencentcloudmaas.com 域（DNS 实测解析新加坡节点）；国内站文档对新加坡
    // 地域给的是 tokenhub-intl.tencentmaas.com，Key 按站独立不跨站通用，
    // 故互不作候选
    name: "Tencent Token Plan (Intl)",
    family: "tencent",
    planKey: "tokenPlan",
    regionKey: "intl",
    websiteUrl: "https://www.tencentcloud.com/products/tokenhub",
    apiKeyUrl: "https://console.tencentcloud.com/tokenhub/tokenplan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan_intl",
      "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      "auto",
    ),
    endpointCandidates: ["https://tokenhub-intl.tencentcloudmaas.com/plan/v3"],
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 思考档位真 Key 实测（2026-08-31）：INTL auto 的 thinking 开关真实
      // 生效（与国内 auto 忽略关思考不同）；minimax-m3 关思考生效
      {
        model: "auto",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5.2",
        displayName: "GLM-5.2",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "kimi-k2.6",
        displayName: "Kimi K2.6",
        contextWindow: 262144,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "deepseek-v4-flash-202605",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "minimax-m3",
        displayName: "MiniMax M3",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
    ]),
    // thinking/reasoning_effort 实测同国内个人版（全模型容忍、开关生效）
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    // Token Plan 企业版专业套餐（1823/130659，2026-08-25 版，广州地域）：
    // kimi-k2.5 官方标注 2026-08-31 下线不收；minimax-m2.5 型号列表已除名
    // 但真 Key 实测仍可用（2026-08-31），照实收录。新加坡地域阵容不同且
    // Key 不跨站，见 (Intl) 预设
    name: "Tencent Token Plan Enterprise Pro",
    family: "tencent",
    planKey: "enterprisePro",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan-e",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan_enterprise_pro",
      "https://tokenhub.tencentmaas.com/plan/v3",
      "auto",
    ),
    // 广州地域为默认端点；国内站企业套餐另可选新加坡地域（1823/130659、
    // 131173 双地域表：tokenhub-intl.tencentmaas.com，需开通新加坡地域，
    // 不支持跨地域调用，故仅作候选端点）
    endpointCandidates: [
      "https://tokenhub.tencentmaas.com/plan/v3",
      "https://tokenhub-intl.tencentmaas.com/plan/v3",
    ],
    // 企业套餐接入表已列 /plan/v3/responses（1823/130659、131173；1300/81489、
    // 81490），但 TokenHub /v1 协议矩阵（1300/80632）标 Kimi K2.7 Code 不支持
    // Responses、DeepSeek V4/GLM-5.2 为服务端转 Chat 的兼容模式；目录与档位均为
    // Chat 实测结果，逐模型真 Key 验证前保持 Chat 路由
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 阵容与排序=企业专业版文档广州标签页（2026-08-25 版）。思考档位
      // 全部真 Key 实测（2026-08-31）：glm-5.3 始终思考且档位严格枚举
      // low/high/max（medium/xhigh 直接 400，错误信息即枚举来源）；
      // kimi-k2.7-code(-highspeed) 仅接受 thinking:enabled；
      // minimax-m2.5/m2.7 关思考被静默忽略；国内 auto 同样忽略关思考；
      // 其余模型 thinking 开关真实生效
      {
        model: "auto",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["high"],
      },
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        reasoningLevels: ["low", "high", "max"],
        // 显式默认 high：模板默认 medium 不在严格枚举内会被丢弃，回落
        // canonical.last()=max——最慢最耗额度，非厂商钦定默认（真 Key 实测
        // 未发现无参默认值证据），按预算套餐取向选 high
        defaultReasoningLevel: "high",
      },
      {
        model: "glm-5.2",
        displayName: "GLM-5.2",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5",
        displayName: "GLM-5",
        contextWindow: 200000,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5.1",
        displayName: "GLM-5.1",
        contextWindow: 200000,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5-turbo",
        displayName: "GLM-5 Turbo",
        contextWindow: 200000,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "kimi-k2.7-code",
        displayName: "Kimi K2.7 Code",
        contextWindow: 262144,
        reasoningLevels: ["high"],
      },
      {
        model: "kimi-k2.7-code-highspeed",
        displayName: "Kimi K2.7 Code HighSpeed",
        contextWindow: 262144,
        reasoningLevels: ["high"],
      },
      {
        model: "kimi-k2.6",
        displayName: "Kimi K2.6",
        contextWindow: 262144,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "minimax-m3",
        displayName: "MiniMax M3",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        // 腾讯 Token Plan 托管的 DeepSeek V4 是纯文本部署（套餐清单 2026-09-10 版模态=文本；vision-exp 未入本预设），
        // 与官方端点把 v4-flash 路由到识图的 V4.1 Flash 不同——显式声明纯文本，勿依赖全局名单（#7283 follow-up）
        model: "deepseek-v4-flash",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
      {
        model: "deepseek-v4-flash-0731",
        displayName: "DeepSeek V4 Flash 0731 GA",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
      {
        model: "deepseek-v4-flash-202605",
        displayName: "DeepSeek V4 Flash Official",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
    ]),
    // reasoning_effort 默认 high 全模型实测容忍；glm-5.3 的 medium/xhigh
    // 会 400，档位值域已由各模型 reasoningLevels 限定为实测安全集
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    // 国际站企业版专业套餐（intl 1300/81489，2026-08-26 版，新加坡地域）：
    // 阵容为广州地域子集（无 GLM-5/5.1/5-Turbo、Kimi-K2.6、MiniMax-M2.7）
    name: "Tencent Token Plan Enterprise Pro (Intl)",
    family: "tencent",
    planKey: "enterprisePro",
    regionKey: "intl",
    websiteUrl: "https://www.tencentcloud.com/products/tokenhub",
    apiKeyUrl: "https://console.tencentcloud.com/tokenhub/tokenplan-e",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan_enterprise_pro_intl",
      "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      "auto",
    ),
    // 新加坡地域为默认端点；国际站企业套餐另可选广州地域（1300/81489、
    // 81490 双地域表：tokenhub.tencentcloudmaas.com，需开通广州地域，
    // 不支持跨地域调用，故仅作候选端点）
    endpointCandidates: [
      "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      "https://tokenhub.tencentcloudmaas.com/plan/v3",
    ],
    // 企业套餐接入表已列 /plan/v3/responses（1823/130659、131173；1300/81489、
    // 81490），但 TokenHub /v1 协议矩阵（1300/80632）标 Kimi K2.7 Code 不支持
    // Responses、DeepSeek V4/GLM-5.2 为服务端转 Chat 的兼容模式；目录与档位均为
    // Chat 实测结果，逐模型真 Key 验证前保持 Chat 路由
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      // 阵容与排序=国际站企业专业版文档（新加坡地域）。思考档位真 Key
      // 实测（2026-08-31）：INTL auto 关思考真实生效（≠国内 auto 忽略）；
      // glm-5.3 严格枚举 low/high/max；kimi-k2.7-code(-highspeed) 仅
      // thinking:enabled；其余开关生效
      {
        model: "auto",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        reasoningLevels: ["low", "high", "max"],
        // 显式默认 high：模板默认 medium 不在严格枚举内会被丢弃，回落
        // canonical.last()=max——最慢最耗额度，非厂商钦定默认（真 Key 实测
        // 未发现无参默认值证据），按预算套餐取向选 high
        defaultReasoningLevel: "high",
      },
      {
        model: "glm-5.2",
        displayName: "GLM-5.2",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "minimax-m3",
        displayName: "MiniMax M3",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
      },
      {
        model: "kimi-k2.7-code",
        displayName: "Kimi K2.7 Code",
        contextWindow: 262144,
        reasoningLevels: ["high"],
      },
      {
        model: "kimi-k2.7-code-highspeed",
        displayName: "Kimi K2.7 Code HighSpeed",
        contextWindow: 262144,
        reasoningLevels: ["high"],
      },
      {
        // 同国内版：腾讯托管 DeepSeek V4 纯文本，显式声明勿依赖全局名单（#7283 follow-up）
        model: "deepseek-v4-flash",
        displayName: "DeepSeek V4 Flash",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
      {
        model: "deepseek-v4-flash-0731",
        displayName: "DeepSeek V4 Flash 0731 GA",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
      {
        model: "deepseek-v4-flash-202605",
        displayName: "DeepSeek V4 Flash Official",
        contextWindow: 1048576,
        reasoningLevels: ["none", "high"],
        inputModalities: ["text"],
      },
    ]),
    // reasoning_effort 默认 high 全模型实测容忍；同国内企业专业版
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    // Token Plan 企业版轻享套餐（1823/131173，2026-08-28 版）：仅 Auto 模型。
    // 国内 auto 关思考被静默忽略（真 Key 实测 2026-08-31），只列 high
    name: "Tencent Token Plan Enterprise Lite",
    family: "tencent",
    planKey: "enterpriseLite",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan-e",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan_enterprise_lite",
      "https://tokenhub.tencentmaas.com/plan/v3",
      "auto",
    ),
    // 广州地域为默认端点；国内站企业套餐另可选新加坡地域（1823/130659、
    // 131173 双地域表：tokenhub-intl.tencentmaas.com，需开通新加坡地域，
    // 不支持跨地域调用，故仅作候选端点）
    endpointCandidates: [
      "https://tokenhub.tencentmaas.com/plan/v3",
      "https://tokenhub-intl.tencentmaas.com/plan/v3",
    ],
    // 企业套餐接入表已列 /plan/v3/responses（1823/130659、131173；1300/81489、
    // 81490），但 TokenHub /v1 协议矩阵（1300/80632）标 Kimi K2.7 Code 不支持
    // Responses、DeepSeek V4/GLM-5.2 为服务端转 Chat 的兼容模式；目录与档位均为
    // Chat 实测结果，逐模型真 Key 验证前保持 Chat 路由
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      {
        model: "auto",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["high"],
      },
    ]),
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    // 国际站企业版轻享套餐（intl 1300/81490）：新加坡地域（资源调度范围
    // Global），仅 Auto 模型。INTL auto 关思考真实生效（真 Key 实测）
    name: "Tencent Token Plan Enterprise Lite (Intl)",
    family: "tencent",
    planKey: "enterpriseLite",
    regionKey: "intl",
    websiteUrl: "https://www.tencentcloud.com/products/tokenhub",
    apiKeyUrl: "https://console.tencentcloud.com/tokenhub/tokenplan-e",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "tencent_token_plan_enterprise_lite_intl",
      "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      "auto",
    ),
    // 新加坡地域为默认端点；国际站企业套餐另可选广州地域（1300/81489、
    // 81490 双地域表：tokenhub.tencentcloudmaas.com，需开通广州地域，
    // 不支持跨地域调用，故仅作候选端点）
    endpointCandidates: [
      "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      "https://tokenhub.tencentcloudmaas.com/plan/v3",
    ],
    // 企业套餐接入表已列 /plan/v3/responses（1823/130659、131173；1300/81489、
    // 81490），但 TokenHub /v1 协议矩阵（1300/80632）标 Kimi K2.7 Code 不支持
    // Responses、DeepSeek V4/GLM-5.2 为服务端转 Chat 的兼容模式；目录与档位均为
    // Chat 实测结果，逐模型真 Key 验证前保持 Chat 路由
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      {
        model: "auto",
        displayName: "Auto",
        // Auto 的窗口只有官方 OpenClaw 接入页给出（1823/130062、
        // 1300/81503）：196608；不写则后端回落 128K 默认值
        contextWindow: 196608,
        reasoningLevels: ["none", "high"],
      },
    ]),
    codexChatReasoning: {
      supportsThinking: true,
      supportsEffort: true,
      thinkingParam: "thinking",
      effortParam: "reasoning_effort",
      outputFormat: "reasoning_content",
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
  },
  {
    name: "StepFun API",
    family: "stepfun",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://platform.stepfun.com",
    apiKeyUrl: "https://platform.stepfun.com/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "stepfun_api",
      "https://api.stepfun.com/v1",
      "step-5",
    ),
    // 常规 API Responses 官方列 step-5 / step-5-preview / step-3.7-flash（2026-12-18）：
    // platform.stepfun.com/docs/zh/api-reference/responses/responses-create。
    // Step Plan 的 /step_plan/v1 仍单列 Chat，不与按量接口混用。
    endpointCandidates: ["https://api.stepfun.com/v1"],
    apiFormat: "openai_responses",
    modelCatalog: stepFunApiModels(),
    category: "cn_official",
    icon: "stepfun",
  },
  {
    name: "StepFun API en",
    family: "stepfun",
    planKey: "payg",
    regionKey: "intl",
    websiteUrl: "https://platform.stepfun.ai",
    apiKeyUrl: "https://platform.stepfun.ai/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "stepfun_api_en",
      "https://api.stepfun.ai/v1",
      "step-5",
    ),
    // 国际站使用独立域名/Key；与 Step Plan 国际预设分别计费。
    endpointCandidates: ["https://api.stepfun.ai/v1"],
    apiFormat: "openai_responses",
    modelCatalog: stepFunApiModels(),
    category: "cn_official",
    icon: "stepfun",
  },
  {
    name: "StepFun",
    family: "stepfun",
    planKey: "stepPlan",
    regionKey: "cn",
    websiteUrl: "https://platform.stepfun.com/step-plan",
    apiKeyUrl: "https://platform.stepfun.com/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "stepfun",
      "https://api.stepfun.com/step_plan/v1",
      "step-5",
    ),
    endpointCandidates: ["https://api.stepfun.com/step_plan/v1"],
    apiFormat: "openai_chat",
    modelCatalog: stepFunModels(),
    category: "cn_official",
    icon: "stepfun",
  },
  {
    name: "StepFun en",
    family: "stepfun",
    planKey: "stepPlan",
    regionKey: "intl",
    websiteUrl: "https://platform.stepfun.ai/step-plan",
    apiKeyUrl: "https://platform.stepfun.ai/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "stepfun_en",
      "https://api.stepfun.ai/step_plan/v1",
      "step-5",
    ),
    endpointCandidates: ["https://api.stepfun.ai/step_plan/v1"],
    apiFormat: "openai_chat",
    modelCatalog: stepFunModels(),
    category: "cn_official",
    icon: "stepfun",
  },
  {
    name: "StreamLake",
    family: "streamlake",
    regionKey: "cn",
    websiteUrl: "https://www.streamlake.com",
    apiKeyUrl: "https://console.streamlake.com/console/wanqing/api-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "streamlake",
      "https://wanqing.streamlakeapi.com/api/gateway/v1/endpoints",
      "kat-coder-pro-v2.5",
    ),
    endpointCandidates: [
      "https://wanqing.streamlakeapi.com/api/gateway/v1/endpoints",
    ],
    // 万擎「Responses API 协议」与 Chat 共用按量 base（/api/gateway/v1/endpoints），
    // 原生 Responses，无需路由接管转换。模型 ID 照抄官方 KwaiKAT 接入指南的
    // kat-coder-pro-v2.5（公共推理点，免建 ep-）；订阅 Coding Plan 改用 /api/gateway/coding/v1
    apiFormat: "openai_responses",
    // 官方只写支持 reasoning.effort、未列档位：同 LongCat 只给 high，不提供 none 假开关
    modelCatalog: streamLakeModels(),
    category: "cn_official",
    icon: "streamlake",
  },
  {
    name: "StreamLake en",
    family: "streamlake",
    regionKey: "intl",
    websiteUrl: "https://console.streamlake.ai",
    apiKeyUrl: "https://console.streamlake.ai/console/api-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "streamlake_en",
      "https://vanchin.streamlake.ai/api/gateway/v1/endpoints",
      "kat-coder-pro-v2.5",
    ),
    endpointCandidates: [
      "https://vanchin.streamlake.ai/api/gateway/v1/endpoints",
    ],
    // 国际站接入形态同国内版
    apiFormat: "openai_responses",
    modelCatalog: streamLakeModels(),
    category: "cn_official",
    icon: "streamlake",
  },
  {
    name: "Longcat",
    websiteUrl: "https://longcat.chat/platform",
    apiKeyUrl: "https://longcat.chat/platform/api_keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "longcat",
      "https://api.longcat.chat/openai/v1",
      "LongCat-2.5",
    ),
    endpointCandidates: ["https://api.longcat.chat/openai/v1"],
    // 美团 LongCat 官方 Codex 文档用 wire_api=responses 对自家 base_url，原生 Responses，无需路由接管转换
    apiFormat: "openai_responses",
    // 无官方 catalog：合成 MiMo 式（shell_command 编辑、不发 freeform apply_patch）。
    // 注：LongCat 的 /responses 工具类型契约文档化程度最低，建议真机冒烟一次
    modelCatalog: modelCatalog([
      {
        model: "LongCat-2.5",
        displayName: "LongCat 2.5",
        contextWindow: 1048576,
        // LongCat 无档位可调：全站唯一 effort 证据=官方 Codex 示例的 high；
        // 关思考走另一字段 thinking:{type:disabled}（effort 拼写无文档），
        // models API 的 supported_parameters 也不含 reasoning，故不提供 none 假开关
        reasoningLevels: ["high"],
      },
    ]),
    category: "cn_official",
    icon: "longcat",
    iconColor: "#29E154",
  },
  {
    name: "XingChenAGI",
    websiteUrl: "https://www.teleai.com.cn",
    apiKeyUrl:
      "https://console.teleai.com.cn/model-service-web/system-management/api-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "xingchenagi",
      "https://api-maas.teleai.com.cn/v1",
      "Xing4.1-Preview",
    ),
    endpointCandidates: ["https://api-maas.teleai.com.cn/v1"],
    // 天翼 AI 官方 Codex 文档用 wire_api=responses 对自家 /v1，原生 Responses，无需路由转换
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        model: "Xing4.1-Preview",
        displayName: "Xing4.1-Preview",
        contextWindow: 1024000,
        inputModalities: ["text"],
        // Responses 文档：reasoning.effort 只认 none / low / high
        reasoningLevels: ["none", "low", "high"],
        defaultReasoningLevel: "high",
      },
    ]),
    category: "cn_official",
    icon: "xingchenagi",
  },
  {
    name: "MiniMax",
    family: "minimax",
    planKey: "tokenPlan",
    regionKey: "cn",
    websiteUrl: "https://platform.minimax.cn",
    apiKeyUrl: "https://platform.minimax.cn/subscribe/token-plan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "minimax",
      "https://api.minimax.cn/v1",
      "MiniMax-M4",
      { reasoningEffort: "max" },
    ),
    endpointCandidates: ["https://api.minimax.cn/v1"],
    apiFormat: "openai_responses",
    // Token Plan: M4 (default) + M3.1-Flash + DeepSeek-Flash (accepts none).
    modelCatalog: miniMaxPlanModels(),
    category: "cn_official",
    theme: {
      backgroundColor: "#f64551",
      textColor: "#FFFFFF",
    },
    icon: "minimax",
    iconColor: "#FF6B6B",
  },
  {
    name: "MiniMax en",
    family: "minimax",
    planKey: "tokenPlan",
    regionKey: "intl",
    websiteUrl: "https://platform.minimax.io",
    apiKeyUrl: "https://platform.minimax.io/subscribe/coding-plan",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "minimax_en",
      "https://api.minimax.io/v1",
      "MiniMax-M4",
      { reasoningEffort: "max" },
    ),
    endpointCandidates: ["https://api.minimax.io/v1"],
    apiFormat: "openai_responses",
    modelCatalog: miniMaxPlanModels(),
    category: "cn_official",
    theme: {
      backgroundColor: "#f64551",
      textColor: "#FFFFFF",
    },
    icon: "minimax",
    iconColor: "#FF6B6B",
  },
  {
    name: "MiniMax Pay-as-you-go",
    family: "minimax",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://platform.minimax.cn",
    apiKeyUrl:
      "https://platform.minimax.cn/user-center/basic-information/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "minimax_payg",
      "https://api.minimax.cn/v1",
      "MiniMax-M4",
      { reasoningEffort: "max" },
    ),
    endpointCandidates: ["https://api.minimax.cn/v1"],
    apiFormat: "openai_responses",
    // Pay-as-you-go: M4 + M3.1-Flash only (DeepSeek-Flash is plan-only).
    modelCatalog: miniMaxPaygModels(),
    category: "cn_official",
    theme: {
      backgroundColor: "#f64551",
      textColor: "#FFFFFF",
    },
    icon: "minimax",
    iconColor: "#FF6B6B",
  },
  {
    name: "MiniMax Pay-as-you-go en",
    family: "minimax",
    planKey: "payg",
    regionKey: "intl",
    websiteUrl: "https://platform.minimax.io",
    apiKeyUrl:
      "https://platform.minimax.io/user-center/basic-information/interface-key",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "minimax_en_payg",
      "https://api.minimax.io/v1",
      "MiniMax-M4",
      { reasoningEffort: "max" },
    ),
    endpointCandidates: ["https://api.minimax.io/v1"],
    apiFormat: "openai_responses",
    modelCatalog: miniMaxPaygModels(),
    category: "cn_official",
    theme: {
      backgroundColor: "#f64551",
      textColor: "#FFFFFF",
    },
    icon: "minimax",
    iconColor: "#FF6B6B",
  },
  {
    name: "Astron Coding Plan",
    websiteUrl: "https://maas.xfyun.cn/packageSubscription",
    apiKeyUrl: "https://maas.xfyun.cn/packageSubscription",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "astron_coding_plan",
      "https://maas-coding-api.cn-huabei-1.xf-yun.com/v1",
      "astron-code-latest",
    ),
    // 讯飞官方 Codex 配置：www.xfyun.cn/doc/spark/CodingPlan.html。
    // Responses 用 /v1；Chat 的 /v2 以及常规 maas-api 服务均不能混用。
    endpointCandidates: ["https://maas-coding-api.cn-huabei-1.xf-yun.com/v1"],
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      {
        // 别名在控制台切换底层模型；窗口/模态沿用官方保守接入示例。
        model: "astron-code-latest",
        displayName: "Astron Code Latest",
        contextWindow: 92160,
        inputModalities: ["text"],
        reasoningLevels: ["high"],
        defaultReasoningLevel: "high",
      },
    ]),
    category: "cn_official",
    icon: "astron",
  },
  {
    name: "BaiLing",
    websiteUrl: "https://developer.ant-ling.com/zh-CN/docs/",
    apiKeyUrl: "https://chat.ant-ling.com/open",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "bailing",
      "https://api.ant-ling.com/v1",
      "Ling-2.6-1T",
    ),
    endpointCandidates: ["https://api.ant-ling.com/v1"],
    apiFormat: "openai_chat",
    modelCatalog: modelCatalog([
      {
        model: "Ling-2.6-1T",
        displayName: "Ling-2.6-1T",
        contextWindow: 262144,
      },
    ]),
    category: "cn_official",
    icon: "bailing",
  },
  {
    name: "Xiaomi MiMo",
    family: "xiaomi-mimo",
    planKey: "payg",
    websiteUrl: "https://platform.xiaomimimo.com",
    apiKeyUrl: "https://platform.xiaomimimo.com/#/console/api-keys",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "xiaomi_mimo",
      "https://api.xiaomimimo.com/v1",
      "mimo-v2.6-pro",
    ),
    endpointCandidates: ["https://api.xiaomimimo.com/v1"],
    // 小米 MiMo 官方 Codex 文档已声明原生支持 Responses API（wire_api=responses 对自家 base_url），无需路由接管转换
    apiFormat: "openai_responses",
    // 官方目录 2026-09-23 起改为四档（none/low/medium/high）、默认 low。
    // https://mimo.mi.com/docs/tokenplan/integration/codex-configuration
    // v2.6 三款收音频：Responses 的 input_audio + audio_url（data URL）正是 Codex 发的写法。
    // https://mimo.mi.com/docs/en-US/api/chat/responses-post.md
    // 仅同步模型元数据，沿用现有工具传输配置。
    modelCatalog: modelCatalog([
      {
        model: "mimo-v2.6-pro",
        displayName: "MiMo V2.6 Pro",
        contextWindow: 1048576,
        inputModalities: ["text", "image", "audio"],
        supportsParallelToolCalls: false,
        baseInstructions: MIMO_CODEX_BASE_INSTRUCTIONS,
        reasoningLevels: ["none", "low", "medium", "high"],
        defaultReasoningLevel: "low",
      },
      {
        model: "mimo-v2.6-flash",
        displayName: "MiMo V2.6 Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image", "audio"],
        supportsParallelToolCalls: false,
        baseInstructions: MIMO_CODEX_BASE_INSTRUCTIONS,
        reasoningLevels: ["none", "low", "medium", "high"],
        defaultReasoningLevel: "low",
      },
      {
        model: "mimo-v2.6-pro-ultraspeed",
        displayName: "MiMo V2.6 Pro UltraSpeed",
        contextWindow: 1048576,
        inputModalities: ["text", "image", "audio"],
        supportsParallelToolCalls: false,
        baseInstructions: MIMO_CODEX_BASE_INSTRUCTIONS,
        reasoningLevels: ["none", "low", "medium", "high"],
        defaultReasoningLevel: "low",
      },
    ]),
    category: "cn_official",
    icon: "xiaomimimo",
    iconColor: "#000000",
  },
  {
    name: "Xiaomi MiMo Token Plan (China)",
    family: "xiaomi-mimo",
    planKey: "tokenPlan",
    websiteUrl: "https://platform.xiaomimimo.com/#/token-plan",
    apiKeyUrl: "https://platform.xiaomimimo.com/#/console/plan-manage",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "xiaomi_mimo_token_plan",
      "https://token-plan-cn.xiaomimimo.com/v1",
      "mimo-v2.6-pro",
    ),
    endpointCandidates: ["https://token-plan-cn.xiaomimimo.com/v1"],
    // 小米 MiMo 官方 Codex 文档已声明原生支持 Responses API（wire_api=responses 对自家 base_url），无需路由接管转换
    apiFormat: "openai_responses",
    // 官方目录 2026-09-23 起改为四档（none/low/medium/high）、默认 low。
    // https://mimo.mi.com/docs/tokenplan/integration/codex-configuration
    // v2.6 三款收音频：Responses 的 input_audio + audio_url（data URL）正是 Codex 发的写法。
    // https://mimo.mi.com/docs/en-US/api/chat/responses-post.md
    // 仅同步模型元数据，沿用现有工具传输配置。
    modelCatalog: modelCatalog([
      {
        model: "mimo-v2.6-pro",
        displayName: "MiMo V2.6 Pro",
        contextWindow: 1048576,
        inputModalities: ["text", "image", "audio"],
        supportsParallelToolCalls: false,
        baseInstructions: MIMO_CODEX_BASE_INSTRUCTIONS,
        reasoningLevels: ["none", "low", "medium", "high"],
        defaultReasoningLevel: "low",
      },
      {
        model: "mimo-v2.6-flash",
        displayName: "MiMo V2.6 Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image", "audio"],
        supportsParallelToolCalls: false,
        baseInstructions: MIMO_CODEX_BASE_INSTRUCTIONS,
        reasoningLevels: ["none", "low", "medium", "high"],
        defaultReasoningLevel: "low",
      },
    ]),
    category: "cn_official",
    icon: "xiaomimimo",
    iconColor: "#000000",
  },
  {
    name: "xAI (Grok)",
    websiteUrl: "https://x.ai/api",
    apiKeyUrl: "https://console.x.ai",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig("xai", "https://api.x.ai/v1", "grok-4.7"),
    endpointCandidates: ["https://api.x.ai/v1"],
    // xAI 官方以 /v1/responses 为一等端点（docs.x.ai api-reference）：Codex 硬依赖的
    // store:false / include=["reasoning.encrypted_content"] / reasoning effort 均支持，
    // 原生 Responses，无需路由接管转换
    apiFormat: "openai_responses",
    modelCatalog: modelCatalog([
      // https://docs.x.ai/developers/models/grok-4.7（2026-09-23 收录；
      // 2026-11-03 复核：官方默认 effort=high，子集最高档为 xhigh → 显式声明）
      {
        model: "grok-4.7",
        displayName: "Grok 4.7",
        contextWindow: 500000,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high", "xhigh"],
        defaultReasoningLevel: "high",
      },
      {
        model: "grok-4.5",
        displayName: "Grok 4.5",
        contextWindow: 500000,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        // 实测（2026-08-30，native /v1/responses 逐档探测）：grok-4.5 接受
        // low/medium/high/xhigh，拒绝 max（HTTP 400 "Invalid reasoning
        // effort"）；"Reasoning cannot be disabled" 故无 none 档。Codex 不按
        // catalog clamp 越界档位（Desktop UI 选出的 max 会原样发出），此列表
        // 必须与上游实收集合一致，勿凭文档增删。
        // ⚠️ docs.x.ai/developers/grok-4-5 页面实际渲染的是 grok-4.6 内容勿引
        reasoningLevels: ["low", "medium", "high", "xhigh"],
      },
    ]),
    category: "third_party",
    icon: "xai",
    iconColor: "#000000",
  },
  {
    name: "xAI (Grok) OAuth",
    websiteUrl: "https://x.ai/grok",
    auth: generateThirdPartyAuth(""),
    // 托管 OAuth：真实 token 由本地代理按请求注入，CodexAdapter 硬定向
    // api.x.ai；这里的 base_url / 空 auth 只是配置快照，转发时不生效。
    // requires_openai_auth 必须是 false：keyless + true 会被后端安全闸
    // 拒绝切换（后端写入层对存量卡也会强制归一为 false）。
    config: generateThirdPartyConfig("xai", "https://api.x.ai/v1", "grok-4.7", {
      requiresOpenAiAuth: false,
    }),
    apiFormat: "openai_responses",
    providerType: "xai_oauth",
    requiresOAuth: true,
    modelCatalog: modelCatalog([
      // 同 API-key 条目（docs.x.ai 2026-11-03 复核：官方默认 effort=high）
      {
        model: "grok-4.7",
        displayName: "Grok 4.7",
        contextWindow: 500000,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high", "xhigh"],
        defaultReasoningLevel: "high",
      },
      {
        model: "grok-4.5",
        displayName: "Grok 4.5",
        contextWindow: 500000,
        supportsParallelToolCalls: true,
        inputModalities: ["text", "image"],
        // 实测（2026-08-30，native /v1/responses 逐档探测）：grok-4.5 接受
        // low/medium/high/xhigh，拒绝 max（HTTP 400 "Invalid reasoning
        // effort"）；"Reasoning cannot be disabled" 故无 none 档。Codex 不按
        // catalog clamp 越界档位（Desktop UI 选出的 max 会原样发出），此列表
        // 必须与上游实收集合一致，勿凭文档增删。
        // ⚠️ docs.x.ai/developers/grok-4-5 页面实际渲染的是 grok-4.6 内容勿引
        reasoningLevels: ["low", "medium", "high", "xhigh"],
      },
    ]),
    category: "third_party",
    icon: "xai",
    iconColor: "#000000",
  },
  {
    name: "Ollama Cloud",
    websiteUrl: "https://ollama.com",
    apiKeyUrl: "https://ollama.com/settings/keys",
    auth: generateThirdPartyAuth(""),
    // 官方 OpenAI 兼容文档（docs.ollama.com/api/openai-compatibility，
    // 2026-10-14 核对）：云端 base 为 https://ollama.com/v1，/v1/responses
    // 只支持无状态（不认 previous_response_id；Codex 恒发 store:false、
    // 每轮发完整 input，不受影响）
    config: generateThirdPartyConfig(
      "ollama_cloud",
      "https://ollama.com/v1",
      "glm-5.3",
    ),
    endpointCandidates: ["https://ollama.com/v1"],
    // 云端不支持 custom/freeform 工具回放与内置 web search：NativeResponses
    // 档案不发 freeform apply_patch，改用 shell_command 改文件
    apiFormat: "openai_responses",
    // 档位取平台自己声明的 https://ollama.com/api/show thinking.values
    //（2026-10-14）；平台声明的关闭值是 false 而非 none，Codex 的 none 能否
    // 映射过去未证实，故不列 none。每档都含 high，后端保留模板默认 high，与
    // config 的 model_reasoning_effort = "high" 一致，无需 defaultReasoningLevel。
    // minimax-m3 平台未声明档位，不收。首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "glm-5.3-flash",
        displayName: "GLM-5.3-Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "kimi-k3",
        displayName: "Kimi K3",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "deepseek-v4.1-flash",
        displayName: "DeepSeek V4.1 Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
      },
    ]),
    category: "cloud_provider",
    icon: "ollama",
  },
  {
    name: "Ollama",
    websiteUrl: "https://ollama.com",
    // 本机服务端不校验 Key，但表单要求必填，预填占位值 ollama（同官方示例）
    auth: generateThirdPartyAuth("ollama"),
    // 本机 /v1/responses（docs.ollama.com/api/openai-compatibility，2026-10-14
    // 核对）：文档写 v0.13.3 起，Codex 自己对 --oss 要求 0.13.4+；只支持无状态
    // 请求（不认 previous_response_id）；Codex 恒发 store:false、每轮发完整
    // input，不受影响。默认只监听 127.0.0.1:11434。gpt-oss:20b 是 codex --oss
    // 的默认模型（docs.ollama.com/integrations/codex），需先 ollama pull，或换成
    // 自己已下载的模型 / 用「获取模型」从 /v1/models 拉取
    config: generateThirdPartyConfig(
      "ollama",
      "http://localhost:11434/v1",
      "gpt-oss:20b",
    ),
    endpointCandidates: [
      "http://localhost:11434/v1",
      "http://127.0.0.1:11434/v1",
    ],
    // 本机 Responses 不认 custom 工具，回放 custom_tool_call 直接报 unknown
    // input item type（ollama 源码 openai/responses.go）：NativeResponses 档案
    // 不发 freeform apply_patch，改用 shell_command。Ollama 自己生成的 Codex
    // 目录也是不带工具、不并行（cmd/launch/codex.go）
    apiFormat: "openai_responses",
    // 窗口取模型原生值；实际受服务端限制（显存低于 24 GiB 默认只有 4k），
    // 官方要求编程工具至少 64k（docs.ollama.com/context-length）。gpt-oss 档位
    // 取 ollama.com/api/show 的 thinking.values；qwen3.5 只支持开关，文档写
    // none 映射为关、其余档位映射为开，故两态。都含 high，沿用模板默认 high。
    // 首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "gpt-oss:20b",
        displayName: "GPT-OSS 20B",
        contextWindow: 131072,
        inputModalities: ["text"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "high"],
      },
      {
        model: "gpt-oss:120b",
        displayName: "GPT-OSS 120B",
        contextWindow: 131072,
        inputModalities: ["text"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["low", "medium", "high"],
      },
      {
        model: "qwen3.5",
        displayName: "Qwen3.5",
        contextWindow: 262144,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: false,
        reasoningLevels: ["none", "high"],
      },
    ]),
    category: "local",
    icon: "ollama",
  },
  {
    name: "LM Studio",
    websiteUrl: "https://lmstudio.ai",
    // 默认不鉴权，但表单要求必填，预填官方占位值 lmstudio；开启 Require
    // Authentication 后换成 App 里创建的 API Token
    auth: generateThirdPartyAuth("lmstudio"),
    // 本机 /v1/responses（0.3.29 起，lmstudio.ai/blog/lmstudio-v0.3.29、
    // lmstudio.ai/docs/integrations/codex，2026-10-14 核对），base 带 /v1，支持
    // 流式、previous_response_id 与函数工具。lmstudio 是 Codex 内置的保留
    // provider id，这里照常写 [model_providers.custom]。openai/gpt-oss-20b 是
    // codex --oss 的默认模型，需先在 LM Studio 下载，或换成自己已下载的模型 /
    // 用「获取模型」从 /v1/models 拉取
    config: generateThirdPartyConfig(
      "lm_studio",
      "http://localhost:1234/v1",
      "openai/gpt-oss-20b",
    ),
    endpointCandidates: [
      "http://localhost:1234/v1",
      "http://127.0.0.1:1234/v1",
    ],
    // 文档所说的 custom tool calling 指函数工具，是否接受 type=custom 的
    // freeform apply_patch 未证实：NativeResponses 档案不发 freeform，改用
    // shell_command，两种情况都安全
    apiFormat: "openai_responses",
    // 窗口取模型原生值；实际受 LM Studio 加载模型时的 context length 限制
    //（UI 设置或 lms load --context-length），官方要求至少约 25K，加载窗口
    // 更小时一起调小。档位取 LM Studio 声明的 reasoning.effort 枚举（blog
    // v0.3.29），含 high，沿用模板默认 high。首行 = 默认模型，须与 config 的
    // model 一致
    modelCatalog: modelCatalog([
      {
        model: "openai/gpt-oss-20b",
        displayName: "GPT-OSS 20B",
        contextWindow: 131072,
        inputModalities: ["text"],
        reasoningLevels: ["low", "medium", "high"],
      },
    ]),
    category: "local",
    icon: "lmstudio",
  },
  {
    name: "llama.cpp",
    websiteUrl: "https://github.com/ggml-org/llama.cpp",
    // 不带 --api-key 启动时不校验 Key，但表单要求必填，预填占位值 no-key（同
    // README 示例）；带了 --api-key 就填那个值
    auth: generateThirdPartyAuth("no-key"),
    // 本机 llama-server 的 /v1/responses（b7793 起，PR #18486；github.com/
    // ggml-org/llama.cpp/blob/master/tools/server/README.md，2026-10-14 核对），
    // base 带 /v1。只是部分实现：内部先转成 Chat 再处理，不认
    // previous_response_id；Codex 恒发 store:false、每轮发完整 input，
    // 不受影响。默认端口 b11521（PR #30159）起为 9931，v0.6.0 及更早、Homebrew
    // 与 Docker 仍是 8080，见候选地址；只监听 IPv4 的 127.0.0.1。默认模型取
    // ggml-org 官方 GGUF 的 Qwen3-Coder 30B A3B，换成自己已下载的模型，或用
    // 「获取模型」从 /v1/models 拉取（单模型启动时 model 字段被忽略）
    config: generateThirdPartyConfig(
      "llamacpp",
      "http://127.0.0.1:9931/v1",
      "ggml-org/Qwen3-Coder-30B-A3B-Instruct-Q8_0-GGUF",
    ),
    endpointCandidates: [
      "http://127.0.0.1:9931/v1",
      "http://127.0.0.1:8080/v1",
    ],
    // 非 function 工具（custom / web_search / namespace）自 b9161（PR #23041）起
    // 被跳过而不报错，输入里出现 custom_tool_call 则直接 400（源码
    // tools/server/server-chat.cpp）：NativeResponses 档案不发 freeform
    // apply_patch，改用 shell_command 改文件。MCP 的 namespace 工具同样会被跳过，
    // 需要时改 openai_chat 走路由
    apiFormat: "openai_responses",
    // Qwen3-Coder 不思考；llama.cpp 把 reasoning_effort 交给模型模板处理，该模板
    // 不读，照 Nebius 先例只钉单档 high，与模板默认 high 一致。窗口取模型原生值，
    // 本地实际窗口受 -c / --fit / -np 限制（以 /v1/models 的 meta.n_ctx 为准），
    // 更小时一起调小。首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "ggml-org/Qwen3-Coder-30B-A3B-Instruct-Q8_0-GGUF",
        displayName: "Qwen3-Coder 30B A3B",
        contextWindow: 262144,
        inputModalities: ["text"],
        reasoningLevels: ["high"],
      },
    ]),
    category: "local",
    icon: "llamacpp",
  },
  {
    name: "vLLM",
    websiteUrl: "https://vllm.ai",
    // 不带 --api-key 启动时不校验 Key，但表单要求必填，预填官方占位值 dummy
    //（vLLM Codex 接入页写 VLLM_API_KEY=dummy）；带了 --api-key 就填那个值
    auth: generateThirdPartyAuth("dummy"),
    // 本机 vllm serve 的 /v1/responses（docs.vllm.ai/en/stable/serving/
    // integrations/codex，v0.31.0 源码，2026-10-14 核对），base 带 /v1，官方写法
    // 即 wire_api = "responses"；非 gpt-oss 模型的函数调用自 v0.11.1 起支持，
    // 统一要求 vLLM ≥ 0.23.0。store 默认被静默关掉；Codex 恒发 store:false、
    // 每轮发完整 input，不受影响。默认端口 8000，不带 --host 时监听全部
    // IPv4 网卡，建议加 --host 127.0.0.1；工具调用要启动时加
    // --enable-auto-tool-choice --tool-call-parser qwen3_coder（思考另加
    // --reasoning-parser qwen3）。默认模型取 Codex 接入页的示例
    // Qwen/Qwen3.6-27B，须与 /v1/models 的 id 一致，换成自己已下载的模型，或用
    // 「获取模型」从 /v1/models 拉取
    config: generateThirdPartyConfig(
      "vllm",
      "http://localhost:8000/v1",
      "Qwen/Qwen3.6-27B",
    ),
    endpointCandidates: [
      "http://localhost:8000/v1",
      "http://127.0.0.1:8000/v1",
    ],
    // v0.31.0 的非 Harmony 路径只把 function / namespace 工具放进 prompt，custom
    // 与 web_search 被静默丢弃，回放 custom_tool_call 报 Unsupported input item
    // type（vllm entrypoints/openai/responses/utils.py）：NativeResponses 档案
    // 不发 freeform apply_patch，改用 shell_command 改文件。完整支持（PR #57322）
    // 尚未发版，发版前不要改档案
    apiFormat: "openai_responses",
    // vLLM 把 reasoning_effort 交给 chat template，用户没设 enable_thinking 时
    // 自动设成 effort != "none"（responses/protocol.py，v0.31.0），Qwen3.6 模板
    // 只有开关、没有档位差异，故两态；含 high，沿用模板默认 high。窗口取模型
    // 原生值，本地实际窗口受 --max-model-len 限制，更小时一起调小。首行 = 默认
    // 模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "Qwen/Qwen3.6-27B",
        displayName: "Qwen3.6 27B",
        contextWindow: 262144,
        inputModalities: ["text", "image"],
        reasoningLevels: ["none", "high"],
      },
    ]),
    category: "local",
    icon: "vllm",
  },
  {
    name: "Meta Model API",
    websiteUrl: "https://dev.meta.ai",
    apiKeyUrl: "https://dev.meta.ai",
    auth: generateThirdPartyAuth(""),
    // 官方 Codex 接入文档（dev.meta.ai/docs/coding-agents.md，2026-10-14 核对）：
    // wire_api = "responses"，base 带 /v1，Bearer，默认 effort high
    config: generateThirdPartyConfig(
      "meta",
      "https://api.meta.ai/v1",
      "muse-wonder-1.0",
    ),
    endpointCandidates: ["https://api.meta.ai/v1"],
    // Responses 接受 custom 工具（dev.meta.ai/docs/tool-calling.md，Chat 才
    // 400），这里不是拒收问题；NativeResponses 档案靠 shell_command 改文件，
    // 不开 verbosity（文档注明未实现）
    apiFormat: "openai_responses",
    // 档位来源：dev.meta.ai/docs/models.md 与 reasoning.md（2026-10-14）。两款
    // 都常开思考，none 返回 400 故不列；minimal 到 max 全支持（max 只限非
    // contributor 版本）。每档都含 high，后端保留模板默认 high，与 config 的
    // model_reasoning_effort = "high" 一致，无需 defaultReasoningLevel。
    // 首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "muse-wonder-1.0",
        displayName: "Muse Wonder 1.0",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["minimal", "low", "medium", "high", "xhigh", "max"],
      },
      {
        model: "muse-spark-1.3",
        displayName: "Muse Spark 1.3",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        supportsParallelToolCalls: true,
        reasoningLevels: ["minimal", "low", "medium", "high", "xhigh", "max"],
      },
    ]),
    category: "cn_official",
    icon: "meta",
  },
  {
    name: "SambaNova",
    websiteUrl: "https://sambanova.ai",
    apiKeyUrl: "https://cloud.sambanova.ai/apis",
    auth: generateThirdPartyAuth(""),
    // 官方 Codex 接入文档（docs.sambanova.ai/docs/en/integrations/codex，
    // 2026-10-14 核对）：base_url = https://api.sambanova.ai/v1、
    // wire_api = "responses" 直连，Bearer 鉴权
    config: generateThirdPartyConfig(
      "sambanova",
      "https://api.sambanova.ai/v1",
      "MiniMax-M3",
    ),
    endpointCandidates: ["https://api.sambanova.ai/v1"],
    // Responses 只接受 type: "function" 工具，其余类型被服务端静默滤掉（OpenAPI
    // /responses 的 tools 描述）：NativeResponses 档案不发 freeform apply_patch、
    // 改用 shell_command 改文件，不受影响；但 web_search 与 namespace 形态的
    // MCP 工具会被悄悄丢掉。previous_response_id / store 被忽略，Codex 每轮发
    // 完整历史无碍。支持 Responses 的模型见 docs.sambanova.ai/docs/en/features/
    // responses；DeepSeek 系列不走 Responses（404），不进目录
    apiFormat: "openai_responses",
    // 档位取 OpenAPI 对 Responses 声明的 reasoning_effort 枚举 low/medium/high
    //（无 none/minimal）：gpt-oss-120b 三档全列；MiniMax-M3 的 effort 只是思考
    // 开关、非 none 值行为一致，而枚举里没有 none，只列 high。每档都含 high，
    // 与 config 的 model_reasoning_effort = "high" 一致，无需
    // defaultReasoningLevel。窗口取公开 /v1/models 同日值，两款均只收文字。
    // 首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "MiniMax-M3",
        displayName: "MiniMax-M3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        reasoningLevels: ["high"],
      },
      {
        model: "gpt-oss-120b",
        displayName: "gpt-oss-120b",
        contextWindow: 131072,
        inputModalities: ["text"],
        reasoningLevels: ["low", "medium", "high"],
      },
    ]),
    category: "cloud_provider",
    icon: "sambanova",
  },
  {
    name: "DigitalOcean",
    websiteUrl: "https://www.digitalocean.com/products/ai-platform",
    apiKeyUrl: "https://cloud.digitalocean.com/model-studio/manage-keys",
    auth: generateThirdPartyAuth(""),
    // 官方 Coding Agents 文档的 Codex 段（docs.digitalocean.com/products/
    // inference/how-to/use-with-coding-agents，2026-10-14 核对）：
    // base_url = https://inference.do-ai.run/v1、wire_api = "responses"，
    // env_key 发 Bearer
    config: generateThirdPartyConfig(
      "digitalocean",
      "https://inference.do-ai.run/v1",
      "openai-gpt-6-1-sol",
    ),
    endpointCandidates: ["https://inference.do-ai.run/v1"],
    // 平台 ID 带 openai- 等前缀，对不上官方条目，落到中性模板：不发 freeform
    // apply_patch、改用 shell_command 改文件。平台的 Apply Patch 只透传给
    // OpenAI 模型，web_search 由平台托管、全部模型可用（docs.digitalocean.com/
    // products/inference/how-to/use-server-side-tools 同日）
    apiFormat: "openai_responses",
    // 只收平台模型表（docs.digitalocean.com/products/inference/details/models
    // 同日）写明支持 Responses 的模型：GPT-5.6 三款与 Kimi K3 只支持 Chat，
    // GPT-5.3-Codex 未写端点，不收。档位：GPT-6.1 Sol 平台写 low 到 max（OpenAI
    // 官方列 low/medium/high/xhigh/max，无 none/minimal）；GLM-5.3 平台声明
    // low/high/max；DeepSeek 2026-10-25 起改用 V4.1 Flash 1017（Pro 贵且效果
    // 不如 Flash；平台模型表标原生识图），档位平台未写，退回 DeepSeek 官方
    // low/high/max。每档都含 high，与 config 的 model_reasoning_effort = "high"
    // 一致，无需 defaultReasoningLevel。窗口取平台模型表；GPT-6.1 Sol 超 272K
    // 按长上下文价计费（docs.digitalocean.com/products/inference/details/
    // pricing）。Tier 1 / Tier 2 账号只能用 gpt-oss，GPT-6.1 Sol 须 Tier 3+。
    // 首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "openai-gpt-6-1-sol",
        displayName: "GPT-6.1 Sol",
        contextWindow: 1050000,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "medium", "high", "xhigh", "max"],
      },
      {
        model: "glm-5.3",
        displayName: "GLM-5.3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "deepseek-v4.1-flash-1017",
        displayName: "DeepSeek V4.1 Flash 1017",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
      },
    ]),
    category: "cloud_provider",
    icon: "digitalocean",
  },
  {
    name: "Fireworks AI",
    websiteUrl: "https://fireworks.ai",
    apiKeyUrl: "https://app.fireworks.ai/settings/users/api-keys",
    auth: generateThirdPartyAuth(""),
    // 官方各客户端接入文档的 Codex 段（docs.fireworks.ai/nexus/harnesses，
    // 2026-10-14 核对）：base_url = https://api.fireworks.ai/inference/v1、
    // wire_api = "responses"，Bearer 鉴权；Responses 文档
    //（docs.fireworks.ai/guides/response-api 同日）建议模型写全名，否则 404
    config: generateThirdPartyConfig(
      "fireworks",
      "https://api.fireworks.ai/inference/v1",
      "accounts/fireworks/models/glm-5p3",
    ),
    endpointCandidates: ["https://api.fireworks.ai/inference/v1"],
    // 模型 ID 对不上官方条目，落到中性模板：不发 freeform apply_patch、改用
    // shell_command 改文件（Responses 工具类型只列 function / mcp / sse /
    // python）。Responses 文档写明会把 Codex 的 namespace 工具展平成
    // <namespace>__<tool>，MCP 工具可用
    apiFormat: "openai_responses",
    // 官方原话 "Do not use MiniMax models in Codex"（harnesses 同上），不收
    // MiniMax M3。档位取 Chat API 参考的逐模型说明（docs.fireworks.ai/
    // api-reference/post-chatcompletions 同日）：Kimi K3 为 low/high/max、
    // none 关思考；DeepSeek V4.1 Flash 为 low/max 直通、medium/high/xhigh 按
    // high、none 关思考。GLM 5.3 / 5.3 Flash 参考里没写（只写到 GLM 5.2），
    // 取 Pi 内置目录（@earendil-works/pi-ai@1.2.0 providers/data/fireworks.json）
    // 与 z.ai 官方的 low/high/max、不能关。Responses 的 reasoning.effort 是否同
    // 映射、Kimi K3 的 none 是否真关（Pi 目录标 off 不支持）未经真 Key 实测。
    // 每档都含 high，与 config 的 model_reasoning_effort = "high" 一致，无需
    // defaultReasoningLevel。窗口与输入模态取各模型页与定价页（同日）。
    // 首行 = 默认模型，须与 config 的 model 一致
    modelCatalog: modelCatalog([
      {
        model: "accounts/fireworks/models/glm-5p3",
        displayName: "GLM 5.3",
        contextWindow: 1048576,
        inputModalities: ["text"],
        reasoningLevels: ["low", "high", "max"],
      },
      {
        model: "accounts/fireworks/models/kimi-k3",
        displayName: "Kimi K3",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["none", "low", "high", "max"],
      },
      {
        model: "accounts/fireworks/models/deepseek-v4p1-flash",
        displayName: "DeepSeek V4.1 Flash",
        contextWindow: 1000000,
        inputModalities: ["text", "image"],
        reasoningLevels: ["none", "low", "high", "max"],
      },
      {
        model: "accounts/fireworks/models/glm-5p3-flash",
        displayName: "GLM 5.3 Flash",
        contextWindow: 1048576,
        inputModalities: ["text", "image"],
        reasoningLevels: ["low", "high", "max"],
      },
    ]),
    category: "cloud_provider",
    icon: "fireworks",
  },
  {
    name: "Mistral AI",
    websiteUrl: "https://mistral.ai",
    // Vibe 订阅额度与 API 共用，Key 在 Code > Vibe CLI 页创建（同 Claude 预设）
    apiKeyUrl: "https://chat.mistral.ai/code/extensions",
    auth: generateThirdPartyAuth(""),
    // 官方 OpenAPI（docs.mistral.ai/openapi.yaml，2026-10-14 核对）只列
    // /v1/chat/completions，Bearer 鉴权；官方给 Codex 的只有 MCP 接法，没有模型
    // 接入文档
    config: generateThirdPartyConfig(
      "mistral",
      "https://api.mistral.ai/v1",
      "mistral-large-4",
    ),
    endpointCandidates: ["https://api.mistral.ai/v1"],
    // /v1/responses 无 Key 实测 401（网关配了路由），但 OpenAPI、llms-full.txt
    // 与 changelog 均未提，未经真 Key 实测前不直连，走 Chat 路由（custom 工具
    // 由转换层转成 function）。Chat 请求 schema 不收额外字段，转换层加的
    // stream_options 与透传的 user / logit_bias / seed 会不会被拒，未经真 Key 实测
    apiFormat: "openai_chat",
    // 模型取官方模型表（docs.mistral.ai/models.md，2026-11-06 核对）的 GA 型号：
    // Medium 3.5 已于 10-31 弃用，主力改 Mistral Large 4（窗口官方写 1M，按
    // 1000000 计），Small 4 窗口 256k，均收文本与图片。Large 4 档位只收
    // low / medium / high（不收 none），Small 4 收 none / high；推理时流式
    // content 是 thinking/text 分块数组，转换层暂不解析，第一版不声明
    // codexChatReasoning、不下发推理参数，也不填档位（Large 4 不发档位时是否
    // 仍推理官方未写）。首行 = 默认模型，须与 config 的 model 一致。以上风险
    // 未经真 Key 冒烟，2026-11-06 起照常展示（不再隐藏）
    modelCatalog: modelCatalog([
      {
        model: "mistral-large-4",
        displayName: "Mistral Large 4",
        contextWindow: 1000000,
        inputModalities: ["text", "image"],
      },
      {
        model: "mistral-small-2603",
        displayName: "Mistral Small 4",
        contextWindow: 256000,
        inputModalities: ["text", "image"],
      },
    ]),
    category: "cn_official",
    icon: "mistral",
  },
  {
    name: "Cloudflare AI Gateway",
    websiteUrl: "https://developers.cloudflare.com/ai-gateway/",
    apiKeyUrl: "https://dash.cloudflare.com/profile/api-tokens",
    auth: generateThirdPartyAuth(""),
    // 官方 Codex 接入页（developers.cloudflare.com/ai-gateway/integrations/
    // coding-agents/openai-codex，2026-10-14 核对）：base_url 为 …/v1/<账户 ID>/
    // <网关 ID>/openai、wire_api = "responses"，网关 token 走 Bearer；Codex 不展开
    // base_url 里的环境变量，账户 ID 只能写字面占位符（同 Azure OpenAI），网关 ID
    // 填自动创建的 default，忘了改会 401。该页明说 Anthropic、Google 等非 OpenAI
    // 模型走不了这个配置，只放 GPT
    config: generateThirdPartyConfig(
      "cloudflare_ai_gateway",
      "https://gateway.ai.cloudflare.com/v1/YOUR_ACCOUNT_ID/default/openai",
      "gpt-6.2-sol",
    ),
    // 透传端点后面就是 OpenAI 自己的 /v1/responses，custom 工具（apply_patch）
    // 原生支持；后端给 GPT 行镜像官方目录条目（档位、窗口随官方），同 OpenRouter
    // 不写 modelCatalog。2026-12-11 日常默认改为 gpt-6.2-sol；gpt-6.3-astra
    // 随官方目录出现。不用 REST 统一 API 的 /ai/v1/responses：那一层是否原样
    // 转发 custom 工具未证实
    apiFormat: "openai_responses",
    category: "cloud_provider",
    icon: "cloudflare",
  },
  {
    name: "MomoAI",
    websiteUrl: "https://momoai.asia/",
    apiKeyUrl: "https://momoai.asia/",
    auth: generateThirdPartyAuth(""),
    config: generateThirdPartyConfig(
      "momoai",
      "https://momoai.asia/v1",
      "gpt-5.5",
    ),
    category: "third_party",
    endpointCandidates: ["https://momoai.asia/v1"],
    icon: "generic",
  },
];
