# python3 empaquetar.py salida.html: junta toda la app en un solo archivo, para mostrarla sin servidor.
import re,base64,sys,glob,os
b=lambda f,m: f'data:{m};base64,'+base64.b64encode(open(f,'rb').read()).decode()
js='\n'.join(re.sub(r'^export (?=const|function|async)','',re.sub(r"^import .*?;\n",'',open(f'js/{x}.js').read(),flags=re.M),flags=re.M) for x in('ingredientes','dibujos','recetas','creditos'))
app=re.sub(r"^import .*?;\n",'',open('js/app.js').read(),flags=re.M).replace('export const mirar','const mirar')
app=re.sub(r"const foto = .*",lambda m:"const foto = (r, chica) => FOTOS[`${r.f ?? r.id}${chica ? '-m' : ''}`];",app,count=1)
fotos='const FOTOS = {\n'+',\n'.join(f'"{os.path.basename(f)[:-5]}":"{b(f,"image/webp")}"' for f in sorted(glob.glob('img/platos/*.webp')))+'\n};\n'
css=re.sub(r'url\((fuentes/[^)]+)\)',lambda m:f'url({b(m[1],"font/woff2")})',open('estilo.css').read())
h=open('index.html').read()
h=re.sub(r'<link rel="(manifest|icon|apple-touch-icon)".*\n','',h).replace('<link rel="stylesheet" href="estilo.css">','<style>'+css+'</style>').replace('img/by-jaco.webp',b('img/by-jaco.webp','image/webp'))
h=h.replace('<script type="module" src="js/app.js"></script>','<script type="module">\n'+js+fotos+'{\n'+app+'\n}\n</script>')
open(sys.argv[1],'w').write(h);print(len(h)//1024,'KB')
