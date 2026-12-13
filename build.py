from pathlib import Path
from zipfile import ZipFile, ZIP_DEFLATED
import json
src = Path('extension')
manifest = json.loads((src/'manifest.json').read_text())
assert manifest['manifest_version'] == 3
with ZipFile('privora.zip','w',ZIP_DEFLATED) as z:
    for p in src.iterdir():
        if p.is_file():
            z.write(p,p.name)
with ZipFile('privora.zip') as z:
    assert z.testzip() is None
    for p in manifest['content_scripts'][0]['js']+[manifest['action']['default_popup'],manifest['background']['service_worker']]:
        assert p in z.namelist()
