#!/bin/sh
# Pull AI models for Ollama
ollama serve &

sleep 5

echo "Pulling Qwen 2.5 (7B) - Main chat model..."
ollama pull qwen2.5:7b-instruct

echo "Pulling Nomic Embed Text - For RAG embeddings..."
ollama pull nomic-embed-text

echo "Pulling DeepSeek R1 (1.5B) - Lightweight alternative..."
ollama pull deepseek-r1:1.5b

echo "All models pulled successfully!"
wait
