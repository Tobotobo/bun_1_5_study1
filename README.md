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


