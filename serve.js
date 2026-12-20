// 의존성 없는 정적 서버: node serve.js [port]  → http://127.0.0.1:5173
const http = require("http"), fs = require("fs"), path = require("path");
const root = __dirname, port = +process.argv[2] || 5173;
const types = {".html":"text/html; charset=utf-8",".js":"text/javascript; charset=utf-8",".css":"text/css; charset=utf-8",".json":"application/json; charset=utf-8",".md":"text/plain; charset=utf-8",".svg":"image/svg+xml",".png":"image/png"};
http.createServer((req,res)=>{
  let p = decodeURIComponent(req.url.split("?")[0]); if(p.endsWith("/")) p += "index.html";
  const f = path.normalize(path.join(root,p));
  if(!f.startsWith(root)){ res.writeHead(403); return res.end(); }
  fs.readFile(f,(e,d)=>{
    if(e){ res.writeHead(404); return res.end("not found"); }
    res.writeHead(200,{"Content-Type":types[path.extname(f)]||"application/octet-stream","Cache-Control":"no-store"});
    res.end(d);
  });
}).listen(port,"127.0.0.1",()=>console.log("serving "+root+" on http://127.0.0.1:"+port));
