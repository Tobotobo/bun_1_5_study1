# bun_1_5_study1

## 概要

* Bun 1.5 の compile を試す
* trim でどのくらい小さくなるか試す

Bun 1.5  
https://bun.com/blog/bun-v1.5  

## 詳細

### 環境

```sh
> bun --version
1.5.0
```

### `compile`

```sh
bun init
```

hello.ts
```ts
const name: string = process.argv[2] ?? "World";

console.log(`Hello, ${name}!`);
```

```sh
bun compile hello.ts --outfile hello.exe
```

```sh
> bun compile hello.ts --outfile hello.exe
  [152ms]  bundle  1 module
   [53ms]   check  3 lines
  [701ms] compile  hello.exe  75.4 MB
         build id  64498b1323eb305653621cbc2b8e10cd
> .\hello.exe
Hello, World!
> .\hello.exe aaa
Hello, aaa!
```

### `--trim`

```sh
bun compile --trim hello.ts --outfile hello2.exe
```

```sh
> bun compile --trim hello.ts --outfile hello2.exe
   [30ms]  bundle  1 module
    [9ms]   check  3 lines
  [225ms] compile  hello2.exe  37.9 MB  (37.0 MB trimmed)
         build id  2695b4d4a869dfa0880d5a43e734fffd
> ./hello2.exe
Hello, World!
> ./hello2.exe aaa
Hello, aaa!
```

### Bun.serve

```sh
bun compile --trim index.ts --outfile ./bin/index.exe
```

```sh
> bun compile --trim index.ts --outfile ./bin/index.exe
   [46ms]  bundle  2 modules
   [45ms]   check  10 lines
  [340ms] compile  ./bin/index.exe  66.8 MB  (9.4 MB trimmed)
         build id  0e4e25bc077c591581acec6731b6bd68
```

```sh
> ./bin/index.exe
http://127.0.0.1:3000/
```

![alt text](docs/images/2026-12-19T07-26-38-480Z.png)

### Counter

hono
```sh
bun add hono
```

htmx v4
```sh
curl.exe -fL "https://cdn.jsdelivr.net/npm/htmx.org@4.0.2/dist/htmx.min.js" -o ./counter/htmx.min.js
curl.exe -fL "https://raw.githubusercontent.com/bigskysoftware/htmx/v4.0.2/LICENSE" -o ./counter/htmx.LICENSE.txt
```

```sh
bun compile --trim ./counter/main.ts --asset ./counter/htmx.min.js --outfile ./bin/counter.exe
```

```sh
> bun compile --trim ./counter/main.ts --asset ./counter/htmx.min.js --outfile ./bin/counter.exe
   [51ms]  bundle  28 modules
   [46ms]   check  1,632 lines
  [372ms] compile  ./bin/counter.exe  67.2 MB  (9.4 MB trimmed)  3.5k lines/s
         build id  0ba3957b01449b9d8a67749a2fb7a991
             note  4 regular expressions in hono are compiled at run time (--explain lists them)
```

```sh
> ./bin/counter.exe
http://127.0.0.1:3000/
```

![alt text](docs/images/2026-12-19T07-27-54-805Z.png)