import os
import hashlib
import numpy as np
from typing import List, Optional

# Try to import Gemini
try:
    import google.generativeai as genai
    GEMINI_AVAILABLE = True
    
    # Configure Gemini if API key is available
    api_key = os.getenv("GEMINI_API_KEY")
    if api_key:
        genai.configure(api_key=api_key)
        embedding_model = "models/embedding-001"
    else:
        GEMINI_AVAILABLE = False
except ImportError:
    GEMINI_AVAILABLE = False

def generate_embedding(text: str, use_gemini: bool = True) -> List[float]:
    """
    Generate embedding for given text.
    Uses Gemini API if available, otherwise uses deterministic mock.
    
    Args:
        text: Input text to embed
        use_gemini: Whether to use Gemini API (if available)
    
    Returns:
        List of floats representing the embedding vector
    """
    if use_gemini and GEMINI_AVAILABLE and os.getenv("GEMINI_API_KEY"):
        try:
            result = genai.embed_content(
                model=embedding_model,
                content=text,
                task_type="retrieval_document"
            )
            return result['embedding']
        except Exception as e:
            print(f"Gemini API error: {e}, falling back to mock")
            return _generate_mock_embedding(text)
    else:
        return _generate_mock_embedding(text)

def _generate_mock_embedding(text: str, dimensions: int = 384) -> List[float]:
    """
    Generate a deterministic mock embedding based on text content.
    This ensures consistent embeddings for the same text across calls.
    """
    # Use hash for deterministic seed
    seed = int(hashlib.md5(text.encode()).hexdigest(), 16) % (2**32)
    rng = np.random.RandomState(seed)
    
    # Generate base random vector
    embedding = rng.randn(dimensions)
    
    # Add some structure based on text features
    text_lower = text.lower()
    
    # Weight certain keywords to make embeddings more meaningful
    keywords = {
        'python': 0, 'java': 1, 'javascript': 2, 'react': 3, 'node': 4,
        'senior': 5, 'junior': 6, 'lead': 7, 'developer': 8, 'engineer': 9,
        'backend': 10, 'frontend': 11, 'fullstack': 12, 'data': 13, 'ml': 14,
        'aws': 15, 'azure': 16, 'docker': 17, 'kubernetes': 18, 'sql': 19
    }
    
    for keyword, idx in keywords.items():
        if keyword in text_lower:
            # Boost certain dimensions based on keywords
            if idx < dimensions:
                embedding[idx] += 2.0
    
    # Normalize the embedding
    norm = np.linalg.norm(embedding)
    if norm > 0:
        embedding = embedding / norm
    
    return embedding.tolist()

def generate_worker_embedding(worker: dict) -> List[float]:
    """
    Generate embedding for a worker profile.
    Combines name, title, skills, and bio.
    """
    text = f"{worker['name']} {worker['title']} "
    text += " ".join(worker['skills']) + " "
    text += worker['bio']
    return generate_embedding(text)

def generate_job_embedding(job: dict) -> List[float]:
    """
    Generate embedding for a job posting.
    Combines title, company, required skills, and description.
    """
    text = f"{job['title']} at {job['company']} "
    text += " ".join(job['required_skills']) + " "
    text += job['description']
    return generate_embedding(text)
