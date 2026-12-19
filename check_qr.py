# Linux, Python 3, Node.js and libzbar.so.0. Render each sample and independently decode its pixels.
from ctypes import *
import json,subprocess
z=CDLL('libzbar.so.0')
def fn(name,res,*args):
 f=getattr(z,'zbar_'+name);f.restype=res;f.argtypes=args;return f
p=c_void_p
make=fn('image_create',p);sc=fn('image_scanner_create',p)()
from pathlib import Path
html=Path(__file__).with_name('index.html').read_text(encoding='utf-8')
js=html.split('<script id="core">')[1].split('</script>')[0]+"""for(const c of samples)console.log(JSON.stringify([contact(c),qr(contact(c)),c.code]))"""
for raw in subprocess.check_output(['node','-e',js]).decode().splitlines():
 text,m,code=json.loads(raw)
 pixels=bytes(0 if 4<=i<61 and 4<=j<61 and m[i-4][j-4] else 255 for ii in range(390) for jj in range(390) for i,j in [(ii//6,jj//6)])
 im=make();fn('image_set_format',None,p,c_ulong)(im,int.from_bytes(b'Y800','little'));fn('image_set_size',None,p,c_uint,c_uint)(im,390,390);fn('image_set_data',None,p,p,c_ulong,p)(im,pixels,len(pixels),None)
 n=fn('scan_image',c_int,p,p)(sc,im);assert n>0,n
 sym=fn('image_first_symbol',p,p)(im);data=fn('symbol_get_data',c_char_p,p)(sym).decode()
 assert data==text,(data,text)
 print('Verified',code,len(text.encode()),'contact bytes')
 fn('image_destroy',None,p)(im)
fn('image_scanner_destroy',None,p)(sc)
