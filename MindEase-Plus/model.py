from pathlib import Path
from collections import Counter
from sklearn.pipeline import make_pipeline
from sklearn.feature_extraction.text import TfidfVectorizer
from sklearn.linear_model import LogisticRegression
from sklearn.svm import LinearSVC
from sklearn.naive_bayes import MultinomialNB
from sklearn.metrics import f1_score

labels = ['Low', 'Moderate', 'High']
train, test = [], []
for label, group in zip(labels, Path(__file__).with_name('examples.txt').read_text().strip().split('\n\n')):
    rows = [(line, label) for line in group.splitlines()]
    train.extend(rows[:-4])
    test.extend(rows[-4:])
X, y = zip(*train)
xt, yt = zip(*test)
models, metrics = {}, {}
for name, algo in [('Logistic regression', LogisticRegression()), ('Linear SVM', LinearSVC(random_state=42)), ('Naive Bayes', MultinomialNB())]:
    pipe = make_pipeline(TfidfVectorizer(ngram_range=(1,2), sublinear_tf=True), algo)
    models[name] = pipe.fit(X, y)
    metrics[name] = dict(accuracy=round(100*pipe.score(xt,yt),1),
                         f1=round(100*f1_score(yt,pipe.predict(xt),average='macro'),1))

def predict(text):
    vocab = next(iter(models.values()))[0]
    words = set(vocab.build_tokenizer()(text.lower())) & vocab.vocabulary_.keys()
    if not words - set('am the is it for in and my me to of at on an have are but with about feel feeling today this that very'.split()):
        return None
    votes = {name: str(model.predict([text])[0]) for name, model in models.items()}
    label, n = Counter(votes.values()).most_common(1)[0]
    return dict(label=label if n>1 else 'Mixed', votes=votes)
