from flask import Flask, request, abort
from pathlib import Path
import sqlite3
from contextlib import closing
from model import metrics, predict

app = Flask(__name__, static_folder='dist', static_url_path='')
app.config.update(DB=Path(__file__).with_name('history.sqlite'), MAX_CONTENT_LENGTH=8192)

@app.get('/')
def index():
    return app.send_static_file('index.html')

@app.get('/api/models')
def models():
    return metrics

@app.post('/api/check')
def check():
    body = request.get_json()
    text = body.get('text') if isinstance(body,dict) else None
    if not isinstance(text,str) or not 3 <= len(text.strip()) <= 1000:
        return {'error':'Enter 3–1,000 characters.'},400
    result = predict(text)
    if not result:
        return {'error':'Try an English sentence about workload, rest or pressure.'},422
    return result

@app.route('/api/history', methods=['GET','POST','DELETE'])
def history():
    if request.headers.get('X-MindEase') != 'local':
        abort(403)
    with closing(sqlite3.connect(app.config['DB'])) as db, db:
        db.execute('CREATE TABLE IF NOT EXISTS log(id INTEGER PRIMARY KEY, label TEXT, stamp TEXT DEFAULT CURRENT_TIMESTAMP)')
        if request.method=='POST':
            body=request.get_json()
            label=body.get('label') if isinstance(body,dict) else None
            if label not in ('Low','Moderate','High','Mixed'):
                abort(400)
            db.execute('INSERT INTO log(label) VALUES (?)',(label,))
        elif request.method=='DELETE':
            db.execute('DELETE FROM log')
        return {'rows':db.execute('SELECT label,stamp FROM log ORDER BY id DESC').fetchall()}

if __name__=='__main__':
    app.run(host='127.0.0.1',port=5050)
