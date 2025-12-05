from typing import Dict, List, Any, Callable
from dataclasses import dataclass
from ai.embeddings import generate_worker_embedding, generate_job_embedding
from utils.similarity import find_top_matches, calculate_skill_match

@dataclass
class GraphNode:
    """Represents a node in the processing graph."""
    name: str
    process: Callable
    
@dataclass
class GraphState:
    """State that flows through the graph."""
    input_item: Dict[str, Any]
    input_type: str  # 'worker' or 'job'
    embedding: List[float] = None
    candidates: List[Dict] = None
    matches: List[Dict] = None
    error: str = None

class MatchingGraph:
    """
    LangGraph-style pipeline for worker-job matching.
    
    Flow:
    1. Input (Worker or Job) → Generate Embedding
    2. Embedding → Compare with all candidates
    3. Comparisons → Rank by similarity
    4. Top matches → Enrich with additional info
    5. Output ranked matches
    """
    
    def __init__(self):
        self.nodes = []
        self._build_graph()
    
    def _build_graph(self):
        """Build the processing graph."""
        self.nodes = [
            GraphNode("embedding", self._generate_embedding),
            GraphNode("compare", self._compare_with_candidates),
            GraphNode("rank", self._rank_matches),
            GraphNode("enrich", self._enrich_results),
        ]
    
    def _generate_embedding(self, state: GraphState) -> GraphState:
        """Step 1: Generate embedding for input item."""
        try:
            if state.input_type == "worker":
                state.embedding = generate_worker_embedding(state.input_item)
            else:  # job
                state.embedding = generate_job_embedding(state.input_item)
        except Exception as e:
            state.error = f"Embedding generation failed: {str(e)}"
        
        return state
    
    def _compare_with_candidates(self, state: GraphState) -> GraphState:
        """Step 2: Compare input embedding with all candidates."""
        if state.error or not state.embedding:
            return state
        
        try:
            # Generate embeddings for all candidates
            candidates_with_embeddings = []
            
            for candidate in state.candidates:
                if state.input_type == "worker":
                    # We're finding jobs for a worker
                    embedding = generate_job_embedding(candidate)
                else:
                    # We're finding workers for a job
                    embedding = generate_worker_embedding(candidate)
                
                candidates_with_embeddings.append((candidate, embedding))
            
            # Find top matches using cosine similarity
            state.matches = find_top_matches(
                state.embedding, 
                candidates_with_embeddings,
                k=min(10, len(candidates_with_embeddings))
            )
        except Exception as e:
            state.error = f"Comparison failed: {str(e)}"
        
        return state
    
    def _rank_matches(self, state: GraphState) -> GraphState:
        """Step 3: Rank matches (already sorted by similarity)."""
        # Matches are already ranked by cosine similarity
        # This step could add additional ranking logic if needed
        return state
    
    def _enrich_results(self, state: GraphState) -> GraphState:
        """Step 4: Enrich results with skill gap analysis."""
        if state.error or not state.matches:
            return state
        
        try:
            enriched_matches = []
            
            for item, score in state.matches:
                result = {
                    "item": item,
                    "score": score,
                }
                
                # Calculate skill match and missing skills
                if state.input_type == "worker":
                    # Matching worker to jobs
                    worker_skills = state.input_item.get("skills", [])
                    job_skills = item.get("required_skills", [])
                    skill_score, missing = calculate_skill_match(worker_skills, job_skills)
                    result["missing_skills"] = missing
                    
                    if missing:
                        result["explanation"] = f"You have {len(worker_skills)} skills. This job requires {len(missing)} additional skills."
                    else:
                        result["explanation"] = "You meet all the required skills for this position!"
                else:
                    # Matching job to workers
                    job_skills = state.input_item.get("required_skills", [])
                    worker_skills = item.get("skills", [])
                    skill_score, missing = calculate_skill_match(worker_skills, job_skills)
                    result["missing_skills"] = missing
                    
                    if missing:
                        result["explanation"] = f"This candidate has {len(worker_skills)} skills but needs {len(missing)} more."
                    else:
                        result["explanation"] = "This candidate meets all required skills!"
                
                enriched_matches.append(result)
            
            state.matches = enriched_matches
        except Exception as e:
            state.error = f"Enrichment failed: {str(e)}"
        
        return state
    
    def run(self, input_item: Dict[str, Any], input_type: str, 
            candidates: List[Dict], top_k: int = 5) -> List[Dict]:
        """
        Run the matching pipeline.
        
        Args:
            input_item: Worker or Job to match
            input_type: 'worker' or 'job'
            candidates: List of items to match against
            top_k: Number of top matches to return
        
        Returns:
            List of match results with scores
        """
        # Initialize state
        state = GraphState(
            input_item=input_item,
            input_type=input_type,
            candidates=candidates
        )
        
        # Execute graph nodes in sequence
        for node in self.nodes:
            state = node.process(state)
            
            # Stop if there's an error
            if state.error:
                print(f"Error in node {node.name}: {state.error}")
                return []
        
        # Return top k matches
        return state.matches[:top_k] if state.matches else []

# Global instance
matching_graph = MatchingGraph()

def find_matches(input_item: Dict, input_type: str, 
                candidates: List[Dict], top_k: int = 5) -> List[Dict]:
    """
    Convenience function to run the matching graph.
    """
    return matching_graph.run(input_item, input_type, candidates, top_k)
