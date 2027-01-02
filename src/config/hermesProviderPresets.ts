/**
 * Hermes Agent provider presets configuration
 * Hermes uses custom_providers array in config.yaml
 */
import type { ProviderCategory } from "../types";
import type { PresetTheme, TemplateValueConfig } from "./claudeProviderPresets";
import type { PresetFamilyFields } from "./presetFamilies";

/**
 * A model entry under a Hermes custom_provider.
 *
 * Serialized to YAML as a dict keyed by `id`:
 *
 * ```yaml
 * models:
 *   anthropic/claude-opus-5:
 *     context_length: 200000
 * ```
 *
 * Hermes' `_VALID_CUSTOM_PROVIDER_FIELDS` (hermes_cli/config.py) does not include
 * `max_tokens` at the per-model level — writing it produces an "unknown field"
 * warning on Hermes startup. Max tokens is a per-request parameter, not a
 * provider-level config.
 */
export interface HermesModel {
  /** Model ID — becomes the YAML key and the value written to top-level model.default. */
  id: string;
  /** Optional display label (UI only, not serialized to YAML). */
  name?: string;
  /** Override the auto-detected context window. */
  context_length?: number;
  /**
   * Declares that the model accepts image input. Hermes reads it per model
   * (`agent/image_routing.py`, `vision` is an alias); when absent it falls
   * back to its own catalog and treats unknown models as text-only.
   */
  supports_vision?: boolean;
}

/**
 * Top-level `model:` defaults suggested by a preset.
 *
 * Written to the YAML `model:` section when the user switches to this provider.
 * Per-model `context_length` lives on the individual `HermesModel` entries and
 * flows through `custom_providers[].models`, not this object.
 */
export interface HermesSuggestedDefaults {
  model: {
    /** Model ID for `model.default`. Typically equals `models[0].id`. */
    default: string;
    /** Value for `model.provider`. Omit to use the custom_provider name. */
    provider?: string;
  };
}

/** Hermes custom_provider protocol mode. Always written explicitly. */
export type HermesApiMode =
  | "chat_completions"
  | "anthropic_messages"
  | "codex_responses"
  | "bedrock_converse";

/** Default mode used when a provider has no stored value yet. */
export const HERMES_DEFAULT_API_MODE: HermesApiMode = "chat_completions";

/** Dropdown options for the API Mode selector. `labelKey` is looked up in i18n. */
export const hermesApiModes: Array<{
  value: HermesApiMode;
  labelKey: string;
}> = [
  { value: "chat_completions", labelKey: "hermes.form.apiModeChatCompletions" },
  {
    value: "anthropic_messages",
    labelKey: "hermes.form.apiModeAnthropicMessages",
  },
  { value: "codex_responses", labelKey: "hermes.form.apiModeCodexResponses" },
  {
    value: "bedrock_converse",
    labelKey: "hermes.form.apiModeBedrockConverse",
  },
];

export interface HermesProviderPreset extends PresetFamilyFields {
  name: string;
  nameKey?: string;
  websiteUrl: string;
  apiKeyUrl?: string;
  settingsConfig: HermesProviderSettingsConfig;
  isOfficial?: boolean;
  isPartner?: boolean;
  primePartner?: boolean; // 旧版的置顶合作伙伴标记；v7 起界面不再读取，新预设不写
  partnerPromotionKey?: string;
  category?: ProviderCategory;
  templateValues?: Record<string, TemplateValueConfig>;
  theme?: PresetTheme;
  icon?: string;
  iconColor?: string;
  isCustomTemplate?: boolean;
  /** Optional top-level `model:` defaults written on switch. */
  suggestedDefaults?: HermesSuggestedDefaults;
  /**
   * Provider key prefilled when the preset is picked. Set it when the obvious
   * name is a Hermes built-in provider id (e.g. `minimax`): Hermes routes
   * `model.provider` to the built-in, ignoring a same-named custom_provider.
   */
  providerKey?: string;
}

export interface HermesProviderSettingsConfig {
  name: string;
  base_url?: string;
  api_key?: string;
  api_mode?: HermesApiMode;
  /** UI-side ordered list; serialized to YAML as a dict keyed by id. */
  models?: HermesModel[];
  /** Delay in seconds between consecutive requests to this provider. */
  rate_limit_delay?: number;
  [key: string]: unknown;
}

// Model lists that several presets share, each named after the first preset
// that uses it. Every call builds fresh objects, so presets never share state.
const kimiModels = (): HermesModel[] => [
  {
    id: "kimi-k3.1-pro",
    name: "Kimi K3.1 Pro",
    context_length: 1048576,
  },
  {
    id: "kimi-k3.2-flash",
    name: "Kimi K3.2 Flash",
    context_length: 1048576,
    supports_vision: true,
  },
  { id: "kimi-k3", name: "Kimi K3", context_length: 1048576 },
];

const kimiForCodingModels = (): HermesModel[] => [
  // 套餐里的 ID 没有 kimi- 前缀；窗口和识图照官方 Hermes 教程
  {
    id: "k3.2-flash",
    name: "Kimi K3.2 Flash",
    context_length: 1048576,
    supports_vision: true,
  },
  { id: "kimi-for-coding", name: "Kimi For Coding" },
];

const volcengineAgentPlanModels = (): HermesModel[] => [
  {
    id: "ark-code-latest",
    name: "Ark Code Latest",
  },
];

const zhipuGlmModels = (): HermesModel[] => [
  { id: "glm-5.4", name: "GLM-5.4", context_length: 1048576 },
  { id: "glm-5.3", name: "GLM-5.3" },
  { id: "glm-5.3-flash", name: "GLM-5.3-Flash", context_length: 1048576 },
];

const qwenAiPlatformModels = (): HermesModel[] => [
  { id: "qwen3.8-max", name: "Qwen3.8 Max", context_length: 983616 },
  { id: "qwen3.8-flash", name: "Qwen3.8 Flash", context_length: 983616 },
];

const miniMaxPaygModels = (): HermesModel[] => [
  { id: "MiniMax-M4", name: "MiniMax M4", supports_vision: true },
  {
    id: "MiniMax-M3.1-Flash",
    name: "MiniMax M3.1 Flash",
    supports_vision: true,
  },
];

const miniMaxPlanModels = (): HermesModel[] => [
  ...miniMaxPaygModels(),
  { id: "DeepSeek-Flash", name: "DeepSeek Flash", supports_vision: true },
];

export const hermesProviderPresets: HermesProviderPreset[] = [
  // ===== 赞助商预设：文件顺序与 README 赞助商表对齐（仅维护约定；应用内一律按显示名排序，不置顶）=====
  {
    name: "Kimi",
    family: "kimi",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://platform.kimi.com",
    settingsConfig: {
      name: "kimi",
      base_url: "https://api.moonshot.cn/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: kimiModels(),
    },
    category: "cn_official",
    icon: "kimi",
    suggestedDefaults: {
      // 2026-11-03 盘点：K2 系列 2026-10-31 起对新用户停售、2026-12 月底
      // 退役；默认改 K 系旗舰 kimi-k3.1-pro（1M 上下文）
      model: { default: "kimi-k3.1-pro", provider: "kimi" },
    },
  },
  // API 开放平台海外/Global 变体：platform.kimi.ai + api.moonshot.ai 端点
  {
    name: "Kimi Global",
    family: "kimi",
    planKey: "payg",
    regionKey: "intl",
    websiteUrl: "https://platform.kimi.ai",
    settingsConfig: {
      name: "kimi",
      base_url: "https://api.moonshot.ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: kimiModels(),
    },
    category: "cn_official",
    icon: "kimi",
    suggestedDefaults: {
      // 2026-11-03 盘点：K2 系列 2026-10-31 起对新用户停售、2026-12 月底
      // 退役；默认改 K 系旗舰 kimi-k3.1-pro（1M 上下文）
      model: { default: "kimi-k3.1-pro", provider: "kimi" },
    },
  },
  {
    name: "Kimi For Coding",
    family: "kimi",
    planKey: "coding",
    regionKey: "cn",
    websiteUrl: "https://www.kimi.com/code/",
    settingsConfig: {
      name: "kimi_coding",
      base_url: "https://api.kimi.com/coding/",
      api_key: "",
      api_mode: "anthropic_messages",
      models: kimiForCodingModels(),
    },
    category: "cn_official",
    icon: "kimi",
    suggestedDefaults: {
      model: { default: "k3.2-flash", provider: "kimi_coding" },
    },
  },
  // 海外/Global 变体：kimi.ai/code + api.kimi.ai 端点，其余与国内版一致
  {
    name: "Kimi For Coding Global",
    family: "kimi",
    planKey: "coding",
    regionKey: "intl",
    websiteUrl: "https://www.kimi.ai/code",
    settingsConfig: {
      name: "kimi_coding",
      base_url: "https://api.kimi.ai/coding/",
      api_key: "",
      api_mode: "anthropic_messages",
      models: kimiForCodingModels(),
    },
    category: "cn_official",
    icon: "kimi",
    suggestedDefaults: {
      model: { default: "k3.2-flash", provider: "kimi_coding" },
    },
  },
  {
    name: "火山 Agent Plan",
    family: "volcengine",
    planKey: "agentPlan",
    websiteUrl: "https://www.volcengine.com/activity/agentplan",
    apiKeyUrl: "https://www.volcengine.com/activity/agentplan",
    settingsConfig: {
      name: "ark_agentplan",
      base_url: "https://ark.cn-beijing.volces.com/api/plan",
      api_key: "",
      api_mode: "anthropic_messages",
      models: volcengineAgentPlanModels(),
    },
    category: "cn_official",
    icon: "huoshan",
    iconColor: "#3370FF",
    suggestedDefaults: {
      model: {
        default: "ark-code-latest",
        provider: "ark_agentplan",
      },
    },
  },
  {
    name: "火山 Coding Plan",
    family: "volcengine",
    planKey: "codingPlan",
    websiteUrl: "https://www.volcengine.com/activity/codingplan",
    apiKeyUrl: "https://www.volcengine.com/activity/codingplan",
    settingsConfig: {
      name: "ark_codingplan",
      base_url: "https://ark.cn-beijing.volces.com/api/coding",
      api_key: "",
      api_mode: "anthropic_messages",
      models: volcengineAgentPlanModels(),
    },
    category: "cn_official",
    icon: "huoshan",
    iconColor: "#3370FF",
    suggestedDefaults: {
      model: {
        default: "ark-code-latest",
        provider: "ark_codingplan",
      },
    },
  },
  {
    name: "BytePlus",
    websiteUrl: "https://www.byteplus.com/en/product/modelark",
    apiKeyUrl: "https://www.byteplus.com/en/product/modelark",
    settingsConfig: {
      name: "byteplus",
      base_url: "https://ark.ap-southeast.bytepluses.com/api/coding",
      api_key: "",
      api_mode: "anthropic_messages",
      models: volcengineAgentPlanModels(),
    },
    category: "cn_official",
    icon: "byteplus",
    iconColor: "#3370FF",
    suggestedDefaults: {
      model: {
        default: "ark-code-latest",
        provider: "byteplus",
      },
    },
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
    settingsConfig: {
      name: "doubao_seed",
      base_url: "https://ark.cn-beijing.volces.com/api/compatible",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        {
          id: "doubao-seed-2-1-pro-260915",
          name: "Doubao Seed 2.1 Pro",
        },
      ],
    },
    category: "cn_official",
    icon: "doubao",
    iconColor: "#3370FF",
    suggestedDefaults: {
      model: {
        default: "doubao-seed-2-1-pro-260915",
        provider: "doubao_seed",
      },
    },
  },
  // ===== 非赞助商预设：应用内展示按显示名排序，此处文件顺序不影响展示 =====
  {
    name: "DeepSeek",
    nameKey: "providerForm.presets.deepseek",
    websiteUrl: "https://platform.deepseek.com",
    apiKeyUrl: "https://platform.deepseek.com/api_keys",
    settingsConfig: {
      name: "deepseek",
      base_url: "https://api.deepseek.com",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "deepseek-flash",
          name: "DeepSeek V4.1 Flash",
          context_length: 1000000,
        },
      ],
    },
    category: "cn_official",
    icon: "deepseek",
    iconColor: "#4D6BFE",
    suggestedDefaults: {
      model: { default: "deepseek-flash", provider: "deepseek" },
    },
  },
  {
    name: "Nous Research",
    websiteUrl: "https://nousresearch.com",
    apiKeyUrl: "https://portal.nousresearch.com/",
    settingsConfig: {
      name: "nous",
      base_url: "https://inference-api.nousresearch.com/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "Hermes-4-405B",
          name: "Hermes 4 405B",
          context_length: 131072,
        },
        {
          id: "Hermes-4-70B",
          name: "Hermes 4 70B",
          context_length: 131072,
        },
      ],
    },
    isOfficial: true,
    category: "official",
    icon: "hermes",
    iconColor: "#7C3AED",
    suggestedDefaults: {
      model: { default: "Hermes-4-405B", provider: "nous" },
    },
  },

  // 字段映射：env.ANTHROPIC_BASE_URL → base_url；env.ANTHROPIC_AUTH_TOKEN → api_key；
  // apiFormat "anthropic"(默认) → api_mode "anthropic_messages"；
  // apiFormat "openai_chat" → api_mode "chat_completions"；
  // ANTHROPIC_MODEL / DEFAULT_HAIKU / SONNET / OPUS_MODEL 去重后塞进 models[]。
  {
    name: "Zhipu GLM",
    family: "zhipu",
    regionKey: "cn",
    websiteUrl: "https://open.bigmodel.cn",
    apiKeyUrl: "https://www.bigmodel.cn/claude-code",
    settingsConfig: {
      name: "zhipu_glm",
      base_url: "https://open.bigmodel.cn/api/coding/paas/v4",
      api_key: "",
      api_mode: "chat_completions",
      models: zhipuGlmModels(),
    },
    category: "cn_official",
    icon: "zhipu",
    iconColor: "#0F62FE",
    suggestedDefaults: {
      model: { default: "glm-5.4", provider: "zhipu_glm" },
    },
  },
  {
    name: "Zhipu GLM en",
    family: "zhipu",
    regionKey: "intl",
    websiteUrl: "https://z.ai",
    apiKeyUrl: "https://z.ai/subscribe",
    settingsConfig: {
      name: "zhipu_glm_en",
      base_url: "https://api.z.ai/api/coding/paas/v4",
      api_key: "",
      api_mode: "chat_completions",
      models: zhipuGlmModels(),
    },
    category: "cn_official",
    icon: "zhipu",
    iconColor: "#0F62FE",
    suggestedDefaults: {
      model: { default: "glm-5.4", provider: "zhipu_glm_en" },
    },
  },
  {
    // 腾讯云 Token Plan 个人版（1823/130060，2026-08-21 版）：通用 + Hy 两
    // 系列共用同一端点与 API Key，模型合并两系列；Auto 智能路由调用 ID 是
    // tc-code-latest。官方未发 Hermes 专属接入页，按工具无关的 /plan/v3
    // OpenAI Chat 端点收录（与市场线 1300/80643 的 chat_completions 模式
    // 一致）。kimi-k2.5 官方 2026-08-31 下线不收；minimax-m2.5 真 Key
    // 实测可用（2026-08-31）照实收
    name: "Tencent Token Plan",
    family: "tencent",
    planKey: "tokenPlan",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan",
    settingsConfig: {
      name: "tencent_token_plan",
      base_url: "https://api.lkeap.cloud.tencent.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "tc-code-latest", name: "Auto" },
        { id: "deepseek-v4-flash-202605", name: "DeepSeek V4 Flash" },
        { id: "minimax-m2.7", name: "MiniMax M2.7" },
        { id: "glm-5", name: "GLM-5" },
        { id: "glm-5.1", name: "GLM-5.1" },
        { id: "glm-5.2", name: "GLM-5.2" },
        { id: "hy3", name: "Hy3" },
        { id: "hy3-preview", name: "Hy3 Preview" },
      ],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: { default: "tc-code-latest", provider: "tencent_token_plan" },
    },
  },
  {
    // 国际站（新加坡地域）个人版（intl 1300/81315，2026-08-20 版）：Auto
    // 调用 ID 是 auto（≠国内 tc-code-latest），阵容不同（无 GLM-5/5.1/
    // Hy3）。端点用国际站文档钦定的 tencentcloudmaas.com 域；Key 按站独立
    name: "Tencent Token Plan (Intl)",
    family: "tencent",
    planKey: "tokenPlan",
    regionKey: "intl",
    websiteUrl: "https://www.tencentcloud.com/products/tokenhub",
    apiKeyUrl: "https://console.tencentcloud.com/tokenhub/tokenplan",
    settingsConfig: {
      name: "tencent_token_plan_intl",
      base_url: "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "auto", name: "Auto" },
        { id: "glm-5.2", name: "GLM-5.2" },
        { id: "kimi-k2.6", name: "Kimi K2.6" },
        { id: "deepseek-v4-flash-202605", name: "DeepSeek V4 Flash" },
        { id: "minimax-m3", name: "MiniMax M3" },
      ],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: { default: "auto", provider: "tencent_token_plan_intl" },
    },
  },
  {
    // Token Plan 企业版专业套餐（1823/130659，2026-08-25 版，广州地域）：
    // kimi-k2.5 官方 2026-08-31 下线不收；minimax-m2.5 文档已除名但真 Key
    // 实测可用（2026-08-31），照实收录
    name: "Tencent Token Plan Enterprise Pro",
    family: "tencent",
    planKey: "enterprisePro",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan-e",
    settingsConfig: {
      name: "tencent_token_plan_enterprise_pro",
      base_url: "https://tokenhub.tencentmaas.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "auto", name: "Auto" },
        { id: "glm-5.3", name: "GLM-5.3" },
        { id: "glm-5.2", name: "GLM-5.2" },
        { id: "glm-5", name: "GLM-5" },
        { id: "glm-5.1", name: "GLM-5.1" },
        { id: "glm-5-turbo", name: "GLM-5 Turbo" },
        { id: "kimi-k2.7-code", name: "Kimi K2.7 Code" },
        { id: "kimi-k2.7-code-highspeed", name: "Kimi K2.7 Code HighSpeed" },
        { id: "kimi-k2.6", name: "Kimi K2.6" },
        { id: "minimax-m3", name: "MiniMax M3" },
        { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash" },
        { id: "deepseek-v4-flash-0731", name: "DeepSeek V4 Flash 0731 GA" },
        { id: "deepseek-v4-flash-202605", name: "DeepSeek V4 Flash Official" },
      ],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: {
        default: "auto",
        provider: "tencent_token_plan_enterprise_pro",
      },
    },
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
    settingsConfig: {
      name: "tencent_token_plan_enterprise_pro_intl",
      base_url: "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "auto", name: "Auto" },
        { id: "glm-5.3", name: "GLM-5.3" },
        { id: "glm-5.2", name: "GLM-5.2" },
        { id: "minimax-m3", name: "MiniMax M3" },
        { id: "kimi-k2.7-code", name: "Kimi K2.7 Code" },
        { id: "kimi-k2.7-code-highspeed", name: "Kimi K2.7 Code HighSpeed" },
        { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash" },
        { id: "deepseek-v4-flash-0731", name: "DeepSeek V4 Flash 0731 GA" },
        { id: "deepseek-v4-flash-202605", name: "DeepSeek V4 Flash Official" },
      ],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: {
        default: "auto",
        provider: "tencent_token_plan_enterprise_pro_intl",
      },
    },
  },
  {
    // Token Plan 企业版轻享套餐（1823/131173，2026-08-28 版）：仅 Auto 模型
    name: "Tencent Token Plan Enterprise Lite",
    family: "tencent",
    planKey: "enterpriseLite",
    regionKey: "cn",
    websiteUrl: "https://cloud.tencent.com/product/tokenhub",
    apiKeyUrl: "https://console.cloud.tencent.com/tokenhub/tokenplan-e",
    settingsConfig: {
      name: "tencent_token_plan_enterprise_lite",
      base_url: "https://tokenhub.tencentmaas.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [{ id: "auto", name: "Auto" }],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: {
        default: "auto",
        provider: "tencent_token_plan_enterprise_lite",
      },
    },
  },
  {
    // 国际站企业版轻享套餐（intl 1300/81490）：新加坡地域（资源调度范围
    // Global），仅 Auto 模型
    name: "Tencent Token Plan Enterprise Lite (Intl)",
    family: "tencent",
    planKey: "enterpriseLite",
    regionKey: "intl",
    websiteUrl: "https://www.tencentcloud.com/products/tokenhub",
    apiKeyUrl: "https://console.tencentcloud.com/tokenhub/tokenplan-e",
    settingsConfig: {
      name: "tencent_token_plan_enterprise_lite_intl",
      base_url: "https://tokenhub-intl.tencentcloudmaas.com/plan/v3",
      api_key: "",
      api_mode: "chat_completions",
      models: [{ id: "auto", name: "Auto" }],
    },
    category: "cn_official",
    icon: "tencent",
    iconColor: "#0052D9",
    suggestedDefaults: {
      model: {
        default: "auto",
        provider: "tencent_token_plan_enterprise_lite_intl",
      },
    },
  },
  {
    // 千帆 Token Plan 个人版（2026-07-13 起替代 Coding Plan 发售）：官方
    // Hermes 接入页确认 /v2/tokenplan/personal、默认 deepseek-v4-pro（其
    // api_mode 写 "openai_messages"，本仓 OpenAI Chat 端点惯例统一映射为
    // chat_completions）；阵容=Token Plan 主文档 2026-08-14 版六模型。
    // 2026-10-25 起去掉 deepseek-v4-pro（贵且效果不如 Flash），默认改用 V4 Flash
    name: "Baidu Qianfan Token Plan",
    websiteUrl: "https://cloud.baidu.com/product/codingplan.html",
    apiKeyUrl: "https://console.bce.baidu.com/qianfan/resource/token-plan",
    settingsConfig: {
      name: "qianfan_tokenplan",
      base_url: "https://qianfan.baidubce.com/v2/tokenplan/personal",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "deepseek-v4-flash", name: "DeepSeek V4 Flash" },
        { id: "deepseek-v4-flash-0731", name: "DeepSeek V4 Flash 0731" },
        { id: "glm-5.2", name: "GLM-5.2" },
        { id: "glm-5.1", name: "GLM-5.1" },
        { id: "kimi-k2.6", name: "Kimi K2.6" },
      ],
    },
    category: "cn_official",
    icon: "baidu",
    iconColor: "#2932E1",
    suggestedDefaults: {
      model: { default: "deepseek-v4-flash", provider: "qianfan_tokenplan" },
    },
  },
  {
    name: "千问AI平台",
    family: "qianwen",
    planKey: "payg",
    websiteUrl: "https://platform.qianwenai.com/",
    apiKeyUrl: "https://platform.qianwenai.com/home/api-keys",
    settingsConfig: {
      name: "qianwenai",
      base_url: "https://maas.qianwenaiapi.com/compatible-mode/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: qwenAiPlatformModels(),
    },
    category: "cn_official",
    icon: "qianwenai",
    iconColor: "#624AFF",
    suggestedDefaults: {
      model: { default: "qwen3.8-max", provider: "qianwenai" },
    },
  },
  {
    name: "千问AI平台 Coding Plan",
    family: "qianwen",
    planKey: "codingPlan",
    websiteUrl: "https://bailian.console.aliyun.com",
    settingsConfig: {
      name: "qianwenai_coding_plan",
      base_url: "https://coding.dashscope.aliyuncs.com/apps/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        // 2026-11-03 盘点：qwen3-coder-plus / qwen3-max 已于 2026-10-10 停服
        // （下线公告含 Coding Plan 支持模型，官方推荐替换 qwen3.7-plus）；
        // 默认改 qwen3.7-plus，qwen3-coder-plus 行保留给存量用户
        { id: "qwen3.7-plus", name: "Qwen3.7 Plus", context_length: 1000000 },
        { id: "qwen3.6-plus", name: "Qwen3.6 Plus", context_length: 1000000 },
        { id: "qwen3-coder-plus", name: "Qwen3 Coder Plus" },
      ],
    },
    category: "cn_official",
    icon: "qianwenai",
    iconColor: "#624AFF",
    suggestedDefaults: {
      model: {
        default: "qwen3.7-plus",
        provider: "qianwenai_coding_plan",
      },
    },
  },
  {
    name: "千问AI平台 Token Plan",
    family: "qianwen",
    planKey: "tokenPlan",
    websiteUrl: "https://platform.qianwenai.com/pricing/token-plan",
    apiKeyUrl: "https://platform.qianwenai.com/home/api-keys",
    settingsConfig: {
      name: "qianwenai_token_plan",
      base_url: "https://token-plan.maas.qianwenaiapi.com/apps/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        { id: "qwen4-max", name: "Qwen4 Max", context_length: 983616 },
        ...qwenAiPlatformModels(),
      ],
    },
    category: "cn_official",
    icon: "qianwenai",
    iconColor: "#624AFF",
    suggestedDefaults: {
      model: { default: "qwen4-max", provider: "qianwenai_token_plan" },
    },
  },
  // ===== QwenCloud（DashScope 国际站）=====
  // 与上面国内条目是两套独立站点：域名、控制台、密钥互不通用。
  // QwenCloud 与 Token Plan 都用 anthropic_messages，地址不带 /v1（与官方
  // hermes 文档一致，这点和 OpenCode / OpenClaw 不同，勿互相照搬）。
  {
    name: "QwenCloud",
    family: "qwencloud",
    planKey: "payg",
    websiteUrl: "https://home.qwencloud.com/",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    settingsConfig: {
      name: "qwencloud",
      base_url: "https://ap-southeast-1.maas.qwencloudapi.com/apps/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        { id: "qwen3.8-max", name: "Qwen3.8 Max", context_length: 983616 },
        { id: "qwen3.8-flash", name: "Qwen3.8 Flash", context_length: 983616 },
        { id: "qwen3.7-max", name: "Qwen3.7 Max", context_length: 1000000 },
      ],
    },
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
    suggestedDefaults: {
      model: { default: "qwen3.8-max", provider: "qwencloud" },
    },
  },
  {
    name: "QwenCloud For Coding",
    family: "qwencloud",
    planKey: "coding",
    websiteUrl: "https://www.qwencloud.com",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    settingsConfig: {
      name: "qwencloud_coding",
      base_url: "https://coding-intl.dashscope.aliyuncs.com/apps/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        { id: "qwen3.7-plus", name: "Qwen3.7 Plus", context_length: 1000000 },
        { id: "qwen3.6-plus", name: "Qwen3.6 Plus", context_length: 1000000 },
        {
          id: "qwen3-coder-plus",
          name: "Qwen3 Coder Plus",
          context_length: 131072,
        },
      ],
    },
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
    suggestedDefaults: {
      model: { default: "qwen3.7-plus", provider: "qwencloud_coding" },
    },
  },
  {
    name: "QwenCloud Token Plan",
    family: "qwencloud",
    planKey: "tokenPlan",
    websiteUrl: "https://www.qwencloud.com/pricing/token-plan",
    apiKeyUrl: "https://home.qwencloud.com/api-keys",
    settingsConfig: {
      name: "qwencloud_token_plan",
      base_url: "https://token-plan.maas.qwencloudapi.com/apps/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [
        { id: "qwen4-max", name: "Qwen4 Max", context_length: 983616 },
        { id: "qwen3.8-max", name: "Qwen3.8 Max", context_length: 983616 },
        { id: "qwen3.8-flash", name: "Qwen3.8 Flash", context_length: 983616 },
        { id: "qwen3.7-max", name: "Qwen3.7 Max", context_length: 1000000 },
        { id: "qwen3.7-plus", name: "Qwen3.7 Plus", context_length: 1000000 },
        { id: "qwen3.6-plus", name: "Qwen3.6 Plus", context_length: 1000000 },
        { id: "qwen3.6-flash", name: "Qwen3.6 Flash", context_length: 1000000 },
      ],
    },
    category: "cn_official",
    icon: "qwencloud",
    iconColor: "#6336E7",
    suggestedDefaults: {
      model: { default: "qwen4-max", provider: "qwencloud_token_plan" },
    },
  },
  {
    name: "StepFun",
    websiteUrl: "https://platform.stepfun.ai",
    apiKeyUrl: "https://platform.stepfun.ai/interface-key",
    settingsConfig: {
      name: "stepfun",
      base_url: "https://api.stepfun.ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        // 第一项是启用后写进 Hermes 的默认模型
        {
          id: "step-5",
          name: "Step 5",
          context_length: 1000000,
        },
        { id: "step-3.5-flash", name: "Step 3.5 Flash" },
        {
          id: "step-3.7-flash",
          name: "Step 3.7 Flash",
          context_length: 256000,
        },
      ],
    },
    category: "cn_official",
    icon: "stepfun",
    suggestedDefaults: {
      model: { default: "step-5", provider: "stepfun" },
    },
  },
  {
    name: "StreamLake",
    family: "streamlake",
    regionKey: "cn",
    websiteUrl: "https://www.streamlake.com",
    apiKeyUrl: "https://console.streamlake.com/console/wanqing/api-key",
    settingsConfig: {
      name: "streamlake",
      base_url:
        "https://wanqing.streamlakeapi.com/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [{ id: "kat-coder-pro-v2.5", name: "KAT-Coder Pro V2.5" }],
    },
    category: "cn_official",
    icon: "streamlake",
    suggestedDefaults: {
      model: { default: "kat-coder-pro-v2.5", provider: "streamlake" },
    },
  },
  {
    name: "StreamLake en",
    family: "streamlake",
    regionKey: "intl",
    websiteUrl: "https://console.streamlake.ai",
    apiKeyUrl: "https://console.streamlake.ai/console/api-key",
    settingsConfig: {
      name: "streamlake_en",
      base_url:
        "https://vanchin.streamlake.ai/api/gateway/v1/endpoints/kat-coder-pro-v2.5/claude-code-proxy",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [{ id: "kat-coder-pro-v2.5", name: "KAT-Coder Pro V2.5" }],
    },
    category: "cn_official",
    icon: "streamlake",
    suggestedDefaults: {
      model: { default: "kat-coder-pro-v2.5", provider: "streamlake_en" },
    },
  },
  {
    name: "Longcat",
    websiteUrl: "https://longcat.chat/platform",
    apiKeyUrl: "https://longcat.chat/platform/api_keys",
    settingsConfig: {
      name: "longcat",
      base_url: "https://api.longcat.chat/openai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [{ id: "LongCat-2.5", name: "LongCat 2.5" }],
    },
    category: "cn_official",
    icon: "longcat",
    iconColor: "#29E154",
    suggestedDefaults: {
      model: { default: "LongCat-2.5", provider: "longcat" },
    },
  },
  {
    name: "XingChenAGI",
    websiteUrl: "https://www.teleai.com.cn",
    apiKeyUrl:
      "https://console.teleai.com.cn/model-service-web/system-management/api-key",
    settingsConfig: {
      name: "xingchenagi",
      base_url: "https://api-maas.teleai.com.cn/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "Xing4.1-Preview",
          name: "Xing4.1-Preview",
          context_length: 1024000,
        },
      ],
    },
    category: "cn_official",
    icon: "xingchenagi",
    suggestedDefaults: {
      model: { default: "Xing4.1-Preview", provider: "xingchenagi" },
    },
  },
  {
    name: "MiniMax",
    family: "minimax",
    planKey: "tokenPlan",
    regionKey: "cn",
    websiteUrl: "https://platform.minimax.cn",
    apiKeyUrl: "https://platform.minimax.cn/subscribe/token-plan",
    // minimax / minimax-cn are Hermes built-ins that shadow custom_providers
    providerKey: "cc-switch-minimax",
    settingsConfig: {
      name: "cc-switch-minimax",
      base_url: "https://api.minimax.cn/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: miniMaxPlanModels(),
      // Title generation uses the small model; DeepSeek-Flash accepts reasoning_effort none
      title_generation_model: "DeepSeek-Flash",
    },
    category: "cn_official",
    theme: { backgroundColor: "#f64551", textColor: "#FFFFFF" },
    icon: "minimax",
    iconColor: "#FF6B6B",
    suggestedDefaults: {
      model: { default: "MiniMax-M4", provider: "cc-switch-minimax" },
    },
  },
  {
    name: "MiniMax en",
    family: "minimax",
    planKey: "tokenPlan",
    regionKey: "intl",
    websiteUrl: "https://platform.minimax.io",
    apiKeyUrl: "https://platform.minimax.io/subscribe/coding-plan",
    providerKey: "cc-switch-minimax-en",
    settingsConfig: {
      name: "cc-switch-minimax-en",
      base_url: "https://api.minimax.io/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: miniMaxPlanModels(),
      // Title generation uses the small model; DeepSeek-Flash accepts reasoning_effort none
      title_generation_model: "DeepSeek-Flash",
    },
    category: "cn_official",
    theme: { backgroundColor: "#f64551", textColor: "#FFFFFF" },
    icon: "minimax",
    iconColor: "#FF6B6B",
    suggestedDefaults: {
      model: {
        default: "MiniMax-M4",
        provider: "cc-switch-minimax-en",
      },
    },
  },
  {
    name: "MiniMax Pay-as-you-go",
    family: "minimax",
    planKey: "payg",
    regionKey: "cn",
    websiteUrl: "https://platform.minimax.cn",
    apiKeyUrl:
      "https://platform.minimax.cn/user-center/basic-information/interface-key",
    providerKey: "cc-switch-minimax-payg",
    settingsConfig: {
      name: "cc-switch-minimax-payg",
      base_url: "https://api.minimax.cn/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: miniMaxPaygModels(),
      title_generation_model: "MiniMax-M3.1-Flash",
    },
    category: "cn_official",
    theme: { backgroundColor: "#f64551", textColor: "#FFFFFF" },
    icon: "minimax",
    iconColor: "#FF6B6B",
    suggestedDefaults: {
      model: { default: "MiniMax-M4", provider: "cc-switch-minimax-payg" },
    },
  },
  {
    name: "MiniMax Pay-as-you-go en",
    family: "minimax",
    planKey: "payg",
    regionKey: "intl",
    websiteUrl: "https://platform.minimax.io",
    apiKeyUrl:
      "https://platform.minimax.io/user-center/basic-information/interface-key",
    providerKey: "cc-switch-minimax-en-payg",
    settingsConfig: {
      name: "cc-switch-minimax-en-payg",
      base_url: "https://api.minimax.io/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: miniMaxPaygModels(),
      title_generation_model: "MiniMax-M3.1-Flash",
    },
    category: "cn_official",
    theme: { backgroundColor: "#f64551", textColor: "#FFFFFF" },
    icon: "minimax",
    iconColor: "#FF6B6B",
    suggestedDefaults: {
      model: {
        default: "MiniMax-M4",
        provider: "cc-switch-minimax-en-payg",
      },
    },
  },
  {
    name: "BaiLing",
    websiteUrl: "https://developer.ant-ling.com/zh-CN/docs/",
    apiKeyUrl: "https://chat.ant-ling.com/open",
    settingsConfig: {
      name: "bailing",
      base_url: "https://api.ant-ling.com/anthropic",
      api_key: "",
      api_mode: "anthropic_messages",
      models: [{ id: "Ling-2.6-1T", name: "Ling 2.6 1T" }],
    },
    category: "cn_official",
    suggestedDefaults: {
      model: { default: "Ling-2.6-1T", provider: "bailing" },
    },
    icon: "bailing",
  },
  {
    name: "Ollama Cloud",
    websiteUrl: "https://ollama.com",
    apiKeyUrl: "https://ollama.com/settings/keys",
    settingsConfig: {
      // Hermes 自带内置 provider ollama-cloud（读 OLLAMA_API_KEY），用下划线
      // 名避免与之同名，确保走这里的 custom_providers 与 api_key
      name: "ollama_cloud",
      // 云端 OpenAI 兼容 base（docs.ollama.com/api/openai-compatibility，
      // 2026-10-14 核对）；窗口取 https://ollama.com/api/show
      base_url: "https://ollama.com/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "glm-5.3", name: "GLM-5.3", context_length: 1048576 },
        {
          id: "glm-5.3-flash",
          name: "GLM-5.3-Flash",
          context_length: 1048576,
        },
        { id: "kimi-k3", name: "Kimi K3", context_length: 1048576 },
        {
          id: "deepseek-v4.1-flash",
          name: "DeepSeek V4.1 Flash",
          context_length: 1048576,
        },
        { id: "minimax-m3", name: "MiniMax M3", context_length: 512000 },
      ],
    },
    category: "cloud_provider",
    icon: "ollama",
    suggestedDefaults: {
      model: { default: "glm-5.3", provider: "ollama_cloud" },
    },
  },
  {
    name: "Ollama",
    websiteUrl: "https://ollama.com",
    settingsConfig: {
      // Hermes 里 ollama / local 都是指向 custom 的别名（hermes_cli/auth.py），
      // 照 ollama_cloud 先例换名避开
      name: "ollama-local",
      // Hermes 官方本机写法：base http://localhost:11434/v1、Key 留空
      //（hermes-agent.nousresearch.com/docs/integrations/providers，2026-10-14
      // 核对）。Hermes 启动时拒绝小于 64000 的窗口：这里填模型原生值，服务端
      // 实际窗口也要至少 64k（OLLAMA_CONTEXT_LENGTH 或 model.ollama_num_ctx）。
      // 模型换成自己已下载的
      base_url: "http://localhost:11434/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "qwen3.5", name: "Qwen3.5", context_length: 262144 },
        { id: "gpt-oss:20b", name: "GPT-OSS 20B", context_length: 131072 },
      ],
    },
    category: "local",
    icon: "ollama",
    suggestedDefaults: {
      model: { default: "qwen3.5", provider: "ollama-local" },
    },
  },
  {
    name: "LM Studio",
    websiteUrl: "https://lmstudio.ai",
    settingsConfig: {
      // Hermes 内置 provider lmstudio，且 lm-studio / lm_studio 都是它的别名
      //（hermes_cli/auth.py），照 ollama-local 先例换名避开
      name: "lmstudio-local",
      // base http://localhost:1234/v1、默认不鉴权，Key 留空（开启鉴权后填 API
      // Token；hermes-agent.nousresearch.com/docs/integrations/providers，
      // 2026-10-14 核对）。Hermes 启动时拒绝小于 64000 的窗口：这里填模型原生
      // 值，LM Studio 加载模型时的 context length 也要至少 64K（UI 设置或
      // lms load --context-length），加载窗口更小时同步调小。模型换成自己已
      // 下载的，或用「获取模型」从 /v1/models 拉取
      base_url: "http://localhost:1234/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "openai/gpt-oss-20b",
          name: "GPT-OSS 20B",
          context_length: 131072,
        },
      ],
    },
    category: "local",
    icon: "lmstudio",
    suggestedDefaults: {
      model: { default: "openai/gpt-oss-20b", provider: "lmstudio-local" },
    },
  },
  {
    name: "llama.cpp",
    websiteUrl: "https://github.com/ggml-org/llama.cpp",
    settingsConfig: {
      // Hermes 里 llamacpp / llama.cpp / llama-cpp 都是指向 custom 的别名
      //（hermes_cli/auth.py、providers.py），照 lmstudio-local 先例换名避开
      name: "llamacpp-local",
      // 本机 llama-server 的 OpenAI Chat base（github.com/ggml-org/llama.cpp/
      // blob/master/tools/server/README.md、hermes-agent.nousresearch.com/docs/
      // integrations/providers，2026-10-14 核对）。默认端口 b11521（PR #30159）
      // 起为 9931，v0.6.0 及更早、Homebrew 与 Docker 仍是 8080；只监听 IPv4 的
      // 127.0.0.1。不带 --api-key 时不校验，Key 留空（带了就填那个值）。Hermes
      // 启动时拒绝小于 64000 的窗口：这里填模型原生值，llama-server 的 -c 也要
      // 至少 64K（--fit 可能自动调小），实际窗口更小时同步调小。默认模型取
      // ggml-org 官方 GGUF 的 Qwen3-Coder 30B A3B，换成自己已下载的，或用
      // 「获取模型」从 /v1/models 拉取
      base_url: "http://127.0.0.1:9931/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "ggml-org/Qwen3-Coder-30B-A3B-Instruct-Q8_0-GGUF",
          name: "Qwen3-Coder 30B A3B",
          context_length: 262144,
        },
      ],
    },
    category: "local",
    icon: "llamacpp",
    suggestedDefaults: {
      model: {
        default: "ggml-org/Qwen3-Coder-30B-A3B-Instruct-Q8_0-GGUF",
        provider: "llamacpp-local",
      },
    },
  },
  {
    name: "vLLM",
    websiteUrl: "https://vllm.ai",
    settingsConfig: {
      // Hermes 里 vllm / local 都是指向 custom 的别名（hermes_cli/providers.py），
      // 照 llamacpp-local 先例换名避开
      name: "vllm-local",
      // 本机 vllm serve 的 OpenAI Chat base（docs.vllm.ai/en/latest/serving/
      // online_serving/openai_compatible_server、hermes-agent.nousresearch.com/
      // docs/integrations/providers，2026-10-14 核对）。默认端口 8000，不带
      // --host 时监听全部 IPv4 网卡，建议加 --host 127.0.0.1；工具调用要启动时加
      // --enable-auto-tool-choice --tool-call-parser qwen3_coder。不带 --api-key
      // 时不校验，Key 留空（Hermes 会发占位值 no-key-required；带了就填那个值）。
      // Hermes 启动时拒绝小于 64000 的窗口：这里填模型原生值，--max-model-len
      // 也要至少 64K，实际窗口更小时同步调小。默认模型取 vLLM Codex 接入页的
      // 示例 Qwen/Qwen3.6-27B，须与 /v1/models 的 id 一致，换成自己已下载的，
      // 或用「获取模型」从 /v1/models 拉取
      base_url: "http://localhost:8000/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "Qwen/Qwen3.6-27B",
          name: "Qwen3.6 27B",
          context_length: 262144,
        },
      ],
    },
    category: "local",
    icon: "vllm",
    suggestedDefaults: {
      model: { default: "Qwen/Qwen3.6-27B", provider: "vllm-local" },
    },
  },
  {
    name: "Meta Model API",
    websiteUrl: "https://dev.meta.ai",
    apiKeyUrl: "https://dev.meta.ai",
    settingsConfig: {
      name: "meta",
      // OpenAI Chat 端点 /v1/chat/completions（dev.meta.ai/docs/coding-agents.md，
      // 2026-10-14 核对），Bearer 鉴权；窗口取 dev.meta.ai/docs/models.md
      base_url: "https://api.meta.ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "muse-wonder-1.0",
          name: "Muse Wonder 1.0",
          context_length: 1048576,
        },
        {
          id: "muse-spark-1.3",
          name: "Muse Spark 1.3",
          context_length: 1048576,
        },
      ],
    },
    category: "cn_official",
    icon: "meta",
    suggestedDefaults: {
      model: { default: "muse-wonder-1.0", provider: "meta" },
    },
  },
  {
    name: "SambaNova",
    websiteUrl: "https://sambanova.ai",
    apiKeyUrl: "https://cloud.sambanova.ai/apis",
    settingsConfig: {
      name: "sambanova",
      // OpenAI Chat 端点 base 为 /v1（docs.sambanova.ai/docs/en/integrations/
      // opencode，2026-10-14 核对），Bearer 鉴权，窗口取公开 /v1/models 同日值。
      // 不选 anthropic_messages（OpenAPI 写明 v1 的 thinking enabled/adaptive
      // 返回 400），也不选 codex_responses（Responses 只收 function 工具）
      base_url: "https://api.sambanova.ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "MiniMax-M3", name: "MiniMax M3", context_length: 1048576 },
        { id: "gpt-oss-120b", name: "gpt-oss-120b", context_length: 131072 },
      ],
    },
    category: "cloud_provider",
    icon: "sambanova",
    suggestedDefaults: {
      model: { default: "MiniMax-M3", provider: "sambanova" },
    },
  },
  {
    name: "DigitalOcean",
    websiteUrl: "https://www.digitalocean.com/products/ai-platform",
    apiKeyUrl: "https://cloud.digitalocean.com/model-studio/manage-keys",
    settingsConfig: {
      name: "digitalocean",
      // OpenAI Chat 端点 base 为 /v1（docs.digitalocean.com/products/inference/
      // how-to/use-with-coding-agents，2026-10-14 核对），Bearer 鉴权；窗口取
      // 平台模型表（docs.digitalocean.com/products/inference/details/models
      // 同日）。四款都支持 Chat 与工具调用；Sonnet 5.5 须 Tier 3+ 账号，默认
      // 用所有等级可用的 GLM-5.3
      base_url: "https://inference.do-ai.run/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "glm-5.3", name: "GLM-5.3", context_length: 1048576 },
        { id: "kimi-k3", name: "Kimi K3", context_length: 1048576 },
        // 2026-10-25 起 DeepSeek 一律用 Flash（Pro 贵且效果不如 Flash）；
        // 平台模型表同日列有 V4.1 Flash 1017
        {
          id: "deepseek-v4.1-flash-1017",
          name: "DeepSeek V4.1 Flash 1017",
          context_length: 1048576,
        },
        {
          id: "anthropic-claude-sonnet-5.5",
          name: "Claude Sonnet 5.5",
          context_length: 1000000,
        },
      ],
    },
    category: "cloud_provider",
    icon: "digitalocean",
    suggestedDefaults: {
      model: { default: "glm-5.3", provider: "digitalocean" },
    },
  },
  {
    name: "Fireworks AI",
    websiteUrl: "https://fireworks.ai",
    apiKeyUrl: "https://app.fireworks.ai/settings/users/api-keys",
    settingsConfig: {
      // Hermes 内置 provider fireworks（别名 fireworks-ai / fw，hermes-agent.
      // nousresearch.com/docs/integrations/providers，2026-10-14 核对），与
      // custom_providers 同名时谁优先文档没写，照 huggingface-router 先例换个
      // 名字避开
      name: "fireworks-inference",
      // OpenAI Chat 端点 base 为 https://api.fireworks.ai/inference/v1
      //（docs.fireworks.ai/nexus/harnesses 同日），Bearer 鉴权，模型写全名；
      // 窗口取各模型页与定价页（同日），MiniMax M3 只开 512K
      base_url: "https://api.fireworks.ai/inference/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "accounts/fireworks/models/glm-5p3",
          name: "GLM 5.3",
          context_length: 1048576,
        },
        {
          id: "accounts/fireworks/models/kimi-k3",
          name: "Kimi K3",
          context_length: 1048576,
        },
        {
          id: "accounts/fireworks/models/deepseek-v4p1-flash",
          name: "DeepSeek V4.1 Flash",
          context_length: 1000000,
        },
        {
          id: "accounts/fireworks/models/glm-5p3-flash",
          name: "GLM 5.3 Flash",
          context_length: 1048576,
        },
        {
          id: "accounts/fireworks/models/minimax-m3",
          name: "MiniMax M3",
          context_length: 512000,
        },
      ],
    },
    category: "cloud_provider",
    icon: "fireworks",
    suggestedDefaults: {
      model: {
        default: "accounts/fireworks/models/glm-5p3",
        provider: "fireworks-inference",
      },
    },
  },
  {
    name: "Mistral AI",
    websiteUrl: "https://mistral.ai",
    // Vibe（原 Le Chat）订阅额度与 API 共用，Key 在 Code > Vibe CLI 页创建，
    // 免费 / 订阅 / 按量付费通用（docs.mistral.ai/vibe/code/cli/
    // api-keys-profiles，2026-11-06 核对）
    apiKeyUrl: "https://chat.mistral.ai/code/extensions",
    settingsConfig: {
      // Hermes 内置的 Mistral 只有语音与转写，没有 LLM provider，名字不冲突
      name: "mistral",
      // OpenAI Chat 端点 base 为 https://api.mistral.ai/v1（docs.mistral.ai/
      // openapi.yaml，2026-10-14 核对），Bearer 鉴权。模型用官方模型表
      //（docs.mistral.ai/models.md，2026-11-06 核对）的 GA 型号：Medium 3.5 已于
      // 10-31 弃用，主力改 Large 4（窗口官方写 1M，按 1000000 计），Small 4 为
      // 256k
      base_url: "https://api.mistral.ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "mistral-large-4",
          name: "Mistral Large 4",
          context_length: 1000000,
        },
        {
          id: "mistral-small-2603",
          name: "Mistral Small 4",
          context_length: 256000,
        },
      ],
    },
    category: "cn_official",
    icon: "mistral",
    suggestedDefaults: {
      model: { default: "mistral-large-4", provider: "mistral" },
    },
  },
  {
    name: "Cloudflare AI Gateway",
    websiteUrl: "https://developers.cloudflare.com/ai-gateway/",
    apiKeyUrl: "https://dash.cloudflare.com/profile/api-tokens",
    settingsConfig: {
      // Hermes 没有内置的 Cloudflare provider，名字不冲突
      name: "cloudflare",
      // REST 统一 API 的 OpenAI Chat 端点（developers.cloudflare.com/ai-gateway/
      // usage/rest-api，2026-10-14 核对），标准 Bearer 鉴权，token 须带 Workers
      // AI Read；账户 ID 用字面占位符，忘了改会 401。模型与窗口同 OpenClaw 预设
      //（developers.cloudflare.com/ai/models 同日），Claude 只有 Messages 格式不放
      base_url:
        "https://api.cloudflare.com/client/v4/accounts/YOUR_ACCOUNT_ID/ai/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        {
          id: "openai/gpt-6.2-sol",
          name: "GPT-6.2 Sol",
          context_length: 1050000,
        },
        {
          // 2026-12-11。API 窗口 1,050,000，与 Sol / Luna 相同。
          id: "openai/gpt-6.3-astra",
          name: "GPT-6.3 Astra",
          context_length: 1050000,
        },
        {
          id: "openai/gpt-6-luna",
          name: "GPT-6 Luna",
          context_length: 1050000,
        },
        {
          id: "moonshotai/kimi-k3",
          name: "Kimi K3",
          context_length: 1048576,
        },
      ],
    },
    category: "cloud_provider",
    icon: "cloudflare",
    suggestedDefaults: {
      model: { default: "openai/gpt-6.2-sol", provider: "cloudflare" },
    },
  },
  {
    name: "Xiaomi MiMo",
    family: "xiaomi-mimo",
    planKey: "payg",
    websiteUrl: "https://platform.xiaomimimo.com",
    apiKeyUrl: "https://platform.xiaomimimo.com/#/console/api-keys",
    settingsConfig: {
      name: "xiaomi_mimo",
      base_url: "https://api.xiaomimimo.com/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "mimo-v2.6-pro", name: "MiMo V2.6 Pro", context_length: 1048576 },
        {
          id: "mimo-v2.6-flash",
          name: "MiMo V2.6 Flash",
          context_length: 1048576,
        },
        {
          id: "mimo-v2.6-pro-ultraspeed",
          name: "MiMo V2.6 Pro UltraSpeed",
          context_length: 1048576,
        },
      ],
    },
    category: "cn_official",
    icon: "xiaomimimo",
    iconColor: "#000000",
    suggestedDefaults: {
      model: { default: "mimo-v2.6-pro", provider: "xiaomi_mimo" },
    },
  },
  {
    name: "Xiaomi MiMo Token Plan (China)",
    family: "xiaomi-mimo",
    planKey: "tokenPlan",
    websiteUrl: "https://platform.xiaomimimo.com/#/token-plan",
    apiKeyUrl: "https://platform.xiaomimimo.com/#/console/plan-manage",
    settingsConfig: {
      name: "xiaomi_mimo_token_plan",
      base_url: "https://token-plan-cn.xiaomimimo.com/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [
        { id: "mimo-v2.6-pro", name: "MiMo V2.6 Pro", context_length: 1048576 },
        {
          id: "mimo-v2.6-flash",
          name: "MiMo V2.6 Flash",
          context_length: 1048576,
        },
      ],
    },
    category: "cn_official",
    icon: "xiaomimimo",
    iconColor: "#000000",
    suggestedDefaults: {
      model: { default: "mimo-v2.6-pro", provider: "xiaomi_mimo_token_plan" },
    },
  },
  {
    name: "MomoAI",
    websiteUrl: "https://momoai.asia/",
    apiKeyUrl: "https://momoai.asia/",
    settingsConfig: {
      name: "momoai",
      base_url: "https://momoai.asia/v1",
      api_key: "",
      api_mode: "chat_completions",
      models: [{ id: "gpt-5.5", name: "GPT-5.5" }],
    },
    category: "third_party",
    icon: "generic",
    suggestedDefaults: {
      model: { default: "gpt-5.5", provider: "momoai" },
    },
  },
];
