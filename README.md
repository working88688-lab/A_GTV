# 打包

## pnpm release
```
   使用hash模式，nuxt generate 打包成纯SPA；
   如果想使用history模式，请自行更改nuxt.config.ts下的 router.options;
   同时需要后端配合调整nginx配置；
   打包完成后会在项目根目录下生成${package.json.name}.zip压缩文件；
   纯净包，移除console.log, 接口日志不打印;
```

## pnpm release:debug
```
  构建debug包，会保留console.log日志；保留接口日志；
```

## pnpm release:local
 ```
   构建debug包，并发布到本地的nginx静态目录（需自己安装nginx
   --outdir： 为本地nginx 静态目录地址 ;
   示例：--outdir=/Users/mac/Desktop/static;
   打包完成后会在/Users/mac/Desktop/static目录下生成${package.json.name}的文件夹
```
### 本地nginx参考配置
```nginx
server {
   listen       8080;
   server_name  localhost;
   gzip_vary on;
   gzip on;
   gzip_disable "msie6";
   gzip_types text/plain text/css application/json application/javascript application/x-javascript text/xml application/xml application/xml+rss text/javascript;
   gzip_proxied any;
   gzip_comp_level 6;
   root /Users/mac/Desktop/static/tang;
   location / {
    try_files $uri $uri/ index.html;
   }
   location ~* \.(?:js|css|png|jpg|jpeg|gif|ico|svg|woff2?|ttf|eot|otf|wasm)$ {
      expires 1y;
      add_header Cache-Control "public, immutable";
   }
   location ~* \.html$ {
      add_header Cache-Control "no-store, no-cache, must-revalidate, proxy-revalidate";
   }
}
```
