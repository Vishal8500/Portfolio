export type Project = {
  slug: string; title: string; category: string; group: string; description: string;
  problem: string; challenge: string; features: string[]; stack: string;
  metrics: string[][]; repository?: string; publication?: string; architecture?: string;
  accuracy?: [model: string, accuracy: string][];
};
export const projects: Project[] = [
  {
    "slug": "multi-agent-workflow",
    "title": "Multi-Agent AI Workflow Automation System",
    "category": "Agentic AI / Automation",
    "group": "Agentic AI",
    "description": "A multi-agent AI workflow system designed to autonomously handle complex business tasks through specialized intent, retrieval, reasoning and execution agents.",
    "features": [
      "Multi-agent orchestration",
      "Ollama-hosted LLaMA 3",
      "FAISS-powered semantic retrieval",
      "FastAPI execution services",
      "Stateful conversational memory"
    ],
    "stack": "Ollama, LLaMA 3, FAISS, FastAPI",
    "problem": "Coordinate specialized steps in complex business tasks.",
    "challenge": "Preserve conversational state across retrieval and execution.",
    "metrics": [
      [
        "~70%",
        "Reduction in manual effort"
      ]
    ],
    "repository": "https://github.com/Vishal8500/Agentic-AI-Workflow-Engine"
  },
  {
    "slug": "graph-resume-matcher",
    "title": "Graph-Based Resume Matcher",
    "category": "Graph AI / Full Stack",
    "group": "Agentic AI",
    "description": "An intelligent recruitment platform that uses knowledge graphs and LLM-based skill extraction to match candidates with relevant job opportunities.",
    "features": [
      "Neo4j knowledge graph",
      "Gemini-powered skill extraction",
      "Semantic graph traversal",
      "Explainable recommendations",
      "React and FastAPI architecture"
    ],
    "stack": "Neo4j, Gemini, React, FastAPI",
    "problem": "Connect candidate skills with relevant job requirements.",
    "challenge": "Link extracted skills to explainable graph recommendations.",
    "metrics": [
      [
        "92.5%",
        "Precision"
      ],
      [
        "91.8%",
        "F1-score"
      ]
    ],
    "repository": "https://github.com/Vishal8500/Graph-Based-Resume-Matcher-for-Job-Portals"
  },
  {
    "slug": "dark-pattern-detection",
    "title": "AI-Based Dark Pattern Detection",
    "category": "NLP / Machine Learning",
    "group": "Machine Learning",
    "description": "An automated NLP system for detecting deceptive user interface patterns.",
    "features": [
      "BERT and Transformers",
      "Selenium-based data ingestion",
      "n8n automation",
      "Streamlit inference dashboard"
    ],
    "stack": "BERT, Transformers, Selenium, n8n, Streamlit",
    "problem": "Identify deceptive interface patterns at scale.",
    "challenge": "Connect automated data ingestion to NLP inference.",
    "metrics": [
      [
        "97.55%",
        "Accuracy"
      ],
      [
        "97%",
        "F1-score"
      ]
    ],
    "repository": "https://github.com/Vishal8500/Automated-Dark-pattern-system"
  },
  {
    "slug": "histoai",
    "title": "HistoAI",
    "category": "Healthcare AI / Full Stack",
    "group": "Machine Learning",
    "description": "An AI-powered histopathology classification platform combining deep learning and full-stack software engineering.",
    "features": [
      "ResNet50-based classification",
      "React frontend",
      "Flask backend"
    ],
    "stack": "ResNet50, React, Flask",
    "problem": "Expose histopathology classification through a web application.",
    "challenge": "Integrate ResNet50 inference with a React interface.",
    "metrics": [
      [
        "93.48%",
        "Accuracy"
      ],
      [
        "92.68%",
        "F1-score"
      ]
    ],
    "repository": "https://github.com/Vishal8500/HistoAI-Breast-Cancer-Detection-Application"
  },
  {
    "slug": "multimodal-parkinsons-prediction",
    "title": "Multimodal Parkinson’s Disease Prediction with XAI",
    "category": "Healthcare AI / Research",
    "group": "Machine Learning",
    "description": "A research system that combines speech, gait and handwriting features for explainable Parkinson’s disease prediction on benchmark datasets.",
    "problem": "Single-modality models can miss complementary signals in speech, gait and handwriting.",
    "challenge": "Combine three distinct feature representations while preserving the ability to inspect which inputs influenced a prediction.",
    "features": [
      "Speech: log-Mel spectrograms, EfficientNet-B0 and Grad-CAM.",
      "Gait: temporal convolutions, autoencoder embeddings, SHAP and Integrated Gradients.",
      "Handwriting: spiral images, ResNet50 and Grad-CAM.",
      "Fusion: concatenate the modality features and classify with XGBoost. Use SHAP to inspect feature contributions.",
      "Dataset sources include MDVR-KCL speech, PhysioNet GAITPDB and Kaggle handwriting samples."
    ],
    "stack": "Python, PyTorch, TensorFlow, scikit-learn, XGBoost, OpenCV, SHAP, Grad-CAM",
    "metrics": [
      [
        "92%",
        "Fusion accuracy"
      ],
      [
        "0.95",
        "ROC AUC"
      ],
      [
        "0.96",
        "Average precision"
      ]
    ],
    "accuracy": [
      [
        "Speech (EfficientNet-B0)",
        "74%"
      ],
      [
        "Gait (TCN + autoencoder)",
        "90%"
      ],
      [
        "Handwriting (ResNet50)",
        "91%"
      ],
      [
        "Trimodal fusion (XGBoost)",
        "92%"
      ]
    ],
    "repository": "https://github.com/Vishal8500/Multimodal-Parkinson-Disease-Prediction-With-XAI",
    "publication": "https://www.frontiersin.org/journals/digital-health/articles/10.3389/fdgth.2026.1771281/full",
    "architecture": "https://github.com/Vishal8500/Multimodal-Parkinson-Disease-Prediction-With-XAI/blob/main/assets/Picture1.jpg"
  },
  {
    "slug": "somnolence-study-lamp",
    "title": "Somnolence & Emotion Detection Study Lamp",
    "category": "Computer Vision / Embedded Systems",
    "group": "Machine Learning",
    "description": "A webcam-based prototype that combines eye-closure tracking and facial expression classification with Arduino-controlled light and buzzer alerts.",
    "problem": "An attention aid for long study sessions needs to distinguish sustained eye closure from an ordinary blink.",
    "challenge": "Run facial landmark tracking continuously while limiting expression inference and connecting the desktop process to physical feedback.",
    "features": [
      "Dlib’s 68-point landmarks are used to calculate the Eye Aspect Ratio (EAR).",
      "A threshold below 0.23 for more than 35 consecutive frames triggers the alert.",
      "DeepFace classifies facial expressions every 15 frames to reduce CPU load.",
      "PySerial sends alert commands to an Arduino Uno, which drives the red LED and optional buzzer."
    ],
    "stack": "Python, OpenCV, Dlib, DeepFace, PySerial, Arduino Uno",
    "metrics": [],
    "repository": "https://github.com/Vishal8500/Somnolence-and-Emotion-Detecting-Study-Lamp"
  },
  {
    "slug": "emotion-aware-wallpaper-recommender",
    "title": "Emotion-Aware Wallpaper Recommender for Mood Enhancement",
    "category": "Computer Vision / Recommender Systems",
    "group": "Machine Learning",
    "description": "A webcam-based application that recommends wallpapers based on the facial expression category predicted by a model.",
    "problem": "A fixed wallpaper picker offers the same options regardless of the expression detected during a session.",
    "challenge": "Connect live webcam capture to expression inference and a recommendation step while supporting separately downloaded model files.",
    "features": [
      "Real-time webcam capture and image processing with OpenCV.",
      "Supports multiple expression categories and maps predictions to wallpaper recommendations.",
      "Supports a PyTorch ResNet50 model and an alternative Keras model. Model weights are stored separately from the repository."
    ],
    "stack": "Python, OpenCV, PyTorch, TensorFlow, Keras, NumPy",
    "metrics": [],
    "repository": "https://github.com/Vishal8500/Emotion-Aware-Wallpaper-Recommender-for-Mood-Enhancement"
  }
];
