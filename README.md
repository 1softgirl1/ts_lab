# TypeScript Lab

Краткая инструкция по установке и запуску этого проекта на Windows (cmd.exe).


## Установка зависимостей
Откройте командную строку (cmd.exe) в корне проекта и выполните:

1. Установка npm:
```bash
npm install
```

2. Установка TypeScript и ts-node:
```bash
yarn add -D typescript ts-node
```

3. Создание файла конфигурации:

```bash
yarn tsc --init
```
Рекомендуемые параметры:
- `"target": "ES2020"`
- `"module": "CommonJS"`
- `"strict": true`
- `"rootDir": "src"`
- `"outDir": "dist"`

4. Запуск TS-файлов:

```bash
yarn ts-node src/task1.ts
```

5. Компиляция:

```bash
yarn tsc
node dist/task1.js
```

---



