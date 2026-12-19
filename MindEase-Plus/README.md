# MindEase | Mental Stress Classification System

A local educational app that compares three machine learning models on English sentences. It illustrates how language classifiers work. It cannot measure someone's mental state, diagnose stress or guide care.

## Windows quick start

1. Install Python 3.12 (64-bit). Extract the full ZIP.
2. Double-click Start.bat. The first run needs internet access to install Python packages into a local virtual environment.
3. Keep the terminal open and visit http://127.0.0.1:5050 once Flask starts. Press Ctrl+C in the terminal to stop it.

## Try the demo

Select **Deadlines** on Check-in and click **Analyze text**. Compare the three votes, then try **Rest**. Save a label to see its count on History. Use Print / PDF and choose Save as PDF in your browser. Models shows accuracy and macro F1. Dictation requires a compatible browser and microphone permission.

## How the classifier works

The 66 fictional sentences in examples.txt are grouped by Low, Moderate and High language cues. Each group supplies 18 training examples and four held-out examples. Three scikit-learn pipelines use TF-IDF unigrams and bigrams with logistic regression, linear SVM and multinomial Naive Bayes. The majority determines the label. Three different votes produce Mixed.

The 12 evaluation examples share wording with the training set. Scores describe this exercise only. Negation, sarcasm, slang and unfamiliar wording can produce wrong results. There is no clinical validation.

## Privacy

Use fictional examples only. Flask processes text locally. Save label writes just the label and timestamp to history.sqlite. Anyone using the same installation can read that history. Clear history removes its rows. Browser dictation may send audio to an external provider. Keep this single-user demo on localhost.

## Development

The compiled React dashboard is included in dist. To run manually in an activated Python 3.12 environment, use

```sh
python -m pip install -r requirements.txt
python -m unittest
python app.py
```

After changing src.jsx or style.css, use Node.js 22.12+ and run `npm ci` followed by `npm run build`. Vite bundles React, Tailwind CSS, Lucide and Chart.js. Flask serves the dashboard and the API together. Static hosting alone cannot run the Python models.
