import anthropic from 'smart-models/adapters/chat-completion/anthropic.js';
import azure from 'smart-models/adapters/chat-completion/azure.js';
import cohere from 'smart-models/adapters/chat-completion/cohere.js';
import deepseek from 'smart-models/adapters/chat-completion/deepseek.js';
import google from 'smart-models/adapters/chat-completion/google.js';
import groq from 'smart-models/adapters/chat-completion/groq.js';
import litellm from 'smart-models/adapters/chat-completion/litellm.js';
import lm_studio from 'smart-models/adapters/chat-completion/lm_studio.js';
import ollama from 'smart-models/adapters/chat-completion/ollama.js';
import open_router from 'smart-models/adapters/chat-completion/open_router.js';
import openai from 'smart-models/adapters/chat-completion/openai.js';
import xai from 'smart-models/adapters/chat-completion/xai.js';
import base from 'smart-models/collections/chat_completion_models.js';

base.providers = {
  open_router,
  ollama,
  openai,
  anthropic,
  google,
  lm_studio,
  cohere,
  xai,
  deepseek,
  azure,
  litellm,
  groq
};

export default base;
