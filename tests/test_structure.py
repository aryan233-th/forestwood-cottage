from pathlib import Path
import unittest

ROOT = Path(__file__).resolve().parents[1]

class StaticSiteChecks(unittest.TestCase):
    def test_required_files_exist(self):
        for name in ('index.html', 'style.css', 'script.js'):
            with self.subTest(name=name):
                self.assertTrue((ROOT / name).is_file())
                self.assertGreater((ROOT / name).stat().st_size, 0)

    def test_html_has_title(self):
        self.assertRegex((ROOT / 'index.html').read_text(encoding='utf-8').lower(), r'<title>\s*[^<]+</title>')

if __name__ == '__main__':
    unittest.main()
