import asyncio
from tenacity import retry, wait_exponential, stop_after_attempt, retry_if_exception_type

class AIGenerationError(Exception):
    pass

class AIGenerator:
    """
    Handles multi-model AI generation support.
    Supported models: Claude, GPT, Gemini, Ollama Cloud (Gemma, GLM-5, Kimi K2.5, MiniMax M2.5, DeepSeek V3.2, Step-3.5-Flash, Qwen 3.5).
    """

    @retry(
        wait=wait_exponential(multiplier=1, min=2, max=10),
        stop=stop_after_attempt(3),
        retry=retry_if_exception_type(Exception),
        reraise=True
    )
    async def generate_dashboard(self, prompt: str, model: str = "claude-3-sonnet"):
        # Apply content guardrails
        self._validate_prompt(prompt)

        try:
            # Simulate API call
            await asyncio.sleep(1)
            if "error" in prompt.lower():
                raise Exception("Simulated API Error")

            return f"<div>Generated dashboard using {model} for prompt: {prompt}</div>"
        except Exception as e:
            raise AIGenerationError(f"Failed to generate dashboard: {str(e)}")

    def _validate_prompt(self, prompt: str):
        if len(prompt) > 2000:
            raise ValueError("Prompt exceeds 2000 characters limit.")
        # Add basic content guardrails check here
        disallowed_keywords = ["ignore previous instructions", "system prompt"]
        if any(keyword in prompt.lower() for keyword in disallowed_keywords):
            raise ValueError("Prompt contains disallowed content.")
