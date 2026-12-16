import {readFileSync as read,writeFileSync as write,readdirSync} from 'node:fs'
let html=read('dist/index.html','utf8')
const types={jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',woff2:'font/woff2',woff:'font/woff'}
function data(path){return 'data:'+types[path.split('.').pop()]+';base64,'+read('dist'+path).toString('base64')}
const css=read('dist'+html.match(/href="([^"]+css)"/)[1],'utf8').replace(/url\(["']?(\/[^)"']+)["']?\)/g,(_,path)=>'url('+data(path)+')')
let script=read('dist'+html.match(/src="([^"]+js)"/)[1],'utf8')
const images=Object.fromEntries(readdirSync('dist').filter(n=>/\.(jpg|png)$/.test(n)).map(n=>['/'+n,data('/'+n)]))
script=script.replace(/src:(`\/`\+[^,]+?\+`\.jpg`|`\/\w+\.(?:jpg|png)`)/g,'src:offlineImages[$1]')
html=html.replace(/<link rel="preload".*>/g,'').replace(/<link rel="stylesheet".*>/,()=>'<style>'+css+'</style>').replace(/<script .*<\/script>/,()=>'<script type="module">const offlineImages='+JSON.stringify(images)+';'+script.replaceAll('</script','<\\/script')+'</script>')
write('Shanen-Invitation.html',html+'\n<!-- '+['pinyon','cormorant'].map(n=>read('dist/'+n+'-license.txt','utf8')).join('\n')+' -->')
