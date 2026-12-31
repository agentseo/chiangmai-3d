# chiangmai-3d — Чиангмай в браузере

Старый город со рвом, Нимман (Maya, One Nimman), река Пинг с мостами, вокзал и Central Festival. Границы — `tools/area.mjs`.
Правило проекта: **сначала реальные данные, генерация только там, где данных нет.**

## Сборка

```bash
npm run fetch    # скачать исходники в raw/ и data/ (долго, сотни МБ)
npm run names    # названия и статьи Википедии на en/th/ru -> raw/wikinames.json
npm run roads    # проверка дорог в готовых данных: стыки, уклоны, вода без моста, запас высоты
npm run data     # raw/ и data/ -> web/city.bin + предсобранные web/data.bin, web/gmask.png, web/tex/sky.webp, web/models/chiangman.glb (tools/bake.mjs)
npm run build    # src/ -> web/app.js (+ ленивый чанк GLB и web/worker.js)
npm run serve    # http://127.0.0.1:8790
npm run shots    # контрольные кадры в shots/ (WSL и Edge на Windows)
node tools/refs.mjs имя "Категория" 6   # лист открытых фото с Wikimedia Commons для сверки -> raw/refs/
npm run check    # четыре части, не больше трёх браузеров сразу: control, lang, city, roads (WSL и Edge на Windows); одна часть: node tools/ui.mjs lang
node tools/perf.mjs [папка] [1]  # загрузка, кадры и профиль; сравнивать только при одинаковой нагрузке машины
```

Каждый скрипт, который запускает msedge.exe, начинается с `import './guard.cjs'` (из bash — `node tools/edge.cjs <аргументы>`), профиль называется `cm3d-…`. Сторож закроет браузер при любом обрыве, даже SIGKILL, и через `CM_LIFE` секунд (600). Долгому прогону задать больше. Прогоны с браузером без нужды не запускать параллельно.

- `tools/` — выгрузка и упаковка данных, `src/` — рендер (Three.js), `web/` — готовая статика.
- `raw/` и `data/` — скачанные исходники, в git не кладём.
- `npm run fetch` не скачивает `raw/overture-index.parquet`, `raw/wikidata.json` и `raw/dem/`: они уже лежат в `raw/`, не удалять.
- Целиком с нуля `npm run fetch` не прогонялся; по частям скрипты работали.
- Расширение района: новые полосы (`PARTS` в `tools/area.mjs`) качаются отдельно: `node tools/osmapi.mjs`, `node tools/overture.mjs`, `node tools/rasters.mjs heights e` (и `n`, и `color`), `node tools/canopy.mjs n`, затем `node tools/canopy.mjs`, `node tools/wikidata.mjs`, `npm run names`.
- Дороги: `tools/roads.mjs` режет улицы на куски и считает высоты; строка улицы в данных `[класс, ширина дм, вид, имя, точки, одностороннее, полос, высоты дм | 0]`, виды: 0 земля, 1 низкий мост, 2 мост через Пинг, 3 эстакада, 4 пешеходный переход, 5 тоннель. Высоту в точке спрашивать у `src/level.js` (`floor`, `deck`, `roof`), мосты рисует `src/bridges.js`.
- Скорость: упираемся в число треугольников, число вызовов отрисовки и время старта.
  - Предсборка (`tools/bake.mjs`, вызывается из `tools/pack.mjs`): бинарный `web/data.bin` (типизированные массивы + предрасчёт флага `hipFail`), готовая маска земли `web/gmask.png`, сжатая верхняя полусфера неба `web/tex/sky.webp` (sRGB×6) и предсрезанный в 1 сетку `web/models/chiangman.glb` (meshopt, грузится лениво через `src/scan-loader.js`).
  - Воркер (`src/worker-geo.js` -> `web/worker.js`): строит 750 м чанки домов (ближний LOD0 + дальний LOD1 OBB, атрибуты `Int8`/`Uint8`/`Float16`), 1400 м чанки дорог и фоновые mip-уровни карты города на `OffscreenCanvas`.
  - Главный поток: плоские типизированные сетки столкновений и улиц (`src/fast-data.js`), постобъединение `templeFar` и порционный прогрев шейдеров/VBO (`src/opt-scene.js`), ячеистый `lod()` с отсечением по пирамиде камеры и `swapLod()` (`src/util.js`).
  - Мелкая резьба храмов строится порциями рядом с камерой и выгружается дальше 650 м (`src/temples.js`, `update`); сетки с `userData.core` вдали рисуют только крупное (`thin` в `src/util.js`); буферы, которые переписываются в кадре, помечать `live`; мини-карта берёт готовые уменьшенные копии (`tiers` в `src/map.js`), большую картину города в кадре не сжимать.
- Погода `src/weather.js` (клавиша 4, `?weather=rain`), торговые центры `src/malls.js`. Общие для шейдеров `wet` и `rain` лежат в `U` (`src/util.js`).
- Храмы вблизи и издали — разные сетки (`near` в `src/temples.js`): подробная резьба дальше 420 м не рисуется.
- Движение `src/traffic/`: `net.js` сеть и правила проезда, `routes.js` зоны и пути, `sim.js` шаг модели и место кузова, `engine.js` вход (в браузере поток `web/traffic.js`, в проверках тот же расчёт на месте), `worker.js` поток. `traffic()` в `src/life.js` только рисует. Машин в час пик `RUSH` в `src/traffic/engine.js`. Проверки: `node tools/traffic.mjs`, `node tools/probe.mjs`, `node tools/cross.mjs`, `node tools/drive.mjs 30 4 6000`.
- Места `src/places.js`: парковки байков и машин, корты, навесы, заправки, остановки, фонтаны. Где они — `lots` и `furn` в данных (виды в `LOT`); дом класса `roof` становится навесом на столбах. Новое ставим только туда, где `free()`: не на улице и не в доме.
- Прохожих мало намеренно: их число рядом с камерой зависит от числа заведений вокруг (`crowd` в `src/life.js`).
- Управление `src/controls.js` (мышь как в шутере, WASD, F пешком/полёт), карта `src/map.js` (мини и полная по Tab).
- Языки: ไทย, English, русский. Все тексты интерфейса в `src/i18n.js`, порядок строк `[en, th, ru]`; длинный текст «Источники» в `web/index.html` тремя блоками. Новый текст добавлять сразу на трёх. Имена мест в данных: `places[1]` тайское, `[5]` статьи `[en, th, ru]`, `[6]` русское; улицы `names` = `[en, th]`.
- Координаты: метры от центра Старого города (98.9870, 18.7883), `x` — восток, `z` — юг, `y` — вверх.

## Откуда данные

Полный список с лицензиями — `SOURCES.md`. Новый источник без открытой лицензии не добавлять.
Модели Sketchfab берём только из открытого архива Objaverse и только с лицензиями CC BY / CC0,
автора указываем на странице.

## Границы

- Правила, пути и адреса, которые касаются только машины владельца, — в `AGENTS.local.md` (в репозиторий не входит). Прочитать перед работой.
- Деплой, публикация репозитория, платные сервисы — после «да» владельца.
- Облик подписанных мест сделан по фото из их статей в Википедии (`node tools/wiki.mjs` кладёт их в `raw/refs/wiki`). Храмы: таблица `src/looks.js` (цвета, резьба, второй этаж, вид чеди), виды чеди `src/stupas.js`. Музеи, церкви, мечети, вокзал, памятники: `src/landmarks.js`; дома, которые они заменяют, перечислены в `MARKS` в `tools/pack.mjs`; препятствия считаются из самих моделей (`solidsOf`).
- Находки (13 сценок): тексты `src/tales.js`, сцены `src/legends.js`, музыка синтезируется в `src/tunes.js`; источники в `MEMES.md`. Проверка: `node tools/ui.mjs finds`. Если рядом идёт такая же проверка из другой копии, задайте `CM_PORT=60`.
- Высоты дорог (`yd`) в `src/fast-data.js` — обычные массивы: деление на 10 в `Int16Array` обрезает высоту. Проверка, что отсечение не прячет видимое, — в `tools/ui.mjs city`.
- Браузер в проверках открывать только через `noLock` (`tools/nolock.mjs`): скрытый Edge иначе запирает настоящую мышь владельца. Проверки с настоящим захватом — только с его согласия.
- Новое место «как на фото»: сначала найти фото и сверить контур со спутником (`tools/reconcile.mjs`), потом ставить сценку или вывеску. Квартал целиком — `SITES` в `tools/pack.mjs` и модель в `src/landmarks.js`.
- Ссылка на место: `?at=x,y,z,yaw,pitch&mode=walk&hour=20&weather=fog&place=<en>` или `?find=<id находки>&hour=20`. Собирает и читает её `src/main.js` (`link`, `openLink`).

## Публикация

- Vercel, проект `chiangmai-3d`: https://chiangmai-3d.vercel.app, поддомен `chiangmai.lapinalex.ru` (DNS в Cloudflare).
- Выкладка только после «да» владельца: `vercel deploy --cwd web --project chiangmai-3d --prod --yes --scope <команда>`. Без `--project` CLI по имени папки может попасть в чужой проект `web`.
- После выкладки: `CM_TEMP=… node tools/live.mjs <адрес> [снимок.jpg]`.
- Телефон: `src/touch.js` — джойстик под пальцем слева, взгляд справа, кнопки высоты и «Пешком / Полёт», двойное касание летит в точку. Проверка: `node tools/touch.mjs`. Открытые панели и кнопки вместе — не больше 12 % экрана (`tools/night.mjs`).
- Экскурсии: состав, порядок и кадры — `src/walks-list.js`, рассказы — `web/stories.json` (только факты из `web/facts.json`), пути по улицам — `web/walks.json`. Поменял список или дороги: `node tools/walks.mjs && node tools/walks-check.mjs`, потом `CM_TEMP=… node tools/walks-ui.mjs [адрес] [часть] [all]` (части идут по три сразу). План и решения: `docs/walks-plan.md`.
- Прохожие ближе 40 м — `src/folk.js`: восемь одетых моделей, шаг из текстуры с костями, не больше 24 сразу (на телефоне 10); дальше, на слабой машине и без `web/people.bin` остаются простые фигуры из `src/life.js`. В дождь левая рука берётся из запасных костей 22–24 и держит зонт. Проверка: `node tools/folk.mjs data` и `CM_TEMP=… node tools/folk.mjs page`.
- Ночь, фонари, карточки, Новый год и телефон: `CM_TEMP=… node tools/night.mjs [адрес]`.
- Доска записок у ворот Тхапхэ: сервер `web/api/board.mjs` (функция Vercel, база Upstash Redis `chiangmai-board`), щит и окно `src/board.js`. Проверки: `node tools/board.mjs` (без сети) и `node tools/ui.mjs board`. Локально записки живут в памяти `tools/serve.mjs`, пароль `local`. Имена переменных на сервере: `KV_REST_API_URL`, `KV_REST_API_TOKEN`, `BOARD_KEY` (пароль хозяина). Удалять записки: открыть сайт с `?boardkey`. Полный адрес посетителя не хранить.
- Двери 7-Eleven — `src/seven.js`, фонтаны — `src/fountains.js` и таблица `FOUNTAINS` в `tools/street.mjs`, отражения — `src/mirror.js`, мягкие тени — `src/contact.js`. Проверка: `node tools/ui.mjs shops`.
