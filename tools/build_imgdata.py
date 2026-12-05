# Builds js/imgdata.js: small embedded copies of every memory photo so the 3D frames work even when the site is opened from a file (no web server).
import re,base64,io,sys
from PIL import Image
root=sys.argv[1] if len(sys.argv)>1 else '.'
src=open(root+'/js/content.js',encoding='utf8').read()
import glob,os
paths=sorted(p.replace(os.sep,'/') for p in glob.glob(root+'/assets/images/**/*.*',recursive=True) if re.search(r'\.(jpe?g|png|webp)$',p,re.I) and '/posters/' not in p)
paths=[p[len(root)+1:] for p in paths]
out=['window.IMGDATA={']
n=0
for p in paths:
    try: im=Image.open(root+'/'+p).convert('RGB')
    except Exception as e: continue
    im.thumbnail((900,900)); b=io.BytesIO(); im.save(b,'JPEG',quality=68,optimize=True)
    out.append('"%s":"data:image/jpeg;base64,%s",'%(p,base64.b64encode(b.getvalue()).decode())); n+=1
out.append('};')
open(root+'/js/imgdata.js','w').write('\n'.join(out)); print(n,'images')
