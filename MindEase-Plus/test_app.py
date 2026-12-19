from app import app
import unittest
import tempfile

class TestDemo(unittest.TestCase):
    def setUp(self):
        folder = tempfile.TemporaryDirectory()
        self.addCleanup(folder.cleanup)
        app.config.update(TESTING=True, DB=folder.name+'/demo.sqlite')
        self.c=app.test_client()

    def test_examples(self):
        for text,label in [('I feel calm and rested after a good night of sleep.','Low'),('I am a bit nervous about my exam but I can cope.','Moderate'),('I feel overwhelmed by deadlines and cannot concentrate.','High')]:
            r=self.c.post('/api/check',json={'text':text})
            self.assertEqual(r.json['label'],label)
            self.assertEqual(len(r.json['votes']),3)

    def test_validation(self):
        for text in ['',123,'a'*1001]:
            self.assertEqual(self.c.post('/api/check',json={'text':text}).status_code,400)
        self.assertEqual(self.c.post('/api/check',json={'text':'xyzxyz'}).status_code,422)

    def test_history(self):
        url='/api/history'
        h={'X-MindEase':'local'}
        self.assertEqual(self.c.get(url).status_code,403)
        self.c.post('/api/check',json={'text':'I feel calm'})
        self.assertEqual(self.c.get(url,headers=h).json['rows'],[])
        self.c.post(url,headers=h,json={'label':'Low'})
        self.assertEqual(self.c.get(url,headers=h).json['rows'][0][0],'Low')
        self.assertEqual(self.c.delete(url,headers=h).json['rows'],[])

    def test_assets(self):
        with self.c.get('/') as page:
            self.assertEqual(page.status_code,200)
        self.assertEqual(len(self.c.get('/api/models').json),3)
