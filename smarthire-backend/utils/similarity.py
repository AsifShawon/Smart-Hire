import numpy as np
from typing import List, Tuple

def cosine_similarity(vec1: List[float], vec2: List[float]) -> float:
    """
    Calculate cosine similarity between two vectors.
    Returns a value between 0 and 1.
    """
    v1 = np.array(vec1)
    v2 = np.array(vec2)
    
    dot_product = np.dot(v1, v2)
    norm_v1 = np.linalg.norm(v1)
    norm_v2 = np.linalg.norm(v2)
    
    if norm_v1 == 0 or norm_v2 == 0:
        return 0.0
    
    similarity = dot_product / (norm_v1 * norm_v2)
    # Ensure result is between 0 and 1
    return max(0.0, min(1.0, float(similarity)))

def jaccard_similarity(set1: set, set2: set) -> float:
    """
    Calculate Jaccard similarity between two sets.
    Returns a value between 0 and 1.
    """
    if not set1 and not set2:
        return 1.0
    if not set1 or not set2:
        return 0.0
    
    intersection = len(set1.intersection(set2))
    union = len(set1.union(set2))
    
    return intersection / union if union > 0 else 0.0

def find_top_matches(query_embedding: List[float], 
                     items_with_embeddings: List[Tuple[dict, List[float]]], 
                     k: int = 5) -> List[Tuple[dict, float]]:
    """
    Find top k matches based on cosine similarity.
    
    Args:
        query_embedding: Embedding vector of the query item
        items_with_embeddings: List of (item_dict, embedding) tuples
        k: Number of top matches to return
    
    Returns:
        List of (item_dict, similarity_score) tuples sorted by score
    """
    similarities = []
    
    for item, embedding in items_with_embeddings:
        score = cosine_similarity(query_embedding, embedding)
        similarities.append((item, score))
    
    # Sort by similarity score in descending order
    similarities.sort(key=lambda x: x[1], reverse=True)
    
    # Return top k matches
    return similarities[:k]

def calculate_skill_match(worker_skills: List[str], 
                         required_skills: List[str]) -> Tuple[float, List[str]]:
    """
    Calculate skill match percentage and identify missing skills.
    
    Returns:
        Tuple of (match_score, missing_skills)
    """
    worker_set = set(skill.lower() for skill in worker_skills)
    required_set = set(skill.lower() for skill in required_skills)
    
    # Calculate Jaccard similarity
    score = jaccard_similarity(worker_set, required_set)
    
    # Find missing skills
    missing = list(required_set - worker_set)
    
    return score, missing
