# 🌿 MindEase – Mental Stress Classification System

MindEase is a machine learning-based web application designed to classify stress-related language patterns using Natural Language Processing (NLP) and supervised machine learning algorithms.

The application provides an interactive dashboard, text analysis, voice input, model comparison, prediction history, and graphical insights through a modern and responsive user interface.

## 🚀 Features

- Text-based stress classification
- Voice-to-text input
- Low, Moderate, and High classification
- Multiple machine learning model comparison
- Interactive analytics dashboard
- Prediction history management
- Graphical data visualization
- PDF report export
- Model accuracy and F1 score evaluation
- Interactive sample sentence comparison
- Dark and light mode
- Responsive user interface
- Frequently Asked Questions (FAQs)

## 🛠️ Technologies Used

| Technology | Purpose |
|------------|---------|
| React.js | Frontend development |
| Tailwind CSS | Responsive UI styling |
| JavaScript | Interactive functionality |
| Python | Backend and machine learning |
| Flask | REST API development |
| Scikit-learn | Machine learning algorithms |
| SQLite | Database management |
| Chart.js | Data visualization |
| TF-IDF | Text feature extraction |
| Vite | Frontend build tooling |

## 🤖 Machine Learning Algorithms

The system implements three supervised machine learning algorithms.

### 1. Logistic Regression
Classifies text using learned feature weights and class probabilities.

### 2. Support Vector Machine (SVM)
Identifies decision boundaries between different stress-related language categories.

### 3. Multinomial Naive Bayes
Uses probabilistic classification based on text feature distributions.

## 🧠 Working Methodology

1. The user enters text or provides voice input.
2. Voice input is converted into text.
3. Text is processed using TF-IDF vectorization.
4. The extracted features are passed to three trained machine learning models.
5. Each model generates an individual prediction.
6. Majority voting determines the final classification.
7. Results are displayed on the dashboard.
8. Users can save predictions or export reports.

## 📊 Classification Categories

| Category | Description |
|----------|-------------|
| 🟢 Low | Language associated with calmness and relaxation |
| 🟡 Moderate | Language associated with nervousness and manageable pressure |
| 🔴 High | Language associated with excessive pressure and feeling overwhelmed |
| 🟣 Mixed | All three models produce different predictions |

## 📈 Model Evaluation

The application evaluates machine learning models using the following metrics.

- Accuracy Score
- Macro F1 Score
- Individual Model Predictions
- Comparative Model Performance

The current implementation uses 66 synthetic English sentences, including 54 training samples and 12 testing samples.

## 📂 Project Structure

```text
MindEase/
│
├── app.py
├── model.py
├── test_app.py
├── examples.txt
├── requirements.txt
├── src.jsx
├── style.css
├── index.html
├── package.json
├── package-lock.json
├── vite.config.mjs
├── dist/
├── Start.bat
└── README.md
```

## ⚙️ Installation and Setup

### Prerequisites

- Python 3.12
- pip
- Node.js 22.12+ for frontend development
- Git
- Modern web browser

### Step 1: Clone the Repository

```bash
git clone https://github.com/Aiza-Malik-13/MindEase.git
cd MindEase
```

### Step 2: Create a Virtual Environment

```bash
python -m venv venv
```

### Step 3: Activate the Virtual Environment

Windows

```bash
venv\Scripts\activate
```

Linux / macOS

```bash
source venv/bin/activate
```

### Step 4: Install Dependencies

```bash
pip install -r requirements.txt
```

### Step 5: Run the Application

```bash
python app.py
```

### Step 6: Open in Browser

```text
http://127.0.0.1:5050
```

## 🖥️ Quick Start for Windows

Alternatively, double-click the `Start.bat` file to create the virtual environment, install the required dependencies and start the application.

## 🧪 Sample Inputs

### Low

> I feel calm and rested after a good night of sleep.

### Moderate

> I am a bit nervous about my exam but I can cope.

### High

> I feel overwhelmed by deadlines and cannot concentrate.

## 🔌 API Endpoints

| Method | Endpoint | Functionality |
|--------|----------|---------------|
| POST | `/api/check` | Classify input text |
| GET | `/api/models` | Retrieve model performance |
| GET | `/api/history` | Retrieve prediction history |
| POST | `/api/history` | Save prediction results |
| DELETE | `/api/history` | Clear prediction history |

## 🔒 Privacy and Data Management

- Local SQLite database storage
- Optional prediction history
- Input text is excluded from saved history
- Users can delete saved records
- Browser-based voice recognition may use external speech services

## 🎯 Project Objectives

- Implement practical machine learning techniques.
- Explore Natural Language Processing.
- Compare multiple classification algorithms.
- Integrate machine learning models with web applications.
- Develop an interactive and user-friendly dashboard.
- Demonstrate full-stack development skills.

## 🔮 Future Enhancements

- Large-scale real-world dataset integration
- Deep learning models including LSTM and BERT
- Urdu and multilingual text support
- User authentication and personalized dashboards
- Advanced model evaluation metrics
- Cloud database integration
- Mobile application development
- Explainable AI integration

## ⚠️ Disclaimer

MindEase is an educational machine learning project developed using a small synthetic dataset.

The application classifies language patterns and is not clinically validated. Its predictions should not be used for medical diagnosis, treatment decisions or professional mental health assessments.

## 👩‍💻 Author

**Aiza Qaisar**

Computer Science Student  
University of Gujrat

- GitHub: [Aiza-Malik-13](https://github.com/Aiza-Malik-13)

## ⭐ Support

If you find this project useful, consider giving it a star on GitHub.
