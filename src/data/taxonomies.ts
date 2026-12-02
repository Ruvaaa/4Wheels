
import { useCallback, useEffect, useReducer } from "react";
import type { TaxonomyNode, TopicSelection } from "../types";
export type { TaxonomyNode };

// ============================================================
// FOUR WHEELS — COMPLETE EXPLORATION ENGINE
// ============================================================

export type WheelSelection = TopicSelection;

const node = (
  category: string,
  subtopics: string[]
): TaxonomyNode => ({ category, subtopics });

// ============================================================
// 1. TECHNICAL TAXONOMY
// ============================================================

export const technicalTaxonomy: TaxonomyNode[] = [

  node("MACHINE LEARNING", [
    "Supervised Learning", "Unsupervised Learning",
    "Semi-Supervised Learning", "Self-Supervised Learning",
    "Reinforcement Learning", "Deep Reinforcement Learning",
    "Bayesian Machine Learning", "Ensemble Learning",
    "Active Learning", "Online Learning", "Anomaly Detection",
    "Clustering", "Regression", "Classification",
    "Dimensionality Reduction", "Feature Engineering",
    "Hyperparameter Optimisation", "Decision Trees",
    "Random Forests", "Gradient Boosting",
    "XGBoost", "LightGBM", "CatBoost",
    "Support Vector Machines", "Naive Bayes",
    "K-Nearest Neighbours", "Gaussian Processes",
    "Gaussian Mixture Models", "Hidden Markov Models",
    "Association Rule Learning", "Recommendation Algorithms",
    "Cost-Sensitive Learning", "Imbalanced Learning",
    "Multi-Label Classification", "Multi-Task Learning",
    "Transfer Learning", "Concept Drift Detection",
    "Weak Supervision", "Automated Machine Learning",
    "Model Selection", "Ensemble Stacking",
    "Ensemble Bagging", "Ensemble Boosting"
  ]),

  node("DEEP LEARNING", [
    "Artificial Neural Networks", "CNNs", "RNNs", "LSTMs",
    "GRUs", "Transformers", "Vision Transformers",
    "Graph Neural Networks", "GANs", "VAEs",
    "Diffusion Models", "Autoencoders", "Attention Mechanisms",
    "Self-Attention", "Residual Networks", "Neural Architecture Search",
    "Multimodal Neural Networks", "U-Net",
    "ResNet", "DenseNet", "EfficientNet", "MobileNet",
    "Inception Networks", "AlexNet", "VGG Networks",
    "Siamese Networks", "Capsule Networks",
    "Spiking Neural Networks", "Convolutional Autoencoders",
    "Variational Autoencoders", "Denoising Autoencoders",
    "Deep Belief Networks", "Neural Ordinary Differential Equations",
    "Temporal Convolutional Networks", "Deep Metric Learning",
    "Contrastive Learning", "Self-Distillation",
    "Knowledge Distillation", "Neural Network Pruning",
    "Neural Network Quantisation", "Neural Network Compression"
  ]),

  node("LLMS AND GENERATIVE AI", [
    "LLM Architectures", "Tokenisation", "Embeddings",
    "Prompt Engineering", "Supervised Fine-Tuning",
    "LoRA", "QLoRA", "Parameter-Efficient Fine-Tuning",
    "RAG", "Advanced RAG", "Graph RAG", "Vector Databases",
    "Semantic Search", "LLM Evaluation", "Hallucination Detection",
    "Quantisation", "Knowledge Distillation", "Small Language Models",
    "Local LLMs", "Synthetic Data Generation",
    "Multimodal LLMs", "AI Guardrails", "Instruction Tuning",
    "Preference Optimisation", "RLHF", "DPO",
    "Mixture of Experts", "Context Window Optimisation",
    "LLM Inference Optimisation", "Speculative Decoding",
    "LLM Benchmarking", "LLM Safety Evaluation",
    "Retrieval Evaluation", "Prompt Injection Research",
    "LLM Memory", "LLM Tool Use", "Function Calling",
    "Open-Source Language Models", "Model Merging",
    "LLM Quantisation Methods", "LLM Deployment"
  ]),

  node("AGENTIC AI", [
    "Autonomous AI Agents", "Multi-Agent Systems",
    "Agent Planning", "Agent Memory", "Tool Calling",
    "Agent Orchestration", "Agent Evaluation",
    "Agentic Workflows", "Model Context Protocol",
    "Reasoning Agents", "Human-in-the-Loop Agents",
    "Multi-Agent Collaboration", "Agent Communication",
    "Agent Reflection", "Agent Self-Correction",
    "Agent Task Decomposition", "Agent Scheduling",
    "Agent Simulation", "Agent Benchmarking",
    "Agent Safety", "Agent Observability",
    "Computer-Using Agents", "Browser Agents",
    "Coding Agents", "Research Agents",
    "Embodied Agents", "Agent Memory Architectures"
  ]),

  node("NATURAL LANGUAGE PROCESSING", [
    "Text Classification", "Named Entity Recognition",
    "Sentiment Analysis", "Machine Translation",
    "Text Summarisation", "Question Answering",
    "Information Extraction", "Speech Recognition",
    "Text-to-Speech", "Dialogue Systems",
    "Low-Resource NLP", "Multilingual NLP",
    "African Language NLP", "Computational Linguistics",
    "Part-of-Speech Tagging", "Dependency Parsing",
    "Semantic Role Labelling", "Coreference Resolution",
    "Text Similarity", "Textual Entailment",
    "Language Modelling", "Word Embeddings",
    "Sentence Embeddings", "Document Classification",
    "Topic Modelling", "Text Generation",
    "Spell Checking", "Grammar Correction",
    "Discourse Analysis", "Question Generation",
    "Information Retrieval", "Conversational AI",
    "Language Identification", "Code-Switching Analysis",
    "Morphological Analysis", "Low-Resource Translation",
    "Speech Translation", "Text Normalisation"
  ]),

  node("COMPUTER VISION", [
    "Image Classification", "Object Detection",
    "Semantic Segmentation", "Instance Segmentation",
    "Object Tracking", "Pose Estimation", "OCR",
    "Image Registration", "Medical Image Analysis",
    "3D Computer Vision", "Depth Estimation",
    "Video Understanding", "Visual Question Answering",
    "Remote Sensing", "Face Detection",
    "Facial Recognition Research", "Facial Landmark Detection",
    "Human Activity Recognition", "Gesture Recognition",
    "Scene Understanding", "Visual SLAM",
    "Image Retrieval", "Visual Grounding",
    "Optical Flow", "Stereo Vision",
    "Image Captioning", "Visual Anomaly Detection",
    "Few-Shot Object Detection", "Open-Vocabulary Detection",
    "Zero-Shot Image Classification", "Video Object Detection",
    "Visual Tracking", "3D Reconstruction",
    "Point Cloud Processing", "Neural Radiance Fields",
    "Gaussian Splatting", "Vision-Language Models"
  ]),

  node("IMAGE PROCESSING", [
    "Image Filtering", "Edge Detection", "Image Enhancement",
    "Image Restoration", "Image Denoising", "Image Interpolation",
    "Super-Resolution", "Image Compression",
    "Morphological Operations", "Feature Extraction",
    "Image Segmentation", "Image Fusion",
    "Histogram Equalisation", "Image Thresholding",
    "Image Transformation", "Frequency Domain Processing",
    "Fourier Transform", "Wavelet Transform",
    "Image Registration", "Image Inpainting",
    "Image Deblurring", "Image Deconvolution",
    "Colour Space Analysis", "Image Sharpening",
    "Image Resizing", "Image Quality Assessment",
    "Image Forensics", "Image Reconstruction",
    "Medical Image Enhancement", "Texture Analysis",
    "Image Interpolation Algorithms", "Perceptual Image Quality",
    "Traditional vs AI Image Enhancement"
  ]),

  node("ROBOTICS", [
    "Robot Perception", "SLAM", "Robot Localisation",
    "Path Planning", "Motion Planning", "Obstacle Avoidance",
    "Autonomous Navigation", "Sensor Fusion", "Robotic Control",
    "Forward Kinematics", "Inverse Kinematics",
    "Human-Robot Interaction", "Robot Simulation",
    "ROS and ROS 2", "Swarm Robotics", "Embedded AI",
    "Edge AI", "Robot Manipulation", "Robot Vision",
    "Mobile Robotics", "Industrial Robotics",
    "Robot Mapping", "Visual Servoing",
    "Robot Learning", "Autonomous Drones",
    "Robotic Grasping", "Robot Calibration",
    "Robot Trajectory Optimisation", "Legged Robotics",
    "Humanoid Robotics", "Reinforcement Learning for Robotics",
    "Robot Operating Systems", "Multi-Robot Coordination"
  ]),

  node("TRANSFER LEARNING", [
    "Feature Extraction", "Model Fine-Tuning",
    "Domain Adaptation", "Few-Shot Learning",
    "Zero-Shot Learning", "Cross-Domain Transfer",
    "Foundation Models", "Domain Generalisation",
    "Multi-Source Domain Adaptation",
    "Unsupervised Domain Adaptation",
    "Task Transfer", "Knowledge Transfer",
    "Parameter Transfer", "Transfer Learning Evaluation",
    "Negative Transfer", "Continual Transfer Learning"
  ]),

  node("ADVANCED AI", [
    "Explainable AI", "Interpretable Machine Learning",
    "Uncertainty Quantification", "Causal AI",
    "Federated Learning", "Privacy-Preserving AI",
    "Continual Learning", "Meta-Learning",
    "Neuro-Symbolic AI", "Adversarial Machine Learning",
    "Evolutionary Computation", "Neuromorphic Computing",
    "Quantum Machine Learning", "AI Alignment",
    "Self-Supervised Representation Learning",
    "Causal Discovery", "Counterfactual Learning",
    "Probabilistic Programming", "Symbolic AI",
    "Evolutionary Algorithms", "Swarm Intelligence",
    "Fuzzy Logic", "Hybrid Intelligent Systems",
    "Artificial Life", "Computational Intelligence",
    "Multi-Objective Optimisation", "Neural-Symbolic Reasoning",
    "Robust Machine Learning", "Safe AI"
  ]),

  node("AI ENGINEERING", [
    "MLOps", "LLMOps", "Model Deployment",
    "Model Serving", "Distributed Training", "GPU Computing",
    "Model Optimisation", "Model Compression",
    "Data Pipelines", "Experiment Tracking",
    "Model Monitoring", "On-Device Inference",
    "AI Benchmarking", "Model Versioning",
    "Feature Stores", "Model Registries",
    "Inference Optimisation", "Batch Inference",
    "Real-Time Inference", "AI System Testing",
    "Model Drift Monitoring", "AI Infrastructure",
    "Containerised ML", "CI/CD for Machine Learning",
    "Model Interpretability Tooling", "AI Observability",
    "Model Governance", "Data Validation",
    "Model Rollback", "Scalable AI Applications"
  ]),

  node("DATA SCIENCE", [
    "Exploratory Data Analysis", "Data Mining",
    "Statistical Learning", "Time-Series Analysis",
    "Spatial Data Analysis", "Data Visualisation",
    "Data Engineering", "Numerical Optimisation",
    "Scientific Computing", "Data Cleaning",
    "Data Transformation", "Feature Selection",
    "Statistical Modelling", "Predictive Analytics",
    "Prescriptive Analytics", "Causal Inference",
    "Experimental Design", "Data Sampling",
    "Missing Data Analysis", "Outlier Detection",
    "Data Quality Assessment", "Data Storytelling",
    "Data Warehousing", "Big Data Analytics",
    "Streaming Data", "Data Integration"
  ]),

  node("GENERATIVE MODELLING", [
    "Generative Modelling Fundamentals", "Autoregressive Models",
    "PixelCNN", "PixelRNN", "Energy-Based Models",
    "Boltzmann Machines", "Restricted Boltzmann Machines",
    "Flow-Based Generative Models", "Normalising Flows",
    "Diffusion Probabilistic Models", "Latent Variable Models",
    "Conditional Generation", "Controllable Image Generation",
    "Inpainting Models", "Outpainting Models",
    "Image-to-Image Translation", "Text-to-Image Models",
    "Text-to-Video Models", "Image-to-Video Models",
    "3D Generative Models", "Procedural Content Generation",
    "Generative Model Evaluation", "Generative Model Inversion",
    "Latent Space Exploration", "Generative Model Interpolation",
    "Perceptual Similarity Metrics", "Generative Model Hallucination",
    "Generative Model Robustness"
  ]),

  node("RECOMMENDER SYSTEMS", [
    "Recommendation System Fundamentals",
    "Collaborative Filtering", "User-Based Collaborative Filtering",
    "Item-Based Collaborative Filtering", "Matrix Factorisation",
    "Alternating Least Squares", "Content-Based Recommendation",
    "Hybrid Recommendation Systems",
    "Knowledge-Based Recommendation",
    "Context-Aware Recommendation",
    "Session-Based Recommendation",
    "Sequential Recommendation", "Graph-Based Recommendation",
    "Neural Recommendation Models", "Deep Learning for Recommendation",
    "Ranking Models", "Learning to Rank", "Pairwise Ranking",
    "Listwise Ranking", "Recommendation Diversity",
    "Recommendation Explainability", "Cold-Start Problems",
    "Recommendation Fairness", "Multi-Stakeholder Recommendation",
    "Real-Time Recommendation", "Conversational Recommendation",
    "Recommendation Evaluation"
  ]),

  node("GRAPH MACHINE LEARNING", [
    "Graph Theory for Machine Learning", "Graph Representation Learning",
    "Graph Embeddings", "Node Classification", "Link Prediction",
    "Graph Classification", "Community Detection", "Graph Clustering",
    "Knowledge Graph Completion", "Knowledge Graph Reasoning",
    "Heterogeneous Graph Learning", "Temporal Graph Learning",
    "Dynamic Graph Neural Networks", "Graph Transformers",
    "Graph Attention", "Graph Pooling", "Graph Sampling",
    "Graph Contrastive Learning", "Geometric Deep Learning",
    "Hypergraph Neural Networks", "Molecular Graph Learning",
    "Social Network Analysis", "Graph Anomaly Detection",
    "Graph Explainability", "Graph Generation"
  ]),

  node("TIME-SERIES AND SEQUENTIAL MODELLING", [
    "Time-Series Fundamentals", "Time-Series Classification",
    "Time-Series Forecasting", "Multivariate Time-Series",
    "Univariate Time-Series", "Sequence Modelling",
    "Temporal Convolutional Networks", "Time-Series Transformers",
    "Temporal Fusion Transformers", "Seasonality Detection",
    "Trend Detection", "Change Point Detection",
    "Time-Series Anomaly Detection", "Probabilistic Forecasting",
    "Multistep Forecasting", "State Space Models",
    "Kalman Filters", "Hidden Markov Models",
    "Dynamic Time Warping", "Time-Series Imputation",
    "Temporal Representation Learning", "Event Sequence Prediction",
    "Streaming Data Modelling", "Time-Series Model Evaluation"
  ]),

  node("AUDIO AND SPEECH AI", [
    "Audio Signal Processing", "Digital Audio Fundamentals",
    "Audio Classification", "Sound Event Detection",
    "Environmental Sound Recognition", "Speech Emotion Recognition",
    "Speech Enhancement", "Speech Separation", "Source Separation",
    "Speaker Identification", "Speaker Verification",
    "Speaker Diarisation", "Automatic Speech Recognition",
    "End-to-End Speech Recognition", "Speech Synthesis",
    "Audio Captioning", "Music Information Retrieval",
    "Music Classification", "Music Genre Recognition",
    "Audio Embeddings", "Audio Transformers",
    "Audio Language Models", "Audio Question Answering",
    "Acoustic Scene Classification", "Audio Anomaly Detection",
    "Real-Time Speech Processing"
  ]),

  node("REINFORCEMENT LEARNING AND DECISION SYSTEMS", [
    "Markov Decision Processes",
    "Partially Observable Markov Decision Processes",
    "Value Iteration", "Policy Iteration", "Dynamic Programming",
    "Monte Carlo Methods", "Temporal Difference Learning",
    "Q-Learning", "Deep Q-Networks", "Double DQN",
    "Dueling DQN", "Policy Gradient Methods",
    "REINFORCE Algorithm", "Actor-Critic Methods",
    "Advantage Actor-Critic", "Proximal Policy Optimisation",
    "Trust Region Policy Optimisation", "Soft Actor-Critic",
    "Deep Deterministic Policy Gradient",
    "Exploration and Exploitation", "Reward Engineering",
    "Reward Modelling", "Hierarchical Reinforcement Learning",
    "Offline Reinforcement Learning", "Safe Reinforcement Learning",
    "Model-Based Reinforcement Learning",
    "Model-Free Reinforcement Learning",
    "Multi-Agent Decision Making", "Reinforcement Learning Evaluation"
  ]),

  node("MATHEMATICAL FOUNDATIONS OF AI", [
    "Linear Algebra for AI", "Matrix Decomposition",
    "Singular Value Decomposition", "Eigenvalues and Eigenvectors",
    "Tensor Algebra", "Calculus for Machine Learning",
    "Multivariable Calculus", "Partial Derivatives",
    "Chain Rule and Backpropagation", "Differential Equations",
    "Probability Theory", "Conditional Probability",
    "Bayes' Theorem", "Probability Distributions",
    "Statistical Inference", "Hypothesis Testing",
    "Information Theory", "Entropy", "Cross-Entropy",
    "Kullback-Leibler Divergence", "Mutual Information",
    "Optimisation Theory", "Convex Optimisation",
    "Constrained Optimisation", "Lagrange Multipliers",
    "Numerical Linear Algebra", "Stochastic Processes",
    "Graph Theory", "Combinatorial Optimisation",
    "Information Geometry", "Measure-Theoretic Probability"
  ]),

  node("MODEL INTERPRETABILITY AND VISUALISATION", [
    "Neural Network Visualisation", "Feature Map Visualisation",
    "Activation Maximisation", "Neuron Activation Analysis",
    "Class Activation Mapping", "Grad-CAM Variants",
    "Integrated Gradients", "Occlusion Sensitivity",
    "SHAP Explanations", "LIME Explanations",
    "Counterfactual Explanations", "Concept Activation Vectors",
    "Network Dissection", "Representation Probing",
    "Embedding Space Visualisation", "Latent Space Visualisation",
    "Attention Map Analysis", "Transformer Mechanistic Interpretability",
    "Circuit Analysis in Neural Networks", "Feature Attribution",
    "Global Model Explanations", "Local Model Explanations",
    "Example-Based Explanations", "Concept-Based Explanations",
    "Interpretability Evaluation"
  ]),

  node("MULTIMODAL AI", [
    "Multimodal Learning Fundamentals", "Vision-Language Models",
    "Audio-Visual Learning", "Text-Image Alignment",
    "Image-Text Retrieval", "Video-Language Models",
    "Multimodal Embeddings", "Cross-Modal Retrieval",
    "Cross-Modal Attention", "Multimodal Fusion",
    "Early Fusion", "Late Fusion", "Hybrid Fusion",
    "Multimodal Representation Learning",
    "Multimodal Contrastive Learning", "Visual Grounding",
    "Multimodal Question Answering", "Document Intelligence",
    "Multimodal Sentiment Analysis", "Sensor Fusion Learning",
    "Multimodal Reasoning", "Multimodal Generative Models",
    "Spatial Intelligence", "Video Understanding",
    "Multimodal Model Evaluation"
  ]),

  node("EDGE COMPUTING AND EMBEDDED INTELLIGENCE", [
    "Edge Computing Fundamentals", "Edge Machine Learning",
    "TinyML", "Microcontroller-Based ML",
    "Neural Network Deployment on Microcontrollers",
    "TensorFlow Lite", "TensorFlow Lite Micro",
    "Edge Model Quantisation", "Edge Model Pruning",
    "Hardware-Aware Neural Architecture Search", "Low-Power AI",
    "Real-Time AI Inference", "Embedded Computer Vision",
    "Embedded Speech Recognition", "Sensor-Based Machine Learning",
    "Edge Model Benchmarking", "Resource-Constrained AI",
    "AI on Single-Board Computers", "Distributed Edge Intelligence",
    "Federated Edge Learning", "On-Device Personalisation",
    "AI Accelerator Architecture", "Neural Processing Units",
    "Memory-Efficient Inference"
  ]),

  node("DISTRIBUTED AND HIGH-PERFORMANCE COMPUTING", [
    "Parallel Computing", "Distributed Computing",
    "Parallel Algorithms", "Distributed Machine Learning",
    "Data Parallelism", "Model Parallelism", "Pipeline Parallelism",
    "Tensor Parallelism", "Distributed Neural Network Training",
    "GPU Architecture", "GPU Programming", "CUDA Programming",
    "Multi-GPU Training", "High-Performance Computing",
    "Cluster Computing", "Cloud Computing",
    "Distributed Data Processing", "MapReduce",
    "Apache Spark", "Parallel Optimisation",
    "Memory Optimisation", "Communication-Efficient Training",
    "Fault-Tolerant Distributed Systems", "Distributed Inference",
    "Performance Benchmarking"
  ]),

  node("AI SECURITY, PRIVACY AND TRUST", [
    "Adversarial Machine Learning", "Adversarial Example Generation",
    "Adversarial Robustness Testing", "Data Poisoning",
    "Model Poisoning", "Backdoor Attacks on Models",
    "Model Extraction Attacks", "Membership Inference",
    "Model Inversion", "Privacy Attacks on Neural Networks",
    "Differentially Private Deep Learning",
    "Federated Learning Security", "Secure Model Deployment",
    "AI Supply Chain Security", "Dataset Integrity",
    "Model Integrity Verification", "AI Red Teaming",
    "Prompt Injection Research", "LLM Data Leakage",
    "AI Safety Evaluation", "Trustworthy AI",
    "Robustness Certification", "Privacy-Preserving Inference",
    "Machine Learning Governance"
  ]),

  node("COMPUTATIONAL SCIENCE", [
    "Scientific Machine Learning", "Physics-Informed Neural Networks",
    "Neural Differential Equations", "Differentiable Programming",
    "Differentiable Simulation", "Surrogate Modelling",
    "Numerical Simulation", "Computational Fluid Dynamics",
    "Computational Physics", "Computational Mathematics",
    "Scientific Image Analysis", "Scientific Visualisation",
    "Inverse Problems", "Parameter Estimation",
    "System Identification", "Optimisation of Physical Systems",
    "Data-Driven Scientific Discovery", "Symbolic Regression",
    "Equation Discovery", "Digital Twins",
    "Physics-Based Modelling", "Scientific Foundation Models"
  ]),

  node("INFORMATION RETRIEVAL AND SEARCH", [
    "Information Retrieval Fundamentals", "Search Engine Architecture",
    "Document Retrieval", "Dense Retrieval", "Sparse Retrieval",
    "BM25 Ranking", "Learning to Rank",
    "Neural Information Retrieval", "Semantic Search",
    "Hybrid Search", "Approximate Nearest Neighbour Search",
    "Search Indexing", "Query Understanding", "Query Rewriting",
    "Search Result Reranking", "Personalised Search",
    "Multilingual Search", "Image Retrieval", "Video Retrieval",
    "Cross-Modal Search", "Enterprise Search",
    "Retrieval Evaluation", "Search Relevance"
  ]),

  node("SOFTWARE ENGINEERING AND PROGRAMMING", [
    "Python Programming", "Java Programming", "C Programming",
    "C++ Programming", "JavaScript", "TypeScript",
    "Functional Programming", "Object-Oriented Programming",
    "Data Structures", "Algorithms", "Algorithm Analysis",
    "Software Architecture", "Design Patterns",
    "API Development", "REST APIs", "GraphQL",
    "Backend Development", "Frontend Development",
    "Full-Stack Development", "Desktop Application Development",
    "Mobile Application Development", "Database Design",
    "SQL", "NoSQL", "Software Testing",
    "Test-Driven Development", "Debugging",
    "Performance Profiling", "Memory Management",
    "Concurrency", "Asynchronous Programming",
    "Operating Systems", "Compiler Design",
    "Version Control", "Open-Source Development",
    "Software Documentation", "Developer Tooling"
  ]),

  node("DATABASES AND DATA SYSTEMS", [
    "Relational Database Design", "Database Normalisation",
    "SQL Query Optimisation", "Stored Procedures",
    "Database Indexing", "Database Transactions",
    "Database Concurrency Control", "Database Recovery",
    "Distributed Databases", "NoSQL Databases",
    "Document Databases", "Graph Databases",
    "Time-Series Databases", "Vector Databases",
    "Data Warehousing", "Data Lakes",
    "ETL Pipelines", "Data Modelling",
    "Database Security", "Database Replication",
    "Database Partitioning", "Stream Processing",
    "Real-Time Data Systems", "Query Planning"
  ]),

  node("CYBERSECURITY AND NETWORKING", [
    "Network Security", "Cryptography", "Applied Cryptography",
    "Secure Software Development", "Authentication Systems",
    "Access Control", "Intrusion Detection",
    "Network Traffic Analysis", "Malware Classification",
    "Phishing Detection", "Anomaly-Based Security",
    "Digital Forensics", "Vulnerability Assessment",
    "Penetration Testing Concepts", "Security Monitoring",
    "Privacy Engineering", "Blockchain Fundamentals",
    "Distributed Ledger Technology", "Network Protocols",
    "Software-Defined Networking", "Network Optimisation",
    "Internet of Things Security", "Cloud Security"
  ])
];

// ============================================================
// 2. APPLICATION TAXONOMY
// ============================================================

export const applicationTaxonomy: TaxonomyNode[] = [

  node("SPACE EXPLORATION AND ASTRONOMY", [
    "Planetary Identification and Classification",
    "Exoplanet Detection", "Planetary Surface Analysis",
    "Mars Exploration", "Crater Detection",
    "Asteroid Identification", "Asteroid Tracking",
    "Galaxy Classification", "Star Classification",
    "Solar Activity Prediction", "Satellite Imagery Analysis",
    "Space Debris Detection", "Astronomical Image Processing",
    "Cosmic Event Detection", "Space Weather Forecasting",
    "Radio Astronomy", "Telescope Automation",
    "Satellite Navigation", "Black Hole Detection",
    "Gravitational Wave Analysis", "Galaxy Formation Modelling",
    "Dark Matter Research", "Dark Energy Research",
    "Cosmic Microwave Background Analysis", "Supernova Classification",
    "Neutron Star Research", "Pulsar Detection",
    "Gravitational Lensing", "Cosmic Ray Analysis",
    "Variable Star Detection", "Quasar Classification",
    "Astrophysical Simulation", "Cosmological Parameter Estimation",
    "Multi-Messenger Astronomy"
  ]),

  node("MEDICINE AND HEALTHCARE", [
    "Medical Imaging", "Radiology", "MRI Analysis",
    "Brain Tumour Detection", "Medical Image Segmentation",
    "Cancer Detection", "Histopathology",
    "Retinal Disease Detection", "Cardiology", "Neurology",
    "Drug Discovery", "Protein Structure Prediction",
    "Genomics", "Disease Prediction", "Clinical Decision Support",
    "Medical Robotics", "Epidemiology", "Public Health",
    "Wearable Health Monitoring", "Pharmaceutical Research",
    "Ultrasound Analysis", "CT Scan Analysis",
    "X-Ray Classification", "Medical Image Reconstruction",
    "Pathology Image Analysis", "Healthcare Resource Planning",
    "Patient Risk Prediction", "Clinical Text Processing",
    "Medical Report Generation", "Hospital Workflow Optimisation",
    "Digital Health Systems", "Biomedical Signal Analysis",
    "Surgical Robotics", "Personalised Medicine",
    "Medical Uncertainty Estimation"
  ]),

  node("BIOLOGY AND LIFE SCIENCES", [
    "Bioinformatics", "Computational Biology", "Genomics",
    "Proteomics", "Transcriptomics", "Metabolomics",
    "DNA Sequence Analysis", "RNA Analysis",
    "Protein Structure Prediction", "Protein Folding",
    "Gene Expression Analysis", "Gene Function Prediction",
    "Cell Image Analysis", "Microscopy Image Classification",
    "Species Classification", "Biodiversity Monitoring",
    "Evolutionary Biology", "Phylogenetic Analysis",
    "Microbiology", "Microbial Classification",
    "Molecular Biology", "Systems Biology",
    "Synthetic Biology", "Drug-Target Interaction Prediction",
    "Biological Network Analysis", "Single-Cell Analysis",
    "Computational Genetics", "Ecological Modelling"
  ]),

  node("CHEMISTRY AND MATERIALS SCIENCE", [
    "Molecular Property Prediction", "Molecular Generation",
    "Chemical Reaction Prediction", "Molecular Fingerprinting",
    "Drug Discovery", "Chemical Structure Recognition",
    "Molecular Docking", "Quantum Chemistry",
    "Computational Chemistry", "Materials Discovery",
    "Crystal Structure Prediction", "Material Property Prediction",
    "Polymer Discovery", "Catalyst Design",
    "Chemical Process Optimisation", "Spectroscopy Analysis",
    "Mass Spectrometry Analysis", "Chemical Image Processing",
    "Molecular Dynamics", "Chemical Safety Prediction",
    "Battery Materials Research", "Nanomaterials Research",
    "Materials Simulation"
  ]),

  node("AGRICULTURE AND FOOD SYSTEMS", [
    "Agriculture", "Precision Farming", "Plant Disease Detection",
    "Crop Classification", "Crop Yield Prediction",
    "Soil Quality Analysis", "Irrigation Optimisation",
    "Agricultural Robotics", "Weed Detection",
    "Pest Detection", "Livestock Monitoring",
    "Food Security", "Crop Monitoring",
    "Agricultural Drone Imagery", "Harvest Prediction",
    "Farm Management Systems", "Agricultural Market Intelligence",
    "Food Quality Prediction", "Food Image Classification",
    "Food Freshness Detection", "Food Safety Monitoring",
    "Food Processing Optimisation", "Food Composition Prediction",
    "Food Fraud Detection", "Food Supply Chain Traceability",
    "Food Texture Analysis", "Food Packaging Inspection",
    "Nutritional Information Extraction", "Food Shelf-Life Prediction",
    "Food Waste Reduction", "Food Microbiology Modelling"
  ]),

  node("ENVIRONMENT AND CLIMATE SCIENCE", [
    "Environmental Monitoring", "Climate Science",
    "Climate Change Prediction", "Air Quality Prediction",
    "Water Quality Monitoring", "Deforestation Detection",
    "Wildlife Conservation", "Biodiversity Mapping",
    "Pollution Detection", "Waste Management",
    "Renewable Energy Forecasting", "Weather Forecasting",
    "Flood Prediction", "Drought Prediction",
    "Wildfire Detection", "Wildfire Spread Prediction",
    "Land Cover Classification", "Ecosystem Modelling",
    "Carbon Emission Estimation", "Climate Risk Assessment",
    "Environmental Sensor Networks", "Ocean Temperature Prediction",
    "Glacier Monitoring", "Coastal Erosion Monitoring",
    "Sustainable Resource Management", "Conservation Planning",
    "Environmental Impact Assessment"
  ]),

  node("TELECOMMUNICATIONS AND NETWORKING", [
    "Telecommunications", "Network Fault Detection",
    "Network Traffic Prediction", "Network Optimisation",
    "Network Anomaly Detection", "Predictive Network Maintenance",
    "5G Networks", "6G Networks", "Radio Resource Management",
    "Spectrum Allocation", "Signal Classification",
    "Signal Processing", "Wireless Communication",
    "Network Congestion Prediction", "Quality of Service Prediction",
    "Network Security", "Telecom Customer Analytics",
    "Cell Tower Optimisation", "Network Energy Efficiency",
    "Internet of Things Networks", "Satellite Communications",
    "Optical Network Monitoring", "Network Digital Twins"
  ]),

  node("ENERGY AND INFRASTRUCTURE", [
    "Energy", "Electricity Distribution",
    "Electricity Demand Forecasting", "Load Forecasting",
    "Power Grid Monitoring", "Predictive Maintenance",
    "Power System Fault Detection", "Renewable Energy",
    "Solar Energy Prediction", "Wind Energy Prediction",
    "Smart Grids", "Energy Consumption Analytics",
    "Battery Management Systems", "Battery Degradation Prediction",
    "Energy Storage Optimisation", "Power Plant Monitoring",
    "Transformer Fault Diagnosis", "Smart Meter Analytics",
    "Infrastructure Monitoring", "Electricity Theft Detection",
    "Power System Stability", "Grid Optimisation",
    "Microgrid Management", "Energy Efficiency"
  ]),

  node("FINANCE AND ECONOMICS", [
    "Finance", "Banking", "Fraud Detection", "Fintech",
    "Credit Risk Prediction", "Credit Scoring",
    "Financial Forecasting", "Stock Market Analysis",
    "Algorithmic Trading Research", "Portfolio Optimisation",
    "Financial Sentiment Analysis", "Economic Forecasting",
    "Macroeconomic Modelling", "Inflation Prediction",
    "Currency Modelling", "Financial Inclusion",
    "Insurance Risk Prediction", "Insurance Fraud Detection",
    "Claims Classification", "Claims Severity Prediction",
    "Actuarial Modelling", "Risk-Based Pricing",
    "Catastrophe Risk Modelling", "Microfinance Analytics",
    "Poverty Mapping", "Economic Development Prediction",
    "Informal Economy Analysis", "Small Business Analytics",
    "Public Resource Allocation", "Development Economics"
  ]),

  node("TRANSPORTATION AND MOBILITY", [
    "Autonomous Vehicles", "Traffic Prediction",
    "Traffic Sign Recognition", "Pedestrian Detection",
    "Road Damage Detection", "Vehicle Classification",
    "Vehicle Tracking", "Route Optimisation",
    "Public Transport Planning", "Fleet Management",
    "Driver Behaviour Analysis", "Accident Prediction",
    "Road Safety Analytics", "Autonomous Navigation",
    "Railway Monitoring", "Railway Fault Detection",
    "Air Traffic Management", "Drone Navigation",
    "Logistics Optimisation", "Last-Mile Delivery",
    "Maritime Navigation", "Port Operations",
    "Smart Mobility", "Urban Transport Simulation"
  ]),

  node("EDUCATION AND LANGUAGE", [
    "Intelligent Tutoring Systems", "Personalised Learning",
    "Automated Assessment", "Learning Analytics",
    "Student Performance Prediction", "Educational Chatbots",
    "Adaptive Learning Systems", "Educational Recommendation",
    "Language Learning Applications", "African Languages",
    "Language Preservation", "Machine Translation",
    "Low-Resource Language Technology", "Speech Recognition",
    "Text-to-Speech for Local Languages", "Digital Education",
    "Accessibility in Education", "Automated Feedback",
    "Knowledge Tracing", "Educational Data Mining",
    "Curriculum Recommendation", "Academic Search Systems"
  ]),

  node("CYBERSECURITY", [
    "Threat Detection", "Malware Detection", "Phishing Detection",
    "Intrusion Detection", "Network Security Analytics",
    "Fraudulent Website Detection", "Spam Detection",
    "Cyber Threat Intelligence", "Security Log Analysis",
    "Anomaly Detection in Networks", "Identity Verification",
    "Biometric Authentication", "Digital Forensics",
    "Malicious Traffic Classification", "Security Automation",
    "Vulnerability Prioritisation", "Security Risk Prediction"
  ]),

  node("SOCIETY AND PUBLIC SERVICES", [
    "Smart Cities", "Disaster Management",
    "Humanitarian Technology", "Public Health",
    "Public Service Optimisation", "Urban Planning",
    "Population Modelling", "Accessibility Technology",
    "Social Impact Analysis", "Digital Government",
    "Public Transport Accessibility", "Emergency Response",
    "Social Network Analysis", "Community Development",
    "Public Resource Allocation", "Crisis Information Systems",
    "Digital Inclusion", "Civic Technology",
    "Public Infrastructure Monitoring"
  ]),

  node("CREATIVE INDUSTRIES", [
    "Music Technology", "Audio Processing",
    "Game Development", "Film and Animation",
    "Digital Art", "Generative Art", "Image Generation",
    "Video Generation", "Music Generation",
    "Procedural Content Generation", "Character Animation",
    "3D Modelling", "Visual Effects", "Creative Coding",
    "Interactive Storytelling", "Digital Media Restoration",
    "Content Recommendation", "Creative AI Tools",
    "Sound Design", "Computer-Generated Imagery"
  ]),

  node("ROBOTICS AND SMART TECHNOLOGY", [
    "Industrial Robotics", "Service Robotics",
    "Domestic Robotics", "Agricultural Robotics",
    "Medical Robotics", "Educational Robotics",
    "Autonomous Drones", "Smart Homes",
    "Internet of Things", "Wearable Devices",
    "Smart Sensors", "Home Automation",
    "Assistive Robotics", "Smart Manufacturing",
    "Human-Robot Interaction", "Autonomous Systems",
    "Embedded Systems", "Smart Devices"
  ]),

  node("SOFTWARE ENGINEERING AND DEVELOPER TOOLS", [
    "Software Engineering", "Developer Tools",
    "Code Generation", "Code Completion",
    "Code Explanation", "Automated Code Review",
    "Software Testing Automation", "Bug Prediction",
    "Code Search", "Repository Analysis",
    "Programming Education", "Developer Productivity Tools",
    "Intelligent IDEs", "Code Documentation",
    "Software Maintenance", "Code Quality Analysis",
    "Automated Debugging", "Software Architecture Analysis",
    "AI-Assisted Programming", "Low-Code Development"
  ]),

  node("EARTH SCIENCE AND GEOSPATIAL RESEARCH", [
    "Geology", "Geophysics", "Earthquake Prediction Research",
    "Mineral Exploration", "Rock Classification",
    "Remote Sensing", "Geospatial Analysis",
    "Satellite Image Analysis", "Land Use Classification",
    "Urban Growth Prediction", "Urban Heat Island Detection",
    "Building Footprint Detection", "Road Network Extraction",
    "Geospatial Change Detection", "Population Density Estimation",
    "Digital Elevation Models", "Terrain Classification",
    "Landslide Detection", "Geological Mapping",
    "Spatial Risk Assessment"
  ]),

  node("OCEAN AND MARINE SCIENCE", [
    "Oceanography", "Marine Biology",
    "Marine Species Classification", "Coral Reef Monitoring",
    "Underwater Image Enhancement", "Underwater Object Detection",
    "Ocean Temperature Prediction", "Marine Pollution Detection",
    "Ocean Current Modelling", "Fish Population Monitoring",
    "Marine Ecosystem Modelling", "Autonomous Underwater Vehicles",
    "Underwater Robotics", "Coastal Monitoring",
    "Ocean Plastic Detection", "Marine Biodiversity Mapping",
    "Ship Detection", "Maritime Surveillance"
  ]),

  node("PSYCHOLOGY AND COGNITIVE SCIENCE", [
    "Computational Psychology", "Cognitive Modelling",
    "Human Behaviour Prediction", "Emotion Recognition Research",
    "Cognitive Load Estimation", "Attention Modelling",
    "Decision-Making Modelling", "Memory Modelling",
    "Human-Computer Interaction", "Behavioural Analytics",
    "Eye Tracking Research", "Psycholinguistics",
    "Cognitive Neuroscience", "Social Behaviour Analysis",
    "Human Factors Engineering", "Usability Modelling"
  ]),

  node("ASTROPHYSICS AND COSMOLOGY", [
    "Black Hole Detection", "Gravitational Wave Analysis",
    "Galaxy Formation Modelling", "Dark Matter Research",
    "Dark Energy Research", "Cosmic Microwave Background Analysis",
    "Supernova Classification", "Neutron Star Research",
    "Pulsar Detection", "Gravitational Lensing",
    "Cosmic Ray Analysis", "Variable Star Detection",
    "Quasar Classification", "Astrophysical Simulation",
    "Cosmological Parameter Estimation"
  ]),

  node("ROBOTIC SPACE SYSTEMS", [
    "Planetary Rover Autonomy", "Autonomous Lunar Rovers",
    "Mars Rover Path Planning", "Spacecraft Fault Diagnosis",
    "Autonomous Satellite Operations", "Satellite Constellation Management",
    "Spacecraft Attitude Control", "Orbital Debris Tracking",
    "Onboard Spacecraft AI", "Autonomous Spacecraft Navigation",
    "Robotic Space Manipulation", "Space-Based Manufacturing",
    "Planetary Sample Collection", "Autonomous Space Exploration",
    "Space Robotics Simulation"
  ]),

  node("NEUROSCIENCE AND BRAIN COMPUTING", [
    "Brain-Computer Interfaces", "Neural Signal Processing",
    "EEG Classification", "EEG-Based Emotion Research",
    "Brain Activity Recognition", "Neural Decoding",
    "Functional MRI Analysis", "Brain Connectivity Analysis",
    "Neural Network Modelling", "Computational Neuroscience",
    "Spiking Neural Networks in Neuroscience",
    "Cognitive Modelling", "Neural Population Analysis",
    "Brain Signal Anomaly Detection", "Neuroimaging Analysis",
    "Motor Imagery Classification", "Neural Oscillation Analysis"
  ]),

  node("FORENSICS AND INVESTIGATIVE SCIENCE", [
    "Digital Forensics", "Image Forensics", "Video Forensics",
    "Audio Forensics", "Deepfake Detection",
    "Synthetic Media Detection", "Document Forgery Detection",
    "Image Manipulation Detection", "Digital Evidence Analysis",
    "Pattern Recognition in Forensics", "Handwriting Recognition",
    "Biometric Evidence Analysis", "Document Authenticity Verification",
    "Digital Provenance Analysis", "Media Authenticity Assessment"
  ]),

  node("ARCHAEOLOGY AND CULTURAL HERITAGE", [
    "Archaeological Site Detection", "Satellite Archaeology",
    "Ancient Script Recognition", "Historical Document Analysis",
    "Artifact Classification", "Archaeological Image Segmentation",
    "3D Artifact Reconstruction", "Ancient Architecture Reconstruction",
    "Cultural Heritage Digitisation", "Historical Map Analysis",
    "Archaeological Predictive Modelling", "Historical Language Processing",
    "Manuscript Restoration", "Ancient Inscription Recognition",
    "Digital Museum Systems", "Heritage Site Monitoring",
    "Underwater Archaeology", "Digital Preservation"
  ]),

  node("SPORTS SCIENCE AND PERFORMANCE", [
    "Sports Video Analysis", "Athlete Pose Estimation",
    "Player Tracking", "Tactical Pattern Recognition",
    "Sports Performance Prediction", "Injury Risk Modelling",
    "Biomechanical Analysis", "Movement Classification",
    "Sports Analytics", "Match Outcome Modelling",
    "Athlete Workload Monitoring", "Wearable Sports Technology",
    "Automated Sports Highlights", "Team Strategy Analysis"
  ]),

  node("DISASTER SCIENCE AND EMERGENCY SYSTEMS", [
    "Earthquake Damage Assessment", "Flood Mapping",
    "Satellite-Based Disaster Assessment", "Wildfire Spread Prediction",
    "Landslide Early Warning", "Cyclone Tracking",
    "Drought Early Warning", "Emergency Resource Allocation",
    "Search and Rescue Robotics", "Disaster Image Classification",
    "Post-Disaster Infrastructure Assessment",
    "Humanitarian Logistics", "Emergency Communication Systems",
    "Disaster Risk Mapping", "Early Warning Systems"
  ]),

  node("RETAIL AND COMMERCE", [
    "Visual Product Search", "Product Recommendation",
    "Demand Forecasting", "Inventory Optimisation",
    "Customer Segmentation", "Customer Churn Prediction",
    "Price Optimisation", "Retail Computer Vision",
    "Automated Checkout", "Shelf Monitoring",
    "Product Recognition", "Customer Behaviour Analysis",
    "Sales Forecasting", "Market Basket Analysis",
    "Personalised Shopping", "E-Commerce Search",
    "Product Review Analysis"
  ]),

  node("LEGAL TECHNOLOGY", [
    "Legal Document Classification", "Contract Analysis",
    "Legal Information Retrieval", "Case Law Search",
    "Legal Text Summarisation", "Legal Named Entity Recognition",
    "Legal Question Answering", "Regulatory Compliance Analysis",
    "Document Comparison", "Legal Knowledge Graphs",
    "Court Record Analysis", "Legal Workflow Automation",
    "Multilingual Legal Document Processing"
  ]),

  node("WATER AND HYDROLOGICAL SCIENCE", [
    "River Flow Prediction", "Water Demand Forecasting",
    "Water Quality Classification", "Contamination Source Detection",
    "Reservoir Level Prediction", "Groundwater Prediction",
    "Leak Detection", "Water Distribution Optimisation",
    "Hydrological Modelling", "Rainfall-Runoff Modelling",
    "Water Treatment Optimisation", "Drought Monitoring",
    "Dam Safety Monitoring", "Water Infrastructure Fault Detection",
    "Smart Water Metering"
  ]),

  node("ELECTRONICS AND ELECTRICAL ENGINEERING", [
    "Electronic Component Recognition", "Circuit Fault Diagnosis",
    "PCB Defect Detection", "Automated Circuit Design",
    "Digital Signal Processing", "Microcontroller Applications",
    "Power Electronics", "Electronic System Simulation",
    "Sensor Calibration", "Electrical Load Analysis",
    "Smart Meter Analytics", "Power System Protection",
    "Electrical Fault Classification", "Embedded Control Systems",
    "Hardware-in-the-Loop Simulation"
  ]),

  node("MECHANICAL AND INDUSTRIAL ENGINEERING", [
    "Predictive Machine Maintenance", "Mechanical Fault Diagnosis",
    "Vibration Analysis", "Acoustic Fault Detection",
    "Industrial Computer Vision", "Automated Quality Inspection",
    "Digital Manufacturing", "Manufacturing Process Optimisation",
    "Robotic Process Automation", "Industrial Digital Twins",
    "Production Scheduling", "Machine Condition Monitoring",
    "Additive Manufacturing", "3D Printing Optimisation",
    "Mechanical Design Optimisation", "Industrial Process Control"
  ]),

  node("BIOMETRICS AND HUMAN-CENTRED COMPUTING", [
    "Fingerprint Recognition", "Iris Recognition", "Gait Recognition",
    "Handwriting Biometrics", "Voice Biometrics",
    "Facial Expression Analysis", "Human Activity Recognition",
    "Human Pose Analysis", "Eye Tracking",
    "Gesture-Based Interfaces", "Accessible Interface Design",
    "Assistive Communication Systems", "Human Intention Recognition",
    "Multimodal Human Interaction", "Adaptive User Interfaces"
  ]),

  node("LIBRARY AND INFORMATION SCIENCE", [
    "Intelligent Document Search", "Automated Book Classification",
    "Digital Archive Search", "Document Recommendation",
    "Bibliographic Data Analysis", "Research Paper Discovery",
    "Citation Network Analysis", "Academic Knowledge Graphs",
    "Document Digitisation", "Historical Archive Restoration",
    "Information Extraction from Archives", "Semantic Academic Search",
    "Research Trend Analysis"
  ]),

  node("FOOD SCIENCE AND FOOD ENGINEERING", [
    "Food Quality Prediction", "Food Image Classification",
    "Food Freshness Detection", "Food Safety Monitoring",
    "Food Processing Optimisation", "Food Composition Prediction",
    "Food Fraud Detection", "Food Supply Chain Traceability",
    "Food Texture Analysis", "Food Packaging Inspection",
    "Nutritional Information Extraction", "Food Microbiology Modelling",
    "Food Shelf-Life Prediction", "Food Waste Reduction"
  ]),

  node("ECONOMIC DEVELOPMENT AND AFRICAN INNOVATION", [
    "Poverty Mapping", "Economic Development Prediction",
    "Financial Inclusion", "Digital Financial Services",
    "Informal Economy Analysis", "Agricultural Market Intelligence",
    "Rural Connectivity Planning", "Digital Infrastructure Planning",
    "Public Resource Allocation", "Small Business Analytics",
    "Microfinance Risk Modelling", "African Open Data Research",
    "Low-Resource AI Applications", "Technology Adoption Modelling",
    "Development Economics Research"
  ]),

  node("MATERIALS AND ENVIRONMENTAL ENGINEERING", [
    "Material Defect Detection", "Material Property Prediction",
    "Recycling Classification", "Waste Sorting Automation",
    "Plastic Identification", "Battery Degradation Prediction",
    "Sustainable Materials Discovery", "Corrosion Detection",
    "Structural Health Monitoring", "Concrete Crack Detection",
    "Building Material Classification", "Environmental Life-Cycle Analysis"
  ])
];

// ============================================================
// 3. ACTIVITY TAXONOMY
// ============================================================

export const activityTaxonomy: TaxonomyNode[] = [

  node("LEARNING", [
    "Learn a Concept", "Study an Algorithm",
    "Read Official Documentation", "Explore a Library",
    "Study a Framework", "Learn Mathematical Foundations",
    "Follow a Tutorial", "Compare Technical Approaches",
    "Study an Architecture", "Understand a Research Method",
    "Explore a New Programming Language",
    "Learn a New Development Tool",
    "Understand an Evaluation Metric",
    "Study an Implementation",
    "Explore a Technical Standard",
    "Learn a New Scientific Concept"
  ]),

  node("RESEARCH", [
    "Read a Research Paper", "Conduct a Literature Review",
    "Reproduce a Research Paper", "Identify Research Gaps",
    "Investigate an Open Research Problem",
    "Formulate a Research Question", "Develop a Hypothesis",
    "Analyse Research Methodologies",
    "Investigate Model Limitations",
    "Conduct a Systematic Comparison",
    "Review a Benchmark Dataset",
    "Write a Research Proposal",
    "Investigate an Emerging Research Area",
    "Explore an Unanswered Question",
    "Analyse Recent Research Trends",
    "Investigate Conflicting Research Findings",
    "Design a Research Study",
    "Evaluate Existing Research"
  ]),

  node("BUILDING", [
    "Build a Prototype", "Build a Complete Application",
    "Implement an Algorithm From Scratch", "Build an API",
    "Build a Desktop Application", "Develop a Web Application",
    "Build an AI Agent", "Fine-Tune a Model",
    "Build a RAG Pipeline", "Create a Visualisation Tool",
    "Integrate Hardware and Software",
    "Build a Robotic System", "Create a Simulation",
    "Build a Dataset Tool", "Develop a Python Package",
    "Create an Interactive Experiment",
    "Build a Developer Tool", "Build a Data Pipeline",
    "Create a Model Evaluation Tool",
    "Develop a Scientific Application",
    "Create a Browser Extension",
    "Build an Intelligent Interface",
    "Develop an Embedded System"
  ]),

  node("EXPERIMENTATION", [
    "Train a Model", "Compare Architectures",
    "Perform Hyperparameter Tuning", "Benchmark Algorithms",
    "Test Model Robustness", "Investigate Model Uncertainty",
    "Perform Ablation Studies", "Experiment With Quantisation",
    "Compare Optimisers", "Test Inference Performance",
    "Experiment With Different Datasets",
    "Compare Feature Extraction Methods",
    "Investigate Model Generalisation",
    "Test Different Loss Functions",
    "Explore Latent Representations",
    "Experiment With Data Augmentation",
    "Compare Training Strategies",
    "Investigate Overfitting",
    "Test Model Calibration",
    "Explore Different Model Configurations",
    "Experiment With Synthetic Data",
    "Measure Computational Efficiency"
  ]),

  node("DATA EXPLORATION", [
    "Find a Dataset", "Clean a Dataset",
    "Perform Exploratory Data Analysis",
    "Create a Data Pipeline", "Annotate Data",
    "Generate Synthetic Data", "Visualise Data",
    "Investigate Dataset Bias", "Analyse Data Quality",
    "Explore an Unfamiliar Dataset",
    "Compare Dataset Distributions",
    "Investigate Missing Values",
    "Analyse Class Imbalance",
    "Create a Dataset Card",
    "Investigate Data Leakage",
    "Explore Data Augmentation",
    "Prepare Data for Model Training",
    "Create a Data Collection Strategy"
  ]),

  node("HARDWARE", [
    "Build a Circuit", "Interface With a Sensor",
    "Control an Actuator", "Program a Microcontroller",
    "Build a Robot Prototype", "Implement Sensor Fusion",
    "Develop Autonomous Behaviour",
    "Connect Hardware to Python",
    "Explore Embedded Machine Learning",
    "Build a Sensor Monitoring System",
    "Interface With a Camera",
    "Control a Servo Motor",
    "Build a Line-Following Robot",
    "Create a Hardware Simulation",
    "Test Sensor Accuracy",
    "Build an IoT Prototype",
    "Explore Microcontroller Communication",
    "Create a Hardware Data Logger"
  ]),

  node("COMMUNICATION", [
    "Write Technical Documentation",
    "Create a Technical Blog Post",
    "Create a GitHub Repository",
    "Explain a Concept From Memory",
    "Create a Technical Presentation",
    "Review an Open-Source Project",
    "Document an Experiment",
    "Create a Benchmark Report",
    "Write a Research Summary",
    "Create a Technical Tutorial",
    "Explain an Algorithm Visually",
    "Create an Architecture Diagram",
    "Write a Project Case Study",
    "Document a Technical Comparison",
    "Create an Interactive Demonstration"
  ]),

  node("INVESTIGATION AND DISCOVERY", [
    "Investigate an Unfamiliar Technology",
    "Explore an Unexpected Application",
    "Investigate a Technical Mystery",
    "Find an Interesting Open Problem",
    "Explore an Emerging Research Field",
    "Investigate an Unusual Dataset",
    "Discover an Alternative Algorithm",
    "Explore a Scientific Tool",
    "Investigate a Real-World Challenge",
    "Find an Interesting Open-Source Project",
    "Explore an Unconventional AI Application",
    "Investigate an Unusual Technical Combination",
    "Discover a New Research Direction",
    "Explore a New Scientific Discipline"
  ]),

  node("MATHEMATICAL EXPLORATION", [
    "Derive an Algorithm Mathematically",
    "Prove a Mathematical Property",
    "Implement a Mathematical Formula",
    "Visualise a Mathematical Concept",
    "Explore an Optimisation Problem",
    "Study a Probability Distribution",
    "Investigate a Statistical Assumption",
    "Simulate a Mathematical System",
    "Compare Numerical Methods",
    "Explore a Linear Algebra Problem",
    "Understand a Loss Function",
    "Derive a Gradient",
    "Explore a Probability Model",
    "Investigate a Convergence Property"
  ]),

  node("MODEL ANALYSIS", [
    "Inspect a Pretrained Model",
    "Visualise Model Activations",
    "Analyse Model Predictions",
    "Investigate Incorrect Predictions",
    "Interpret Model Decisions",
    "Map Model Uncertainty",
    "Inspect Latent Representations",
    "Analyse Attention Patterns",
    "Investigate Model Bias",
    "Evaluate Model Calibration",
    "Compare Model Complexity",
    "Investigate Model Generalisation",
    "Analyse Model Failure Modes",
    "Inspect Intermediate Representations"
  ]),

  node("REPRODUCTION AND VALIDATION", [
    "Reproduce a Published Experiment",
    "Reimplement a Published Algorithm",
    "Validate a Research Claim",
    "Replicate a Benchmark",
    "Compare Published Results",
    "Test an Implementation Against a Reference",
    "Recreate a Research Visualisation",
    "Verify an Evaluation Metric",
    "Reproduce a Model Architecture",
    "Investigate Reproducibility Differences",
    "Validate a Dataset Preparation Method"
  ]),

  node("TECHNOLOGY EXPLORATION", [
    "Explore a New AI Framework",
    "Test an Unfamiliar Python Library",
    "Explore an Open-Source Model",
    "Experiment With a New API",
    "Compare Development Tools",
    "Explore a Model Hub",
    "Investigate a New AI Platform",
    "Test Local Model Inference",
    "Explore a Dataset Repository",
    "Investigate a Hardware Platform",
    "Explore a Scientific Software Tool",
    "Compare Deployment Platforms",
    "Explore a New Programming Language"
  ]),

  node("DESIGN AND SYSTEM ARCHITECTURE", [
    "Design an AI System Architecture",
    "Design a Model Pipeline",
    "Design a Data Collection System",
    "Design an Evaluation Framework",
    "Design a Human-in-the-Loop System",
    "Design an Intelligent Interface",
    "Design a Sensor Network",
    "Design an Autonomous System",
    "Plan a Research System",
    "Design a Deployment Strategy",
    "Create a System Architecture Diagram",
    "Evaluate Architectural Trade-Offs",
    "Design a Modular AI Application"
  ]),

  node("COMPARATIVE INVESTIGATION", [
    "Compare Traditional and AI Methods",
    "Compare Classical and Deep Learning",
    "Compare Two Neural Architectures",
    "Compare Two Research Papers",
    "Compare Open-Source Models",
    "Compare Model Efficiency",
    "Compare Dataset Quality",
    "Compare Evaluation Metrics",
    "Compare Image Processing Techniques",
    "Compare Optimisation Strategies",
    "Compare Hardware Platforms",
    "Compare Simulation and Real-World Results",
    "Compare Manual and Automated Approaches"
  ]),

  node("PROBLEM SOLVING", [
    "Solve a Real-World Technical Problem",
    "Improve an Existing Algorithm",
    "Optimise an Existing Implementation",
    "Fix a Model Performance Issue",
    "Investigate a Technical Bug",
    "Improve a Data Pipeline",
    "Reduce Model Inference Time",
    "Reduce Computational Requirements",
    "Improve Prediction Reliability",
    "Solve a Sensor Integration Problem",
    "Develop an Alternative Approach",
    "Design a Low-Cost Technical Solution",
    "Investigate an Engineering Constraint"
  ]),

  node("CREATIVE EXPERIMENTATION", [
    "Create an Unusual AI Application",
    "Explore an Unexpected Combination of Technologies",
    "Create an Interactive AI Experiment",
    "Experiment With Generative Models",
    "Explore a Latent Space",
    "Create a Data-Driven Artwork",
    "Experiment With Algorithmic Creativity",
    "Build an Unconventional Prototype",
    "Combine Two Technical Fields",
    "Explore a Novel Interface",
    "Create a Scientific Visualisation",
    "Test an Unusual Model Application"
  ])
];

// ============================================================
// 4. DURATION WHEEL
// ============================================================

export const durationOptions = [
  "10–20 minutes",
  "30–45 minutes",
  "1 hour",
  "1–2 hours",
  "2–4 hours",
  "4–6 hours",
  "Multi-day project"
] as const;

// A duration range becomes a concrete countdown value.
// For a multi-day project, the timer represents one work
// session, not the entire project.

export function getDurationMinutes(duration: string): number {
  switch (duration) {
    case "10–20 minutes":
      return randomBetween(10, 20);

    case "30–45 minutes":
      return randomBetween(30, 45);

    case "1 hour":
      return 60;

    case "1–2 hours":
      return randomBetween(60, 120);

    case "2–4 hours":
      return randomBetween(120, 240);

    case "4–6 hours":
      return randomBetween(240, 360);

    case "Multi-day project":
      return 60;

    default:
      throw new RangeError(`Unsupported duration option: ${duration}`);
  }
}

function randomBetween(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

// ============================================================
// 5. TAXONOMY HELPERS
// ============================================================

export function flattenTaxonomy(nodes: TaxonomyNode[]) {
  return nodes.flatMap((node) =>
    node.subtopics.map((subtopic) => ({
      category: node.category,
      subtopic
    }))
  );
}

export function getAllTechnicalTopics() {
  return flattenTaxonomy(technicalTaxonomy);
}

export function getAllApplicationTopics() {
  return flattenTaxonomy(applicationTaxonomy);
}

export function getAllActivityTopics() {
  return flattenTaxonomy(activityTaxonomy);
}

export function getTaxonomyCount(nodes: TaxonomyNode[]): number {
  return nodes.reduce(
    (total, category) => total + category.subtopics.length,
    0
  );
}

// Use category + subtopic as an identity.
// A subtopic can legitimately appear in multiple categories.

export function getTopicId(selection: WheelSelection): string {
  return `${selection.category}::${selection.subtopic}`;
}

// ============================================================
// 6. EXPLORATION SIGNATURES
// ============================================================

export function createExplorationSignature(
  technical: WheelSelection,
  application: WheelSelection,
  activity: WheelSelection,
  duration: string
): string {
  return [
    getTopicId(technical),
    getTopicId(application),
    getTopicId(activity),
    duration
  ].join("|||");
}

// ============================================================
// 8. EXPLORATION TIMER
// ============================================================

export type TimerStatus =
  | "idle"
  | "running"
  | "paused"
  | "finished";

export interface ExplorationTimerState {
  durationSeconds: number;
  remainingSeconds: number;
  status: TimerStatus;
  hasExpired: boolean;
}

export type ExplorationTimerAction =
  | { type: "start" }
  | { type: "pause" }
  | { type: "resume" }
  | { type: "tick" }
  | { type: "reset" }
  | { type: "continue" };

export function createTimerState(durationMinutes: number): ExplorationTimerState {
  const durationSeconds = Math.max(0, Math.floor(durationMinutes * 60));
  return {
    durationSeconds,
    remainingSeconds: durationSeconds,
    status: "idle",
    hasExpired: false,
  };
}

export function explorationTimerReducer(
  state: ExplorationTimerState,
  action: ExplorationTimerAction,
): ExplorationTimerState {
  switch (action.type) {
    case "start":
      return state.status === "idle" && state.remainingSeconds > 0
        ? { ...state, status: "running" }
        : state;
    case "pause":
      return state.status === "running" ? { ...state, status: "paused" } : state;
    case "resume":
      return state.status === "paused" ? { ...state, status: "running" } : state;
    case "tick":
      if (state.status !== "running") return state;
      if (state.remainingSeconds <= 1) {
        return { ...state, remainingSeconds: 0, status: "finished", hasExpired: true };
      }
      return { ...state, remainingSeconds: state.remainingSeconds - 1 };
    case "reset":
      return {
        ...state,
        remainingSeconds: state.durationSeconds,
        status: "idle",
        hasExpired: false,
      };
    case "continue":
      return state.status === "finished" && state.hasExpired
        ? { ...state, hasExpired: false }
        : state;
  }
}

export function formatTime(seconds: number): string {
  const safeSeconds = Math.max(0, seconds);
  const minutes = Math.floor(safeSeconds / 60);
  const remainingSeconds = safeSeconds % 60;

  return `${String(minutes).padStart(2, "0")}:${String(
    remainingSeconds
  ).padStart(2, "0")}`;
}

export function useExplorationTimer(durationMinutes: number) {
  const [timer, dispatch] = useReducer(
    explorationTimerReducer,
    durationMinutes,
    createTimerState,
  );

  useEffect(() => {
    if (timer.status !== "running") return;
    const interval = window.setInterval(() => {
      dispatch({ type: "tick" });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [timer.status]);

  const start = useCallback(() => {
    dispatch({ type: "start" });
  }, []);

  const pause = useCallback(() => {
    dispatch({ type: "pause" });
  }, []);

  const resume = useCallback(() => {
    dispatch({ type: "resume" });
  }, []);

  const reset = useCallback(() => {
    dispatch({ type: "reset" });
  }, []);

  const keepExploring = useCallback(() => {
    dispatch({ type: "continue" });
  }, []);

  const progress = timer.durationSeconds > 0
    ? 1 - timer.remainingSeconds / timer.durationSeconds
    : 0;

  return {
    remainingSeconds: timer.remainingSeconds,
    formattedTime: formatTime(timer.remainingSeconds),
    status: timer.status,
    hasExpired: timer.hasExpired,
    progress,
    start,
    pause,
    resume,
    reset,
    keepExploring
  };
}

// ============================================================
// 9. TAXONOMY STATISTICS
// ============================================================

export const taxonomyStatistics = {
  technicalCategories: technicalTaxonomy.length,
  technicalSubtopics: getTaxonomyCount(technicalTaxonomy),

  applicationCategories: applicationTaxonomy.length,
  applicationSubtopics: getTaxonomyCount(applicationTaxonomy),

  activityCategories: activityTaxonomy.length,
  activitySubtopics: getTaxonomyCount(activityTaxonomy),

  durationOptions: durationOptions.length
};
