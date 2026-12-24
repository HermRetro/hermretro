"""Compare benchmark receipts with the configured fallback destinations."""

# Provider spellings accepted by Hermes (hermes_cli/providers.py). The picker
# also has display aliases which do not denote equivalent fallback routes.
_GROUPS = (
    "openrouter openai",
    "zai glm z-ai z.ai zhipu",
    "xai x-ai x.ai grok",
    "xai-oauth grok-oauth x-ai-oauth xai-grok-oauth",
    "nvidia nim nvidia-nim build-nvidia nemotron",
    "kimi-for-coding kimi kimi-coding kimi-coding-cn moonshot",
    "stepfun step stepfun-coding-plan",
    "minimax-cn minimax-china minimax_cn",
    "anthropic claude claude-code",
    "openai-codex chatgpt chatgpt-codex",
    "vercel ai-gateway aigateway vercel-ai-gateway",
    "opencode opencode-zen zen",
    "opencode-go go opencode-go-sub",
    "kilo kilocode kilo-code kilo-gateway",
    "deepseek deep-seek",
    "alibaba dashscope aliyun qwen alibaba-cloud",
    "alibaba-coding-plan alibaba_coding alibaba-coding alibaba_coding_plan",
    "huggingface hf hugging-face huggingface-hub",
    "novita novita-ai novitaai",
    "xiaomi mimo xiaomi-mimo",
    "tencent-tokenhub tencent tokenhub tencent-cloud tencentmaas",
    "tencent-tokenplan tokenplan tencent-lkeap",
    "bedrock aws aws-bedrock amazon-bedrock amazon",
    "arcee arcee-ai arceeai",
    "gmi gmi-cloud gmicloud",
    "fireworks fireworks-ai fw",
    "upstage solar",
    "actual actual-computer actualcomputer aci",
    "nebius-token-factory nebius nebius-tokenfactory nebius-tf token-factory tokenfactory",
    "lmstudio lm-studio lm_studio",
    "custom ollama local vllm llamacpp llama.cpp llama-cpp",
)
_PROVIDERS = {name: group.split()[0] for group in _GROUPS for name in group.split()}


def identity(route):
    provider = route["provider"].strip().lower()
    return _PROVIDERS.get(provider, provider), route["model"].strip().lower()


def destinations(*settings):
    result = []
    seen = set()
    for setting in settings:
        for item in setting if isinstance(setting, list) else [setting]:
            if not isinstance(item, dict):
                continue
            route = {key: str(item.get(key) or "").strip() for key in ("provider", "model")}
            address = item.get("base_url")
            endpoint = address.strip().rstrip("/").lower() if isinstance(address, str) else ""
            key = (*identity(route), endpoint)
            if all(route.values()) and key not in seen:
                result.append(route)
                seen.add(key)
    return result
