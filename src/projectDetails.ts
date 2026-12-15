export interface ProjectScreenshot {
  // Path relative to public/, for example projects/sentinel-network/confusion-matrix.png.
  src: string;
  alt: string;
  caption: string;
}

export interface ProjectEvidence {
  repositoryUrl: string;
  demoUrl: string;
  screenshots: ProjectScreenshot[];
  challenge: string;
  outcome: string;
  evaluationNote?: string;
  sections?: { title: string; items: string[] }[];
  // Add measured values only with the dataset/split or other evaluation context.
  metrics: { label: string; value: string; context: string }[];
}

export const projectDetails: Record<string, ProjectEvidence> = {
  "PhishGuard LLM": {
    repositoryUrl: "https://github.com/nouha120/PhishGuard-LLM.git",
    demoUrl: "",
    screenshots: [],
    challenge: "Detect phishing and spam while minimizing false positives, making predictions understandable and reducing the risk of prompt injection when an LLM analyzes untrusted email content.",
    outcome: "I evaluated Linear SVM and DistilBERT on 12,284 test emails. TF-IDF with Linear SVM achieved 99.26% accuracy. The completed system combines NLP, machine learning and explainable AI with a local LLM.",
    metrics: [
      { label: "Accuracy", value: "99.26%", context: "12,284 test emails" },
      { label: "Precision", value: "99.20%", context: "12,284 test emails" },
      { label: "Recall", value: "99.37%", context: "12,284 test emails" },
      { label: "F1 Score", value: "99.29%", context: "12,284 test emails" },
      { label: "False Positive Rate", value: "0.87%", context: "12,284 test emails" },
      { label: "Emails in Dataset", value: "81,888", context: "Full dataset" },
      { label: "Inference per Email", value: "0.46 ms", context: "Inference time" },
    ],
  },
  "SentinelAI — Network Intrusion Detection": {
    repositoryUrl: "https://github.com/nouha120/SentinelAI",
    demoUrl: "",
    screenshots: [
      { src: "projects/image3.png", alt: "Confusion matrix at decision threshold 0.10", caption: "Confusion matrix at threshold 0.10: 8,775 true negatives, 936 false positives, 1,808 false negatives and 11,025 true positives." },
      { src: "projects/image2.png", alt: "Random Forest ROC curve on the official test set", caption: "Official test set: the Random Forest ROC curve reports an AUC of 0.96." },
      { src: "projects/image1.png", alt: "Feature importance chart for the intrusion detection model", caption: "Feature importance: source bytes and destination bytes are the two highest-ranked variables in this figure." },
      { src: "projects/image4.png", alt: "Validation precision, recall and false-positive rate across decision thresholds", caption: "Validation threshold trade-off. These validation curves are separate from the official test-set results." },
    ],
    challenge: "Handling class imbalance and choosing a detection threshold while comparing Logistic Regression and Random Forest.",
    outcome: "Offline NSL-KDD classification with Random Forest and Logistic Regression pipelines. Uploaded evaluation figures include official test-set ROC and confusion-matrix results, feature importance and validation threshold comparisons. This is not a real-time production detector.",
    metrics: [{ label: "ROC AUC", value: "0.96", context: "Random Forest · official test set · reported in the uploaded ROC figure" }],
  },
  "SentinelAI — Hybrid AI-Based Network Intrusion Detection and Cross-Dataset Evaluation": {
  repositoryUrl: "https://github.com/nouha120/SentinelAI-Hybrid-IDS",
  demoUrl: "",
  screenshots: [],
  evaluationNote:
    "Selected CIC-IDS2018 files were evaluated using a separate 77-feature XGBoost model. Attack recall reached 33.69% on DoS1 traffic and 0.10% on brute-force traffic, revealing substantial external generalization limitations. Independent internal benchmarking and consistent model comparisons remain under review.",
  challenge:
    "Evaluate supervised classification, deep learning and anomaly detection for network intrusion detection, while addressing class imbalance, data-quality issues, feature compatibility and reliable evaluation across datasets.",
  outcome:
    "Developed an offline research prototype with model experiments, an experimental Isolation Forest hybrid detection framework and an interactive Streamlit dashboard supporting CSV and Parquet files. External testing exposed significant missed-attack rates, motivating further investigation into preprocessing compatibility and cross-dataset generalization. Real-time monitoring and automated responses remain future work.",
  sections: [
    {
      title: "Implemented contributions",
      items: [
        "Exploratory analysis and preprocessing of CIC-IDS2017 network-flow data.",
        "Detailed data-quality auditing, including negative-value analysis and class-imbalance assessment.",
        "Random Forest and XGBoost classification experiments, alongside CNN, LSTM and CNN-LSTM implementations.",
        "Isolation Forest anomaly detection and experimental hybrid decision policies.",
        "A Streamlit dashboard for offline inference, traffic exploration, label-based evaluation and result export.",
        "CSV and Parquet support with separate 78-feature and 77-feature model profiles.",
        "Feature-name alignment and documented attack-label mappings for external evaluation.",
        "External XGBoost evaluation on selected CIC-IDS2018 DoS and brute-force files.",
      ],
    },
    {
      title: "Ongoing research",
      items: [
        "Verifying the original held-out splits and documenting evaluation provenance.",
        "Consolidating model comparisons using consistent splits and metrics.",
        "Analysing missed attacks and false alarms across attack families.",
        "Investigating feature compatibility and performance degradation on external data.",
      ],
    },
    {
      title: "Future directions",
      items: [
        "Explainable AI for interpreting model predictions.",
        "Broader external validation and improved cross-dataset generalization.",
        "Evaluation of hybrid detection against the supervised baseline.",
        "Streaming ingestion, API integration and live network-flow monitoring.",
        "Adaptive detection and controlled evaluation of automated responses.",
      ],
    },
  ],
  metrics: [],
},
};
