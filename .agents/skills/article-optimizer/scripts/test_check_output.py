import json,tempfile,unittest
from pathlib import Path
from check_output import check,WEIGHTS,FORMAT
class Tests(unittest.TestCase):
 def setUp(self):
  self.tmp=tempfile.TemporaryDirectory();self.p=Path(self.tmp.name)
  for n in ('optimized.md','review.md'):(self.p/n).write_text('# Test')
  self.d=dict(version='2.0',mode='deep',genre='analysis',status='PASS',content_status='PASS',dimensions=self.dims(WEIGHTS),before_total=50,after_total=75,gates=[dict(id=f'G{i}',status='PASS',reason='test') for i in range(1,12)],unresolved_issues=[],external_fact_check_performed=False)
 def dims(self,weights):return [dict(id=k,weight=w,before=2 if w else None,after=3 if w else None,reason='test') for k,w in weights.items()]
 def tearDown(self):self.tmp.cleanup()
 def run_check(self):
  (self.p/'evaluation.json').write_text(json.dumps(self.d));return check(self.p)
 def block(self):
  self.d.update(status='BLOCKED',content_status='BLOCKED',dimensions=[],before_total=None,after_total=None,unresolved_issues=['missing evidence']);self.d['gates'][-1]['status']='FAIL';(self.p/'optimized.md').unlink()
 def test_valid(self):self.assertEqual(self.run_check(),[])
 def test_total(self):self.d['after_total']=99;self.assertTrue(self.run_check())
 def test_gate(self):self.d['gates'][0]['status']='FAIL';self.assertTrue(self.run_check())
 def test_missing_gate(self):self.d['gates'].pop();self.assertTrue(self.run_check())
 def test_na(self):self.d['dimensions'][0].update(before=None,after=None);self.assertEqual(self.run_check(),[])
 def test_missing_article(self):(self.p/'optimized.md').unlink();self.assertTrue(self.run_check())
 def test_blocked(self):self.block();self.assertEqual(self.run_check(),[])
 def test_blocked_article(self):self.block();(self.p/'optimized.md').write_text('bad');self.assertTrue(self.run_check())
 def test_formatting(self):self.d.update(mode='formatting',dimensions=self.dims(FORMAT));self.assertEqual(self.run_check(),[])
 def test_formatting_blocked(self):self.d.update(mode='formatting',dimensions=self.dims(FORMAT),content_status='BLOCKED',status='FAIL',unresolved_issues=['missing evidence']);self.d['gates'][-1]['status']='FAIL';self.assertEqual(self.run_check(),[])
 def test_wrong_weights(self):self.d['mode']='formatting';self.assertTrue(self.run_check())
 def test_nan(self):self.d['after_total']=float('nan');self.assertTrue(self.run_check())
 def test_whitespace_article(self):
  (self.p / 'optimized.md').write_text(' \n')
  self.assertIn('Empty file: optimized.md', self.run_check())

 def test_invalid_utf8_review(self):
  (self.p / 'review.md').write_bytes(bytes([255]))
  self.assertTrue(self.run_check())

 def test_oversized_total(self):
  self.d['after_total'] = 10 ** 1000
  self.assertIn('after_total must be 75.0', self.run_check())

if __name__=='__main__':unittest.main()
