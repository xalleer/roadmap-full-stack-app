# Фаза 0 — Основи CS та середовище розробника

🎯 **Мета фази**
Побудувати міцний фундамент: розуміти як комп'ютер виконує код, впевнено працювати з терміналом та Git, читати та оцінювати складність алгоритмів. Без цього фундаменту все далі буде "магією".

🗂️ **Наскрізний проєкт фази — CLI Task Manager**
Протягом фази ти будуєш консольний менеджер задач на чистому JavaScript (Node.js). Він зберігає задачі у JSON-файлі, має команди `add`, `list`, `done`, `remove`. Проєкт росте з кожним модулем — спочатку прості масиви, потім структури даних, потім пошук та сортування. В кінці фази — це робочий CLI-інструмент з тестами.

---

### Модуль 0.1 — Linux та Terminal

**Навіщо це потрібно**
Більшість серверів — Linux. Якщо ти не можеш впевнено рухатись у терміналі, ти залежиш від GUI і втрачаєш контроль над своїм середовищем. Це базова гігієна розробника.

**Що конкретно вивчити**

**Навігація та файлова система**
- `pwd`, `cd`, `ls -la`, `mkdir -p`, `rm -rf`, `cp -r`, `mv` — не просто знати, а виконувати автоматично
- Структура Linux: `/`, `/home`, `/etc`, `/var/log`, `/usr/bin` — знати що де лежить і чому
- Абсолютні та відносні шляхи, `~` (home), `.` (поточна), `..` (батьківська)
- `find . -name "*.js"` — пошук файлів за патерном
- `cat`, `less`, `head -n 20`, `tail -f` — читання файлів (особливо `tail -f` для логів у реальному часі)

**Текстова обробка**
- `grep -r "pattern" ./src` — пошук тексту рекурсивно в директорії
- `grep -n "error" app.log` — пошук з номером рядка
- `grep -v "debug"` — виключити рядки що містять "debug"
- Pipes `|`: `cat file.log | grep "ERROR" | tail -n 50` — з'єднати команди
- `wc -l` — порахувати рядки, `sort`, `uniq -c` — сортування та унікальні значення
- `sed 's/old/new/g' file.txt` — базова заміна тексту
- `awk '{print $1}' file.txt` — виводити перше поле кожного рядка

**Права доступу та процеси**
- `chmod 755 script.sh`, `chmod +x` — зробити виконуваним
- `chown user:group file` — змінити власника
- Числова система: 7=rwx, 6=rw-, 5=r-x, 4=r--. Знати напам'ять `644` (файли) та `755` (директорії)
- `ps aux | grep node` — знайти процес Node.js
- `kill -9 PID` — примусово завершити процес
- `lsof -i :3000` — хто займає порт 3000
- `top` та `htop` — моніторинг процесів у реальному часі

**SSH та автоматизація**
- `ssh-keygen -t ed25519` — генерація ключа (ed25519 кращий за rsa)
- `ssh-copy-id user@server` — скопіювати публічний ключ на сервер
- `scp file.txt user@server:/path/` — скопіювати файл на сервер
- `~/.ssh/config` — налаштування аліасів для хостів
- Environment variables: `export NODE_ENV=production`, читати через `$NODE_ENV`
- `~/.bashrc` vs `~/.zshrc` — різниця та коли що використовувати
- Cron syntax: `0 2 * * *` (щодня о 2:00), `*/5 * * * *` (кожні 5 хвилин)
- `crontab -e` — редагувати, `crontab -l` — переглянути

**Shell scripting basics**
- Shebang: `#!/bin/bash`
- Змінні: `NAME="World"`, `echo "Hello, $NAME"`
- `if [ -f "file.txt" ]; then ... fi` — умови
- `for file in *.log; do ... done` — цикли
- `$?` — код виходу попередньої команди (0 = успіх)
- `set -e` — зупинити скрипт при першій помилці (важлива практика)

**Практичне завдання**
Написати bash-скрипт `backup.sh` який:
1. Приймає аргумент — директорію для бекапу (`$1`)
2. Перевіряє що директорія існує (`if [ ! -d "$1" ]`)
3. Архівує її в `backup_YYYY-MM-DD.tar.gz` з датою в назві
4. Виводить розмір архіву
5. Додати в crontab — запускати кожну ніч о 00:00
Підключитись до будь-якого VPS (DigitalOcean/Hetzner дають $5-10/місяць) через SSH і запустити скрипт там.

---

### Модуль 0.2 — Git глибоко

**Навіщо це потрібно**
Git — це машина часу для коду. Але більшість розробників використовують тільки `add`, `commit`, `push`. Глибоке знання Git рятує від втрати коду, дозволяє чисту історію і ефективну роботу в команді.

**Що конкретно вивчити**

**Внутрішня будова Git**
- Git зберігає snapshots, не diff — кожен коміт це повний стан файлів
- Об'єкти Git: blob (вміст файлу), tree (директорія), commit, tag
- `git cat-file -t <hash>` та `git cat-file -p <hash>` — подивитись на об'єкти зсередини
- HEAD, branches — це просто вказівники (файли з hash коміту)
- `.git/` директорія — вивчити її структуру

**Стратегії злиття**
- `git merge` — зберігає повну історію, створює merge commit
- `git rebase` — переписує коміти поверх іншої гілки, лінійна історія
- Коли merge: публічні гілки, збереження контексту, `main ← feature`
- Коли rebase: локальні гілки перед PR, щоб оновити feature від main
- **Залізне правило**: ніколи не робити rebase на публічних гілках (які пушнуті і хтось ще тягне)
- `git merge --no-ff` — завжди створювати merge commit навіть для fast-forward

**Робота з історією**
- `git log --oneline --graph --all` — візуальна історія
- `git rebase -i HEAD~3` — interactive rebase: squash, fixup, reorder, reword
  - `squash` — об'єднати з попереднім, зберегти повідомлення
  - `fixup` — об'єднати, викинути повідомлення
  - `reword` — тільки змінити повідомлення
- `git cherry-pick <hash>` — взяти конкретний коміт з іншої гілки
- `git stash push -m "wip: form validation"` — зберегти незакінчену роботу
- `git stash list`, `git stash pop`, `git stash apply stash@{1}`
- `git bisect start` → `git bisect bad` → `git bisect good <hash>` → бінарний пошук баг-коміту

**Вирішення конфліктів**
- Конфліктні маркери: `<<<<<<<`, `=======`, `>>>>>>>` — що кожен означає
- `git mergetool` або VS Code conflict resolution
- `git checkout --ours file.txt` / `git checkout --theirs file.txt` — взяти повністю одну версію
- `git log --merge` — показати коміти які спричинили конфлікт
- Завжди тестувати після вирішення конфліктів

**Git Hooks та автоматизація**
- `.git/hooks/pre-commit` — виконується перед кожним комітом
- Husky: `npm i -D husky`, `npx husky init` — автоматизує хуки через package.json
- `lint-staged` — запускати лінтер тільки на staged файлах (не на всьому проєкті)
- `commit-msg` хук — валідація формату повідомлення (Conventional Commits)
- Conventional Commits формат: `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `chore:`

**Workflows**
- Git Flow: `main` → `develop` → `feature/*`, `release/*`, `hotfix/*` — для версіонованих продуктів
- Trunk-Based Development: всі комітять у `main`, feature flags замість гілок — для CI/CD
- GitHub Flow: `main` + short-lived feature branches + PR — золота середина
- Monorepo: Nx або Turborepo — чому один репозиторій для кількох пакетів

**Практичне завдання**
1. Взяти будь-який свій репозиторій з 10+ комітами, зробити `git rebase -i` і об'єднати дрібні коміти в один осмислений
2. Налаштувати Husky + lint-staged на CLI Task Manager проєкті: pre-commit хук запускає `eslint --fix` на змінених `.js` файлах

---

### Модуль 0.3 — Big O та алгоритмічне мислення

**Навіщо це потрібно**
Код що працює — добре. Код що працює швидко на мільйонах записів — потрібен у реальній роботі. Big O дає мову для оцінки і порівняння алгоритмів без запуску.

**Що конкретно вивчити**

**Нотація та складності**
- O(1) — константна: `arr[0]`, пошук в hash map, `Math.random()`
- O(log n) — логарифмічна: бінарний пошук, операції в BST
- O(n) — лінійна: один цикл, пошук в масиві
- O(n log n) — лінейно-логарифмічна: Merge Sort, Quick Sort (середній випадок)
- O(n²) — квадратична: вкладені цикли, Bubble Sort
- O(2ⁿ) — експоненційна: рекурсивний Fibonacci без мемоізації
- O(n!) — факторіальна: перебір всіх перестановок

**Як аналізувати код**
- Один цикл від 0 до n → O(n)
- Два послідовних цикли → O(n) (не O(2n), константи відкидаємо)
- Вкладені цикли → O(n²)
- Цикл де `i` подвоюється: `i = i * 2` → O(log n)
- Рекурсія: кількість викликів × робота в кожному виклику
- Прострова складність: скільки пам'яті займає алгоритм відносно вхідних даних
- Best/Average/Worst case: Quick Sort — O(n log n) середній, O(n²) worst

**Практичні приклади**
```
// O(n²) — погано на великих даних
function findDuplicates(arr) {
  for (let i = 0; i < arr.length; i++) {
    for (let j = i + 1; j < arr.length; j++) {
      if (arr[i] === arr[j]) return true;
    }
  }
  return false;
}

// O(n) — те саме але через Set
function findDuplicates(arr) {
  const seen = new Set();
  for (const item of arr) {
    if (seen.has(item)) return true;
    seen.add(item);
  }
  return false;
}
```

**Практичне завдання**
Взяти 10 фрагментів коду (написати самому або знайти у своїх проєктах) і для кожного:
1. Визначити time complexity та space complexity
2. Письмово пояснити чому саме така складність
3. Для 3 з них — запропонувати більш ефективний варіант і порівняти

---

### Модуль 0.4 — Структури даних

**Навіщо це потрібно**
Вибір правильної структури даних часто важливіший за вибір алгоритму. Hash Map замість масиву може перетворити O(n²) на O(n).

**Що конкретно вивчити**

**Array (масив)**
- Зберігання в пам'яті: суміжні комірки, тому доступ O(1) за індексом
- `push`/`pop` — O(1), `shift`/`unshift` — O(n) (зсув всіх елементів)
- `splice` — O(n), бо зсуває елементи
- Коли використовувати: упорядковані дані, потрібен доступ за індексом

**Linked List (зв'язний список)**
- Вузол: `{ value, next }` (Singly) або `{ value, next, prev }` (Doubly)
- Вставка на початок/кінець — O(1), пошук — O(n)
- Коли краще за Array: часті вставки/видалення на початку, немає потреби в доступі за індексом
- В JavaScript немає вбудованого — тільки реалізація руками
- Реальне використання: LRU Cache (Doubly Linked List + Hash Map)

**Stack (стек) — LIFO**
- `push` та `pop` — обидва O(1)
- Реалізація через масив: `arr.push()` + `arr.pop()`
- Реальні use cases: Call Stack, Undo/Redo, перевірка балансу дужок `(){}[]`, DFS ітеративно

**Queue (черга) — FIFO**
- `enqueue` та `dequeue` — O(1) при правильній реалізації
- Через масив: `push` + `shift` — але `shift` це O(n)! Правильно через Linked List або circular buffer
- Реальні use cases: черга запитів до API, BFS, завдання в Event Loop, черги повідомлень

**Hash Map / Hash Table**
- Hash function перетворює ключ → індекс масиву
- Ідеальний випадок: O(1) для get/set/delete
- Колізія: два ключі дають однаковий індекс
  - Chaining: кожен bucket — linked list
  - Open addressing: шукаємо наступний вільний bucket
- Load factor: коли > 0.75 — треба resize (rehashing)
- В JavaScript: `Map` краще за `{}` для динамічних ключів (зберігає порядок, ключі будь-якого типу)
- `Set` — hash map де value = key, O(1) для `has()`

**Практичне завдання**
Реалізувати вручну (без вбудованих структур):
1. `LinkedList` з методами `push`, `pop`, `shift`, `unshift`, `get(index)`, `set(index, value)`, `insert(index, value)`, `remove(index)`
2. `Stack` через Linked List
3. `Queue` через Linked List (щоб dequeue було O(1))
4. `HashMap` з chaining, методами `set`, `get`, `delete`, `keys()`. Обробити колізії.

Написати README.md: для кожної структури — коли використовувати, часова складність основних операцій.

**Апдейт CLI Task Manager**: додати пошук задач за тегом через HashMap (теги → масив задач), щоб пошук був O(1) а не O(n).

---

### Модуль 0.5 — Дерева, графи, рекурсія, сортування

**Навіщо це потрібно**
Дерева — основа DOM, файлової системи, індексів БД. Графи — соціальні мережі, маршрутизація. Рекурсія — базовий інструмент розбиття складних задач.

**Що конкретно вивчити**

**Рекурсія**
- Base case + recursive case — без базового випадку нескінченна рекурсія
- Call Stack: кожен виклик займає пам'ять на стеку
- Stack overflow: рекурсія надто глибока (Node.js limit ~10,000)
- Tail call optimization: якщо рекурсивний виклик — остання операція (ES6 підтримує, V8 — ні)
- Рекурсія vs ітерація: рекурсія читабельніша, ітерація ефективніша
- Мемоізація: зберігати вже обраховані результати
```javascript
// Без мемоізації — O(2ⁿ)
function fib(n) {
  if (n <= 1) return n;
  return fib(n - 1) + fib(n - 2);
}

// З мемоізацією — O(n)
function fib(n, memo = {}) {
  if (n in memo) return memo[n];
  if (n <= 1) return n;
  memo[n] = fib(n - 1, memo) + fib(n - 2, memo);
  return memo[n];
}
```

**Binary Search Tree (BST)**
- Ліве піддерево < вузол < праве піддерево
- Search, Insert, Delete — O(log n) збалансований, O(n) незбалансований (вироджений у список)
- Балансований BST: AVL Tree, Red-Black Tree (Node.js Map/Set реалізовані через Red-Black Tree)

**Обходи дерева**
- DFS In-order (ліво → вузол → право): дає відсортований масив для BST
- DFS Pre-order (вузол → ліво → право): копіювання дерева, серіалізація
- DFS Post-order (ліво → право → вузол): видалення дерева, обчислення виразів
- BFS (Level-order): обходити по рівнях, використовує Queue
- Ітеративний DFS через Stack vs рекурсивний

**Сортування**
- Bubble Sort: O(n²) — тільки для розуміння концепції, в реальності не використовується
- Selection Sort: O(n²) — краще Bubble але теж повільно
- Insertion Sort: O(n²) worst, O(n) best (майже відсортований масив) — реально корисний для малих масивів
- Merge Sort: O(n log n) завжди, стабільний, O(n) simple просторова складність — гарантована швидкість
- Quick Sort: O(n log n) середній, O(n²) worst (поганий pivot), O(log n) проcторова — найшвидший на практиці
- JavaScript `Array.sort()` — V8 використовує TimSort (гібрид Merge + Insertion)

**Графи (основи)**
- Вершини (vertices) та ребра (edges)
- Направлений (directed) vs ненаправлений (undirected)
- Зважений (weighted) vs незважений
- Представлення: Adjacency List `{ A: ['B', 'C'] }` (економить пам'ять) vs Adjacency Matrix (O(1) перевірка ребра)
- BFS на графі: найкоротший шлях (незважений граф)
- DFS на графі: перевірка зв'язності, пошук циклів

**Практичне завдання**
Реалізувати `BinarySearchTree` з методами:
- `insert(value)`, `find(value)` → true/false
- `inOrder()`, `preOrder()`, `postOrder()` → масив значень
- `breadthFirst()` → масив рівнями
- `height()` → висота дерева

Реалізувати `Graph` (Adjacency List):
- `addVertex(v)`, `addEdge(v1, v2)`
- `depthFirstSearch(start)` → масив відвіданих вершин
- `breadthFirstSearch(start)` → масив відвіданих вершин

Реалізувати `mergeSort` та `quickSort` і порівняти час виконання на масиві з 100,000 елементів через `console.time`.

---

### Модуль 0.6 — Мережі та протоколи

**Навіщо це потрібно**
Кожен запит в браузері проходить десятки кроків. Розробник що розуміє мережевий стек може дебажити будь-які проблеми і знає чому його API "повільний".

**Що конкретно вивчити**

**Модель OSI — 7 рівнів**
- L7 Application: HTTP, HTTPS, WebSocket, DNS, FTP — те з чим ти працюєш
- L6 Presentation: SSL/TLS шифрування, стиснення
- L5 Session: встановлення та підтримка сесії
- L4 Transport: TCP (надійна доставка) та UDP (швидка без гарантій)
- L3 Network: IP адресація, маршрутизація між мережами
- L2 Data Link: MAC адреси, Ethernet, Wi-Fi
- L1 Physical: кабелі, сигнали, біти

**TCP vs UDP**
- TCP: 3-way handshake (SYN → SYN-ACK → ACK), гарантія доставки, порядок пакетів, flow control
- UDP: без з'єднання, без гарантій, швидше. Використання: відео стрімінг, ігри, DNS, WebRTC
- Чому DNS по UDP: запит/відповідь маленькі, швидкість важливіша за надійність

**DNS**
- `nslookup google.com` або `dig google.com` — подивитись DNS записи
- Рекурсивний резолвер → Root servers → TLD servers → Authoritative nameserver
- DNS кешування: TTL визначає як довго кешувати
- Записи: A (IPv4), AAAA (IPv6), CNAME (аліас), MX (пошта), TXT (верифікація, SPF)

**HTTP/1.1 vs HTTP/2 vs HTTP/3**
- HTTP/1.1: одне з'єднання = один запит за раз (HOL blocking), `Keep-Alive` зберігає TCP з'єднання
- HTTP/2: мультиплексування — багато запитів в одному TCP з'єднанні, заголовки стискаються (HPACK), server push
- HTTP/3: замість TCP використовує QUIC (поверх UDP), менша затримка, незалежні потоки

**TLS/HTTPS Handshake**
1. Client Hello: підтримувані cipher suites, випадкові дані
2. Server Hello: обраний cipher suite, сертифікат
3. Client перевіряє сертифікат через CA (Certificate Authority)
4. Key Exchange: генерація session keys (симетричне шифрування далі)
5. Finished: зашифровані повідомлення підтверджують хендшейк
- TLS 1.3 спрощує до 1-RTT (1 round-trip), TLS 1.2 потребує 2-RTT

**Повний шлях запиту (що відбувається коли вводиш URL)**
1. Браузер перевіряє кеш DNS
2. DNS резолюція: запит до резолвера → відповідь з IP
3. TCP 3-way handshake з сервером
4. TLS handshake (якщо HTTPS)
5. HTTP GET запит
6. Сервер обробляє → HTTP відповідь
7. Браузер парсить HTML → запити на ресурси (CSS, JS, images)
8. Rendering pipeline

**CDN та кешування**
- CDN (Content Delivery Network): копії статики на серверах по всьому світу, edge locations
- Вибирається найближчий edge сервер → менша затримка (latency)
- Cache-Control заголовок: `max-age=31536000` (1 рік для статики), `no-cache`, `no-store`
- CDN invalidation: як "скинути" кеш коли виходить нова версія

**Практичне завдання**
1. Відкрити Chrome DevTools → Network tab, завантажити будь-який популярний сайт і знайти:
   - Waterfall діаграму та пояснити кожен колір
   - TTFB (Time to First Byte)
   - Які ресурси завантажуються з CDN (перевірити заголовки)
   - Чи використовується HTTP/2 або HTTP/3
2. `curl -v https://api.github.com/users/octocat` — подивитись на заголовки запиту та відповіді

---

# Фаза 1 — HTML та браузер

🎯 **Мета фази**
Знати HTML не поверхово ("теги для контенту"), а глибоко: як браузер парсить, рендерить і оптимізує. Це база для розуміння Performance у майбутньому.

🗂️ **Наскрізний проєкт фази — Портфоліо сайт (v1)**
Починаємо будувати персональне портфоліо. Поки без CSS і JS — тільки семантичний HTML. Розділи: Header з навігацією, About, Skills, Projects, Contact форма. Всі зображення адаптивні через `srcset`. Проходить перевірку accessibility у Chrome Lighthouse.

---

### Модуль 1.1 — Браузер під капотом та Critical Rendering Path

**Навіщо це потрібно**
Якщо не розуміти як браузер рендерить, ти не зможеш оптимізувати Web Vitals і будеш здивований чому анімація "смикається".

**Що конкретно вивчити**

**Critical Rendering Path**
Повний шлях від отримання HTML до пікселів на екрані:
1. **Parse HTML** → DOM Tree. Парсер зустрічає `<script>` без `defer/async` — зупиняється і чекає завантаження та виконання
2. **Parse CSS** → CSSOM Tree. Паралельно з HTML, але JavaScript чекає CSSOM (render-blocking)
3. **Render Tree** = DOM + CSSOM (тільки видимі елементи, без `display:none`)
4. **Layout (Reflow)** — обчислення позиції та розміру кожного елемента в px. Дуже дорого!
5. **Paint** — заповнення пікселів (колір, тінь, текст)
6. **Composite** — збірка шарів на GPU

**Що викликає Reflow (дорого, уникати)**
- Читання: `offsetWidth`, `offsetHeight`, `clientTop`, `getBoundingClientRect()`
- Запис: зміна `width`, `height`, `margin`, `padding`, `top`, `left`
- Layout Thrashing: читати потім писати в циклі
```javascript
// Погано — layout thrashing
elements.forEach(el => {
  const width = el.offsetWidth; // читає → reflow
  el.style.width = width * 2 + 'px'; // пише → invalidates layout
});

// Добре — read all, then write all
const widths = elements.map(el => el.offsetWidth); // всі читання
elements.forEach((el, i) => {
  el.style.width = widths[i] * 2 + 'px'; // всі записи
});
```

**Що тільки Paint (дешевше)**
- `color`, `background-color`, `visibility`, `outline`

**Що тільки Composite (найдешевше, GPU)**
- `transform`, `opacity` — анімувати тільки через них!
- `will-change: transform` — підказка браузеру підготувати шар

**Скрипти та блокування парсера**
- `<script>` без атрибутів: блокує парсинг HTML, завантажує та виконує синхронно
- `<script defer>`: завантажується паралельно, виконується після парсингу, зберігає порядок
- `<script async>`: завантажується паралельно, виконується одразу після завантаження (порядок не гарантований)
- Правило: `defer` для власних скриптів, `async` для незалежних третіх сторін (Google Analytics)

**Resource Hints**
- `<link rel="preload" href="font.woff2" as="font">` — завантажити ресурс з найвищим пріоритетом (критичні шрифти, hero image)
- `<link rel="prefetch" href="/next-page.js">` — завантажити на низькому пріоритеті для наступної сторінки
- `<link rel="preconnect" href="https://fonts.googleapis.com">` — встановити TCP/TLS з'єднання заздалегідь

**Browser APIs**
- `requestAnimationFrame(callback)` — виконати перед наступним paint, 60fps анімації
- `requestIdleCallback(callback)` — виконати коли браузер не зайнятий (аналітика, некритичне)
- `IntersectionObserver`: спостерігати за входженням елементів у viewport (lazy loading)
- `MutationObserver`: спостерігати за змінами DOM
- `ResizeObserver`: спостерігати за зміною розміру елемента

**Практичне завдання**
1. Відкрити Chrome DevTools → Performance tab → записати 3 секунди на будь-якому складному сайті
2. Знайти у flame chart: Layout, Paint, Composite події
3. Знайти довге Layout і визначити що його спричинило (JavaScript код або зміна стилів)
4. Додати на портфоліо сайт lazy loading для зображень через `IntersectionObserver` (не `loading="lazy"`, а власна реалізація)

---

### Модуль 1.2 — Семантичний HTML та специфікація

**Навіщо це потрібно**
Правильний HTML — це SEO, accessibility, і менше CSS/JS хаків. `<div>` для всього це код-сміттяр.

**Що конкретно вивчити**

**Документ та семантика**
- `<!DOCTYPE html>` — стандартний режим vs quirks mode (legacy браузери)
- `<html lang="uk">` — важливо для screen readers та SEO
- `<head>`: `<meta charset="UTF-8">`, `<meta name="viewport" content="width=device-width, initial-scale=1">`
- Семантичні теги і КОЛИ їх використовувати:
  - `<header>`: шапка сайту або секції (не тільки сайту)
  - `<nav>`: блок навігаційних посилань
  - `<main>`: основний унікальний контент сторінки (один на сторінку)
  - `<article>`: незалежний контент: пост, новина, коментар
  - `<section>`: тематична група контенту, має мати заголовок
  - `<aside>`: пов'язаний але другорядний контент: sidebar, цитата
  - `<footer>`: підвал сайту або секції
  - `<figure>` + `<figcaption>`: зображення з підписом
  - `<time datetime="2024-01-15">15 January 2024</time>`: дата для машин
  - `<address>`: контактна інформація автора/власника

**Форми та валідація**
- `<input type="email">` — вбудована валідація формату email
- `<input type="tel">`, `<input type="url">`, `<input type="number" min="0" max="100">`
- `required`, `minlength="8"`, `maxlength="50"`, `pattern="[A-Za-z]{3}"`
- `<label for="email">Email</label>` + `<input id="email">` — зв'язування для accessibility
- `<fieldset>` + `<legend>` — групування пов'язаних полів форми
- `FormData API`: `const data = new FormData(formElement)`, `data.get('email')`
- `multipart/form-data`: для завантаження файлів (`<input type="file">`)
- Custom validity: `input.setCustomValidity('Пароль надто слабкий')`

**Медіа та responsive images**
- `<img src="img.jpg" alt="Опис" width="800" height="600">` — завжди width/height для запобігання CLS
- `srcset`: `<img srcset="img-400.jpg 400w, img-800.jpg 800w" sizes="(max-width: 600px) 400px, 800px">`
  - Браузер сам обирає розмір на основі розміру viewport та DPR екрана
- `<picture>`: різні формати або радикально різні зображення
```html
<picture>
  <source media="(max-width: 600px)" srcset="img-mobile.webp" type="image/webp">
  <source srcset="img-desktop.webp" type="image/webp">
  <img src="img-desktop.jpg" alt="Опис" loading="lazy">
</picture>
```
- `loading="lazy"` — нативне lazy loading

**Інше**
- `data-*` атрибути: `data-user-id="123"`, читання через `element.dataset.userId`
- `<template>` елемент: вміст не рендериться, клонується JavaScript
- Void elements: `<br>`, `<hr>`, `<img>`, `<input>`, `<link>`, `<meta>` — не мають закриваючого тегу

**Практичне завдання**
Портфоліо сайт (продовження): переглянути весь написаний HTML і виправити:
1. Замінити всі `<div>` де можливо на семантичні теги
2. Переконатись що кожне `<img>` має `alt`, `width`, `height`
3. Contact форма з нативною валідацією (без JS): email, name (required, minlength), textarea
4. Запустити `npx axe-cli http://localhost:3000` або Lighthouse Accessibility audit → виправити всі помилки

---

### Модуль 1.3 — Accessibility (a11y)

**Навіщо це потрібно**
Accessibility — юридична вимога у ЄС та США. І 15% людей мають якусь форму обмежень. Правильний a11y також покращує SEO.

**Що конкретно вивчити**

**WCAG 2.1**
- Рівні: A (мінімум), AA (стандарт для більшості сайтів), AAA (максимум)
- 4 принципи: Perceivable, Operable, Understandable, Robust (POUR)
- Кольоровий контраст: AA вимагає 4.5:1 для звичайного тексту, 3:1 для великого (18px+)
- Перевірка: WebAIM Contrast Checker, Chrome DevTools CSS Overview

**ARIA**
- Правило 1: використовуй нативний HTML перш ніж ARIA
  - `<button>` краще ніж `<div role="button">`
- ARIA roles: `role="dialog"`, `role="alert"`, `role="navigation"`, `role="search"`
- `aria-label="Close dialog"` — коли немає видимого тексту
- `aria-labelledby="heading-id"` — посилатись на існуючий текст
- `aria-describedby="hint-id"` — додатковий опис
- `aria-hidden="true"` — приховати декоративні елементи від screen reader
- `aria-live="polite"` — оголошувати динамічні зміни (статус завантаження, помилки форми)
- `aria-expanded`, `aria-selected`, `aria-checked` — стани інтерактивних елементів
- `aria-required="true"`, `aria-invalid="true"` — форми

**Keyboard navigation**
- Tab order: порядок фокусу має відповідати візуальному порядку
- `tabindex="0"` — додати елемент в Tab order
- `tabindex="-1"` — елемент не в Tab order, але можна сфокусувати програмно
- `tabindex="1"` і вище — не використовувати, порушує природний порядок
- Focus management: після відкриття модалки — перемістити фокус всередину
- Focus trap у модалці: Tab циклічно між елементами всередині, Escape закриває
- `:focus-visible` — показувати outline тільки при keyboard навігації (не при кліку миші)

**Практичне завдання**
Додати до портфоліо доступне модальне вікно (наприклад для contact форми):
1. Відкривається кнопкою (не `<div>`, саме `<button>`)
2. При відкритті: фокус переходить на перший елемент у модалці
3. Focus trap: Tab не виходить за межі модалки
4. Escape закриває
5. При закритті: фокус повертається на кнопку що відкривала
6. `aria-modal="true"`, `role="dialog"`, `aria-labelledby` на заголовок
7. Пройтись по сайту із заплющеними очима через VoiceOver (Mac) або NVDA (Windows)

---

# Фаза 2 — CSS та SCSS

🎯 **Мета фази**
Від "пишу CSS і молюсь" до точного контролю cascade, layout і анімацій. Стилізувати портфоліо так щоб воно виглядало як сучасний дизайн.

🗂️ **Наскрізний проєкт фази — Портфоліо сайт (v2, повна стилізація)**
До існуючого HTML додаємо повноцінний CSS: темна та світла теми через CSS Custom Properties, адаптивний layout через Grid та Flexbox, плавні анімації при скролі через Intersection Observer + CSS transitions. Мета — портфоліо що виглядає як справжнє.

---

### Модуль 2.1 — Cascade, Specificity, Box Model

**Навіщо це потрібно**
90% "дивних" CSS багів — це нерозуміння cascade і specificity. Після цього модуля ти знатимеш точно чому стиль застосовується або не застосовується.

**Що конкретно вивчити**

**Cascade — порядок пріоритетів**
1. `!important` в author styles
2. Inline styles (`style="..."`)
3. ID selectors (`#header`)
4. Class, attribute, pseudo-class selectors (`.btn`, `[type]`, `:hover`)
5. Element, pseudo-element selectors (`p`, `::before`)
6. Browser default styles

**Specificity — система числення**
- `(0, 0, 0, 0)` — `(inline, id, class/attr/pseudo-class, element/pseudo-element)`
- `p` → `(0,0,0,1)`
- `.btn` → `(0,0,1,0)`
- `#header` → `(0,1,0,0)`
- `style=""` → `(1,0,0,0)`
- `:is()` та `:where()`: беруть специфічність найбільш специфічного аргументу
  - `:is(#header, .nav)` → specificty як `#header` (0,1,0,0)
  - `:where(#header, .nav)` → завжди (0,0,0,0), зручно для reset

**Cascade Layers `@layer`**
```css
@layer reset, base, components, utilities;

@layer reset { * { margin: 0; } }
@layer components { .btn { background: blue; } }
@layer utilities { .mt-4 { margin-top: 1rem; } }
```
- Шари пізніші в декларації мають вищий пріоритет
- Незашарований CSS має вищий пріоритет за всі @layer

**Inheritance (Наслідування)**
- Наслідуються: `color`, `font-*`, `line-height`, `text-*`, `cursor`, `visibility`
- Не наслідуються: `margin`, `padding`, `border`, `background`, `width`, `height`, `display`
- `inherit` — явно наслідувати від батька
- `initial` — скинути до browser default
- `unset` — `inherit` якщо властивість наслідується, інакше `initial`

**Box Model**
- `content-box` (default): `width` = тільки контент, padding та border додаються
- `border-box`: `width` = контент + padding + border. Завжди використовувати:
```css
*, *::before, *::after { box-sizing: border-box; }
```
- Margin collapse: вертикальні margin сусідів зливаються у більший з двох
  - НЕ зливаються при: flex/grid контейнері, overflow != visible, padding/border між ними
- Negative margin: `margin-top: -20px` — тягне елемент вверх

**Stacking Context**
Новий stacking context створюється при:
- `position: relative/absolute/fixed/sticky` + `z-index` не auto
- `opacity < 1`
- `transform`, `filter`, `clip-path`
- `isolation: isolate` — явно створити контекст
- `z-index` працює тільки всередині одного stacking context!

**Практичне завдання**
1. Написати 5 пар CSS селекторів та визначити який виграє (без браузера спочатку)
2. Відтворити margin collapse і вирішити 3-ма способами: `overflow: hidden`, `padding: 1px`, `display: flex`
3. Налаштувати `@layer` архітектуру на портфоліо: `reset → tokens → base → layout → components → utilities`

---

### Модуль 2.2 — Layout: Flexbox, Grid, Position

**Що конкретно вивчити**

**Flexbox — 1D layout**
```css
.container {
  display: flex;
  flex-direction: row | column;
  justify-content: flex-start | center | space-between | space-around | space-evenly;
  align-items: stretch | flex-start | center | flex-end | baseline;
  flex-wrap: nowrap | wrap;
  gap: 16px;
}

.item {
  flex-grow: 1;    /* частка вільного простору */
  flex-shrink: 0;  /* не стискатись */
  flex-basis: 200px; /* початковий розмір */
  /* shorthand: flex: 1 0 200px */
  align-self: center; /* перезаписати align-items для цього елемента */
  order: 2; /* порядок відображення */
}
```
- `flex: 1` = `flex: 1 1 0%` — росте і стискується рівномірно
- `flex: auto` = `flex: 1 1 auto` — враховує content size

**CSS Grid — 2D layout**
```css
.grid {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  grid-template-columns: 200px 1fr 2fr; /* змішані одиниці */
  grid-template-rows: auto;
  gap: 16px 24px; /* row-gap column-gap */
  grid-template-areas:
    "header header header"
    "sidebar main main"
    "footer footer footer";
}

.item {
  grid-column: 1 / 3; /* від лінії 1 до лінії 3 */
  grid-column: span 2; /* займає 2 колонки */
  grid-area: header; /* якщо використовуються template-areas */
}
```
- `auto-fill`: створює максимум колонок вказаного мінімального розміру
- `auto-fit`: те саме, але порожні колонки колапсуються
- `minmax(250px, 1fr)` — мінімум 250px, максимум 1fr
- `subgrid`: дочірній grid успадковує лінії батьківського (для вирівнювання карток)

**Position**
- `static` — default, flow
- `relative` — залишається в flow, можна зміщувати через top/left без виривання з потоку
- `absolute` — вириває з flow, позиціюється відносно найближчого `position != static` предка
- `fixed` — відносно viewport, не скролиться
- `sticky` — `relative` поки не досягне threshold, потім поводиться як `fixed`

**Container Queries**
```css
.card-container { container-type: inline-size; }

@container (min-width: 400px) {
  .card { display: flex; }
}
```
Краще ніж media queries для компонентів — реагує на розмір контейнера, не екрана.

**Практичне завдання**
Стилізувати портфоліо:
1. Header — Flexbox: лого ліворуч, навігація праворуч, на мобільному — hamburger меню
2. Projects секція — CSS Grid: `repeat(auto-fit, minmax(300px, 1fr))`
3. Кожна картка проєкту адаптується через `@container`

---

### Модуль 2.3 — Анімації та сучасний CSS

**Що конкретно вивчити**

**Transitions**
```css
.btn {
  transition: background-color 0.2s ease, transform 0.2s ease;
  /* НЕ transition: all — дорого, може анімувати layout */
}
.btn:hover {
  background-color: blue;
  transform: translateY(-2px); /* тільки transform і opacity для GPU! */
}
```
- Timing functions: `ease`, `linear`, `ease-in`, `ease-out`, `ease-in-out`
- `cubic-bezier(0.34, 1.56, 0.64, 1)` — spring-ефект, генерувати на cubic-bezier.com

**@keyframes та animation**
```css
@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

.card {
  animation: fadeInUp 0.4s ease-out both;
  /* both = forwards + backwards fill */
}
```

**FLIP техніка для складних анімацій**
- First: запам'ятати початкову позицію `getBoundingClientRect()`
- Last: перемістити елемент на кінцеву позицію
- Invert: через `transform` "відмотати" на початкову позицію
- Play: прибрати transform — браузер анімує через Composite (GPU)

**Сучасні CSS фічі**

CSS Custom Properties:
```css
:root {
  --color-primary: #2563eb;
  --spacing-md: 1rem;
}
.btn { background: var(--color-primary, blue); } /* fallback */
```
Читання/запис з JS: `element.style.setProperty('--color', 'red')`

`clamp()` для fluid typography:
```css
h1 { font-size: clamp(1.5rem, 4vw, 3rem); }
/* мінімум 1.5rem, ідеально 4vw, максимум 3rem */
```

`:has()` — parent selector:
```css
/* форма що містить invalid input — показати помилку */
.form:has(input:invalid) .error-message { display: block; }
```

CSS nesting (нативне):
```css
.card {
  padding: 1rem;
  &:hover { transform: translateY(-4px); }
  & .title { font-size: 1.5rem; }
}
```

Scroll-driven animations:
```css
@keyframes reveal { from { opacity: 0; } to { opacity: 1; } }
.section {
  animation: reveal linear both;
  animation-timeline: scroll();
  animation-range: entry 0% entry 30%;
}
```

**Практичне завдання**
Портфоліо анімації:
1. Cards з'являються при скролі (Intersection Observer + CSS class toggle)
2. Skill bars заповнюються при входженні у viewport
3. Smooth scroll для навігації
4. Темна/світла тема через `prefers-color-scheme` та CSS Custom Properties

---

### Модуль 2.4 — SCSS та архітектура стилів

**Що конкретно вивчити**

**SCSS можливості**
```scss
// Variables vs CSS Custom Properties
$breakpoint-md: 768px;  // SCSS: compile-time, не можна змінити з JS
--color-primary: blue;  // CSS: runtime, можна змінити з JS

// Nesting
.nav {
  display: flex;
  &__item { padding: 0.5rem; }      // .nav__item
  &__item--active { color: blue; }   // .nav__item--active
  &:hover { background: #f0f0f0; }  // .nav:hover
}

// Mixins
@mixin flex-center($direction: row) {
  display: flex;
  align-items: center;
  justify-content: center;
  flex-direction: $direction;
}
.container { @include flex-center(column); }

// Functions
@function rem($px, $base: 16) {
  @return $px / $base * 1rem;
}
.title { font-size: rem(24); }

// @each з map
$colors: (
  'primary': #2563eb,
  'success': #10b981,
  'danger': #ef4444
);
@each $name, $color in $colors {
  .text-#{$name} { color: $color; }
  .bg-#{$name} { background-color: $color; }
}
```

**@use та @forward (замість @import)**
```scss
// _colors.scss
$primary: #2563eb;
// _typography.scss
@use './colors' as c;
.title { color: c.$primary; }
// main.scss
@use './typography';
@forward './colors';  // ре-експортувати для інших файлів
```

**@extend та placeholder selectors**
```scss
%flex-center {
  display: flex;
  align-items: center;
  justify-content: center;
}
// Небезпека: об'єднує всі selectors в один, може роздути CSS
// Краще використовувати mixin для більшості випадків
.modal-overlay { @extend %flex-center; }
```

**BEM методологія**
- Block: незалежний компонент `.card`, `.nav`, `.btn`
- Element: частина блоку `.card__title`, `.nav__item` (двох підкреслення)
- Modifier: варіація `.btn--primary`, `.card--featured` (двох дефіси)
- Правило: ніколи не вкладати BEM в BEM в CSS (`.nav .nav__item` — зайва специфічність)

**7-1 Pattern**
```
scss/
├── abstracts/    # змінні, mixins, functions (не генерують CSS)
├── base/         # reset, typography, defaults
├── components/   # кнопки, картки, форми
├── layout/       # header, footer, grid, sidebar
├── pages/        # page-specific стилі
├── themes/       # dark/light теми
└── vendors/      # сторонні бібліотеки
main.scss         # тільки @use всього вище
```

**Практичне завдання**
Переписати CSS портфоліо на SCSS з архітектурою 7-1:
1. Всі кольори та розміри у `abstracts/_variables.scss`
2. Mixin для responsive breakpoints
3. Компонент `.card` та `.btn` з BEM + modifiers
4. Utility mixin що генерує spacing classes через `@each`

---

# Фаза 3 — JavaScript глибоко

🎯 **Мета фази**
Від "знаю JS" до "розумію JS". Event Loop, V8 оптимізації, прототипи, замикання, асинхронність — все на рівні "можу пояснити на дошці".

🗂️ **Наскрізний проєкт фази — Портфоліо сайт (v3, повна інтерактивність)**
Додаємо JS: SPA навігація без перезавантаження сторінки (History API), lazy loading зображень, contact форма з валідацією та відправкою через fetch, темна/світла тема, анімації при скролі. Весь код — чистий ES2022+ без фреймворків.

---

### Модуль 3.1 — V8 та Event Loop

**Що конкретно вивчити**

**V8 Pipeline**
1. **Parsing**: source code → AST (Abstract Syntax Tree)
2. **Ignition**: AST → байткод (інтерпретатор), виконання починається одразу
3. **TurboFan**: JIT-компіляція гарячого байткоду → машинний код (оптимізований)
4. **Deoptimization**: якщо тип змінюється → V8 повертається до байткоду

**Hidden Classes та Inline Caches**
```javascript
// Добре — однакова форма об'єкта, V8 оптимізує
function Point(x, y) { this.x = x; this.y = y; }
const p1 = new Point(1, 2);
const p2 = new Point(3, 4);

// Погано — різна форма, V8 не може оптимізувати
const p1 = { x: 1, y: 2 };
const p2 = { y: 4, x: 3 }; // інший порядок = різна hidden class
```
- Не додавати властивості після конструктора
- Не видаляти властивості (`delete obj.prop` порушує hidden class)
- Масив однотипних елементів (всі числа, всі об'єкти) → V8 використовує спеціалізовані представлення

**Garbage Collection**
- Young generation (Minor GC / Scavenger): новоствроені об'єкти, часта GC, швидка
- Old generation (Major GC / Mark-Sweep-Compact): пережили кілька GC, рідкісна GC, повільна
- Mark-Sweep: знайти всі живі об'єкти, потім прибрати решту
- Incremental marking: розбити GC на маленькі кроки щоб не блокувати

**Memory Leaks (що їх спричиняє)**
```javascript
// 1. Забуті таймери
const timer = setInterval(() => largeObject, 1000);
// setInterval тримає largeObject живим!
// Завжди: clearInterval(timer) при cleanup

// 2. Закриті DOM refs після видалення елемента
const deleted = document.querySelector('.removed-el');
document.body.removeChild(deleted);
// deleted все ще посилається! Треба: deleted = null

// 3. Event listeners
button.addEventListener('click', handler);
// При видаленні кнопки: button.removeEventListener('click', handler)

// 4. Замикання що утримують великі об'єкти
function outer() {
  const bigData = new Array(1000000).fill(0);
  return function inner() {
    return bigData[0]; // bigData живе поки живе inner
  };
}
```

**Event Loop**
```
Call Stack → виконання синхронного коду
     ↓ (коли Stack порожній)
Microtask Queue → Promise callbacks, queueMicrotask(), MutationObserver
     ↓ (коли Microtask Queue порожній)
Render (якщо браузер) → requestAnimationFrame callbacks
     ↓
Macrotask Queue → setTimeout, setInterval, I/O callbacks, MessageChannel
```

**Ключові правила**
- Microtasks виконуються ДО macrotasks (після кожного macrotask або після sync коду)
- `Promise.resolve().then(fn)` виконається раніше ніж `setTimeout(fn, 0)`
- Занадто багато microtasks (нескінченний ланцюг promises) може "заморозити" рендер
```javascript
// Порядок виконання — вгадати
console.log('1');
setTimeout(() => console.log('2'), 0);
Promise.resolve().then(() => console.log('3'));
console.log('4');
// Відповідь: 1, 4, 3, 2
```

**Практичне завдання**
1. Знайти memory leak: написати код що створює leak (timer + closure), відкрити Chrome DevTools → Memory → Heap Snapshot, зробити 2 snapshots (до та після), знайти leak у retained objects
2. Написати функцію `scheduler(tasks, budget)` що виконує масив tasks, але не більше `budget` мс поспіль, потім yields через `setTimeout` щоб не блокувати рендер

---

### Модуль 3.2 — Типи, перетворення, Scope, замикання, this

**Що конкретно вивчити**

**Типи та typeof**
- 7 примітивів: `string`, `number`, `bigint`, `boolean`, `undefined`, `symbol`, `null`
- `typeof null === 'object'` — historical bug, назавжди
- `typeof function(){}` === `'function'` (хоча функції — об'єкти)
- `NaN !== NaN` — перевіряти через `Number.isNaN(value)` (не `isNaN()` бо перетворює тип)
- IEEE 754: числа з плаваючою крапкою, `0.1 + 0.2 !== 0.3`, максимально безпечне ціле `Number.MAX_SAFE_INTEGER`
- Boxing: `'hello'.toUpperCase()` → JS тимчасово обгортає string у `String` об'єкт

**Coercion та ==**
```javascript
// ToPrimitive: valueOf() → toString()
const obj = {
  valueOf() { return 42; },
  toString() { return 'hello'; }
};
obj + 1   // 43 (valueOf)
`${obj}`  // 'hello' (toString)

// Symbol.toPrimitive — найвищий пріоритет
const money = {
  [Symbol.toPrimitive](hint) {
    if (hint === 'number') return 42;
    if (hint === 'string') return '$42';
    return 42; // default
  }
};
```
- Abstract Equality `==`: якщо типи різні — намагається привести до спільного типу
- `null == undefined` → `true`, але `null == 0` → `false`
- Завжди використовувати `===`

**Scope та Hoisting**
- Lexical scope: функція бачить змінні де вона ОГОЛОШЕНА, не де викликана
- Scope chain: пошук змінної вверх по ланцюжку до глобального scope
- `var`: function scope, hoisting (декларація підіймається, не ініціалізація)
- `let`/`const`: block scope, TDZ (Temporal Dead Zone) — оголошення підіймається але недоступне
- Function hoisting: `function foo(){}` повністю підіймається, `const foo = () => {}` — ні
```javascript
// var hoisting
console.log(x); // undefined (не ReferenceError!)
var x = 5;

// TDZ
console.log(y); // ReferenceError
let y = 5;
```

**Closures**
Функція + посилання на її лексичний scope (навіть якщо outer функція вже виконалась):
```javascript
function makeCounter(initial = 0) {
  let count = initial;
  return {
    increment: () => ++count,
    decrement: () => --count,
    getCount: () => count,
    reset: () => { count = initial; }
  };
}
const counter = makeCounter(10);
counter.increment(); // 11

// Module pattern — через замикання приватний стан
const userService = (() => {
  const users = []; // private
  return {
    add: (user) => users.push(user),
    getAll: () => [...users] // копія, не оригінал
  };
})();
```

**this — 4 правила (від найвищого пріоритету)**
1. `new` — `this` = новий об'єкт
2. `call`/`apply`/`bind` — явне значення
3. Метод об'єкта `obj.method()` — `this` = `obj`
4. Звичайна функція — `this` = `undefined` (strict mode) або `window` (non-strict)
- Arrow functions — `this` з лексичного scope (де оголошена), назавжди

```javascript
// new — 4 кроки
function Person(name) {
  // 1. Новий порожній об'єкт {}
  // 2. prototype зв'язок з Person.prototype
  // 3. this = новий об'єкт
  this.name = name;
  // 4. return this (якщо немає явного return об'єкта)
}
```

**Практичне завдання**
1. Реалізувати `memoize(fn)` — кешує результати за аргументами (через closures + Map)
2. Реалізувати `bind(fn, context, ...args)` — власна версія `Function.prototype.bind`
3. Написати `EventEmitter` клас (`.on`, `.off`, `.emit`) через closures

---

### Модуль 3.3 — Прототипи та ООП

**Що конкретно вивчити**

**Prototype Chain**
```javascript
const arr = [1, 2, 3];
// arr → Array.prototype → Object.prototype → null

// Власна перевірка
arr.hasOwnProperty('0')        // true (власна властивість)
arr.hasOwnProperty('push')     // false (з прототипу)
'push' in arr                  // true (є в ланцюгу)

// Object.create
const animal = { speak() { return 'sound'; } };
const dog = Object.create(animal);
dog.breed = 'Lab';
dog.speak(); // з прототипу
Object.getPrototypeOf(dog) === animal; // true
```

**Class (синтаксичний цукор)**
```javascript
class Animal {
  #name; // private field (truly private, не через конвенцію _)

  constructor(name) { this.#name = name; }

  get name() { return this.#name; } // getter

  speak() { return `${this.#name} makes a sound`; }

  static create(name) { return new Animal(name); } // static
}

class Dog extends Animal {
  #breed;
  constructor(name, breed) {
    super(name); // ОБОВ'ЯЗКОВО перед this
    this.#breed = breed;
  }
  speak() { return `${super.speak()} - Woof!`; }
}
```

**Symbol**
```javascript
// Унікальний ідентифікатор
const id = Symbol('id');
const obj = { [id]: 123, name: 'test' };
obj[id]; // 123
// Symbols не з'являються в for...in або JSON.stringify

// Well-known symbols
class Range {
  constructor(from, to) { this.from = from; this.to = to; }
  [Symbol.iterator]() {
    let current = this.from;
    const to = this.to;
    return {
      next() {
        return current <= to
          ? { value: current++, done: false }
          : { done: true };
      }
    };
  }
}
for (const n of new Range(1, 5)) console.log(n); // 1,2,3,4,5
```

**Proxy та Reflect**
```javascript
// Валідація через Proxy
const validator = {
  set(target, prop, value) {
    if (prop === 'age' && typeof value !== 'number') {
      throw new TypeError('Age must be a number');
    }
    if (prop === 'age' && value < 0) {
      throw new RangeError('Age must be positive');
    }
    return Reflect.set(target, prop, value); // стандартна поведінка
  }
};

const person = new Proxy({}, validator);
person.age = 25; // OK
person.age = -5; // RangeError
```

**Практичне завдання**
1. Реалізувати поліфіл `Array.prototype.map` через прототипи без виклику вбудованого map
2. Створити систему спостерігачів: `Observable` клас через Proxy що логує всі get/set операції

---

### Модуль 3.4 — Асинхронність

**Що конкретно вивчити**

**Promise internals**
- Стани: `pending` → `fulfilled` або `rejected` (незворотно)
- `.then(onFulfilled, onRejected)` — повертає новий Promise
- `.catch(fn)` = `.then(undefined, fn)`
- Promise chaining: кожен `.then` повертає новий Promise

```javascript
// Promise.all — всі або нічого
const [users, posts] = await Promise.all([fetchUsers(), fetchPosts()]);

// Promise.allSettled — всі, незалежно від помилок
const results = await Promise.allSettled([p1, p2, p3]);
results.forEach(r => {
  if (r.status === 'fulfilled') console.log(r.value);
  else console.error(r.reason);
});

// Promise.race — перший що виконається
const timeout = new Promise((_, reject) =>
  setTimeout(() => reject(new Error('Timeout')), 5000)
);
const result = await Promise.race([fetchData(), timeout]);

// Promise.any — перший успішний (ігнорує відхилення)
const fastestMirror = await Promise.any([cdn1, cdn2, cdn3]);
```

**Async/Await під капотом**
```javascript
// Async function = функція що повертає Promise
async function getData() {
  const response = await fetch('/api/data');
  return response.json();
}
// Еквівалентно:
function getData() {
  return fetch('/api/data').then(r => r.json());
}
```

**AbortController**
```javascript
async function fetchWithTimeout(url, ms = 5000) {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), ms);

  try {
    const response = await fetch(url, { signal: controller.signal });
    clearTimeout(timer);
    return await response.json();
  } catch (error) {
    if (error.name === 'AbortError') throw new Error('Request timed out');
    throw error;
  }
}
```

**Race conditions**
```javascript
// Проблема: якщо другий запит завершиться раніше першого — старі дані перезапишуть нові
let currentId = null;
async function search(query) {
  const id = Symbol();
  currentId = id;
  const result = await fetch(`/search?q=${query}`);
  if (currentId !== id) return; // застарілий запит — ігнорувати
  setResults(await result.json());
}
```

**Generators**
```javascript
function* range(start, end, step = 1) {
  for (let i = start; i < end; i += step) yield i;
}
[...range(0, 10, 2)]; // [0, 2, 4, 6, 8]

// Async generator
async function* paginate(url) {
  let page = 1;
  while (true) {
    const data = await fetch(`${url}?page=${page}`).then(r => r.json());
    if (!data.length) return;
    yield data;
    page++;
  }
}
for await (const page of paginate('/api/items')) {
  console.log(page);
}
```

**Практичне завдання**
1. Написати `fetchWithRetry(url, retries, delay)` — повторює запит при помилці, з exponential backoff
2. Написати `promisePool(tasks, concurrency)` — виконує масив async функцій, максимум `concurrency` одночасно
3. На портфоліо: contact форма з валідацією + fetch + AbortController (скасовувати якщо форма відправляється знову)

---

### Модуль 3.5 — Модулі та сучасний JavaScript

**Що конкретно вивчити**

**CommonJS vs ESM**
```javascript
// CommonJS — синхронний, Node.js
const fs = require('fs');           // виконується одразу
module.exports = { myFunction };    // об'єкт
const { myFunction } = require('./utils'); // копія значення

// ESM — статичний аналіз, live binding
import { myFunction } from './utils.js'; // live binding — зміни видно
export const myFunction = () => {};
export default class App {}
import App, { myFunction } from './app.js'; // default + named
```
- ESM: `import` hoisted, виконується після всіх import declarations
- ESM: circular deps — "дірка" замість помилки (живе посилання ще не ініціалізоване)
- Tree shaking працює тільки з ESM (статичний аналіз → bundler знає що видалити)

**Dynamic import**
```javascript
// Lazy loading за умовою
button.addEventListener('click', async () => {
  const { Chart } = await import('./chart.js');
  new Chart(canvas, data);
});

// Умовний імпорт
const module = await import(isDev ? './dev-tools.js' : './noop.js');
```

**Сучасний синтаксис**
```javascript
// Optional chaining
user?.address?.city         // не кидає якщо undefined
user?.greet?.()             // метод
arr?.[0]                    // індекс

// Nullish coalescing
const name = user.name ?? 'Anonymous'; // тільки null/undefined, не 0 або ''

// Logical assignment
user.name ||= 'Anonymous';  // якщо falsy — присвоїти
count &&= count * 2;        // якщо truthy — оновити
config.timeout ??= 5000;    // якщо null/undefined — присвоїти

// structuredClone
const deepCopy = structuredClone(complexObject); // краще за JSON.parse(JSON.stringify)
// Підтримує: Date, Map, Set, RegExp, ArrayBuffer

// Array новинки
[1,2,3,4,5].at(-1);         // 5 (останній)
[1,2,3].findLast(x => x < 3); // 2
[3,1,2].toSorted();          // [1,2,3] — новий масив, не мутує
[1,2,3].toReversed();        // [3,2,1] — новий масив
[1,2,3].with(1, 99);         // [1,99,3] — новий масив з заміною

// Error.cause
try {
  await db.query();
} catch (dbError) {
  throw new Error('Failed to fetch user', { cause: dbError });
}
```

**Практичне завдання**
1. Рефакторинг CLI Task Manager з CJS на ESM
2. Реалізувати lazy loading для "важких" секцій портфоліо через dynamic import (наприклад charts або 3D ефекти)

---

# Фаза 4 — TypeScript

🎯 **Мета фази**
TypeScript — це не просто "додай типи". Це інструмент що ловить цілі класи помилок до runtime і є self-documenting архітектурою.

🗂️ **Наскрізний проєкт фази — TypeScript переписування CLI Task Manager**
Повністю переписати CLI Task Manager на TypeScript з strict mode. Додати типізовану конфігурацію, Branded types для IDs, Generic функції для роботи з tasks.

---

### Модуль 4.1 — Система типів та Generics

**Що конкретно вивчити**

**type vs interface**
```typescript
// interface — declaration merging (корисно для розширення сторонніх типів)
interface User { name: string; }
interface User { age: number; } // OK — merged: { name, age }

// type — все інше
type Status = 'pending' | 'done' | 'cancelled'; // union literal
type StringOrNumber = string | number;
type Point = { x: number } & { y: number }; // intersection

// Коли interface: об'єкти що можуть розширюватись
// Коли type: union types, mapped types, conditional types
```

**Literal types та discriminated unions**
```typescript
type Shape =
  | { kind: 'circle'; radius: number }
  | { kind: 'rect'; width: number; height: number }
  | { kind: 'triangle'; base: number; height: number };

function area(shape: Shape): number {
  switch (shape.kind) {
    case 'circle': return Math.PI * shape.radius ** 2;
    case 'rect': return shape.width * shape.height;
    case 'triangle': return 0.5 * shape.base * shape.height;
    default:
      const exhaustive: never = shape; // TS помилка якщо якийсь case не обробили
      throw new Error(`Unknown shape: ${exhaustive}`);
  }
}
```

**Generics**
```typescript
// Базовий generic
function first<T>(arr: T[]): T | undefined {
  return arr[0];
}

// Constraints
function getProperty<T, K extends keyof T>(obj: T, key: K): T[K] {
  return obj[key];
}

// Default generic type
function createPair<T = string, U = T>(a: T, b: U): [T, U] {
  return [a, b];
}

// Generic class
class Repository<T extends { id: string }> {
  private items: T[] = [];
  add(item: T): void { this.items.push(item); }
  findById(id: string): T | undefined {
    return this.items.find(i => i.id === id);
  }
}
```

**Utility types**
```typescript
type User = { id: string; name: string; email: string; age: number; };

type PartialUser = Partial<User>;             // всі optional
type RequiredUser = Required<User>;           // всі required
type UserPreview = Pick<User, 'id' | 'name'>; // тільки вибрані
type UserWithoutId = Omit<User, 'id'>;        // без id
type StringFields = Record<string, string>;   // { [key: string]: string }

type Status = 'active' | 'inactive' | 'banned';
type ActiveStatus = Exclude<Status, 'banned'>; // 'active' | 'inactive'
type BannedOnly = Extract<Status, 'banned' | 'deleted'>; // 'banned'
```

**Conditional types та infer**
```typescript
type IsArray<T> = T extends any[] ? true : false;
type UnpackArray<T> = T extends (infer U)[] ? U : T;
// UnpackArray<string[]> → string
// UnpackArray<number> → number

type ReturnType<T> = T extends (...args: any[]) => infer R ? R : never;
// ReturnType<() => string> → string

type Awaited<T> = T extends Promise<infer R> ? Awaited<R> : T;
// Awaited<Promise<Promise<string>>> → string
```

**Branded types**
```typescript
// Проблема: UserId та ProductId — обидва string, можна переплутати
type UserId = string & { readonly __brand: 'UserId' };
type ProductId = string & { readonly __brand: 'ProductId' };

function createUserId(id: string): UserId {
  return id as UserId;
}

function getUser(id: UserId): User { /* ... */ }
const productId = createProductId('123');
getUser(productId); // TypeScript Error! не можна передати ProductId як UserId
```

**Практичне завдання**
1. Переписати CLI Task Manager на TypeScript
2. `TaskId` та `TagId` як Branded types
3. Generic `Repository<T>` клас з методами `add`, `findById`, `findAll`, `update`, `delete`
4. `Result<T, E>` тип: `{ ok: true; value: T } | { ok: false; error: E }` — замість throw

---

### Модуль 4.2 — TypeScript конфігурація та Advanced patterns

**Що конкретно вивчити**

**tsconfig.json ключові опції**
```json
{
  "compilerOptions": {
    "strict": true,           // увімкнути всі strict перевірки
    "strictNullChecks": true, // null та undefined — окремі типи
    "noImplicitAny": true,    // заборонити неявний any
    "noUncheckedIndexedAccess": true, // arr[0] → string | undefined
    "exactOptionalPropertyTypes": true, // { a?: string } ≠ { a: string | undefined }
    "target": "ES2022",       // який JS генерувати
    "module": "NodeNext",     // для Node.js ESM
    "moduleResolution": "bundler", // для Vite/Next.js
    "paths": { "@/*": ["./*"] },  // аліаси
    "declaration": true,          // генерувати .d.ts файли
    "outDir": "./dist"
  }
}
```

**Type narrowing**
```typescript
function processValue(value: string | number | null) {
  if (value === null) return 'null';          // null check
  if (typeof value === 'string') {             // typeof
    return value.toUpperCase();
  }
  return value.toFixed(2);                    // number залишився
}

// instanceof
function process(error: unknown) {
  if (error instanceof Error) {
    console.log(error.message); // Error type
  }
}

// Type predicates
function isUser(value: unknown): value is User {
  return typeof value === 'object' && value !== null && 'id' in value;
}
```

**Declaration merging та ambient modules**
```typescript
// Розширення Express Request
declare global {
  namespace Express {
    interface Request {
      user?: { id: string; email: string };
    }
  }
}

// Типізація JS модуля без types
declare module 'some-js-library' {
  export function doThing(value: string): number;
  export default class Thing { /* ... */ }
}
```

**Практичне завдання**
1. Написати `.d.ts` файл для уявної бібліотеки `task-queue` яка не має типів
2. Налаштувати `tsconfig.json` з абсолютними імпортами (`@/utils`, `@/types`)
3. Реалізувати `DeepReadonly<T>` та `DeepPartial<T>` власноруч (без utility types)

---

# Фаза 5 — Node.js та Backend основи

🎯 **Мета фази**
Node.js — не просто "JavaScript на сервері". Це платформа з власним Event Loop, streams та специфікою. Після цієї фази — перший повноцінний REST API.

🗂️ **Наскрізний проєкт фази — REST API для Task Manager**
Переносимо CLI Task Manager у веб: Express/Fastify API з CRUD для tasks, JWT авторизація, валідація через Zod, логування через Pino, Dockerfile.

---

### Модуль 5.1 — Node.js платформа

**Що конкретно вивчити**

**V8 + libuv архітектура**
- V8: виконує JavaScript (той самий що в Chrome)
- libuv: event loop, async I/O, thread pool
- Thread pool: 4 потоки за замовчуванням (змінити через `UV_THREADPOOL_SIZE`)
  - Використовується для: DNS lookup, файловий I/O, деякі crypto операції
  - Мережевий I/O (TCP/UDP) — не через thread pool, через OS async (epoll/kqueue)

**Node.js Event Loop (відрізняється від браузера!)**
Фази (по порядку):
1. `timers` — виконує `setTimeout` та `setInterval` callbacks що час настав
2. `pending callbacks` — I/O callbacks відкладені з попередньої ітерації
3. `idle, prepare` — внутрішнє
4. `poll` — отримати нові I/O events; блокує тут якщо нема таймерів
5. `check` — `setImmediate()` callbacks
6. `close callbacks` — `socket.on('close', ...)`

`process.nextTick()` виконується між будь-якими фазами (не в жодній фазі) — має найвищий пріоритет після sync коду, навіть вище Promise microtasks!

```javascript
setTimeout(() => console.log('setTimeout'), 0);
setImmediate(() => console.log('setImmediate'));
process.nextTick(() => console.log('nextTick'));
Promise.resolve().then(() => console.log('Promise'));

// Результат: nextTick → Promise → setTimeout або setImmediate (порядок залежить від фази)
```

**Streams**
```javascript
import { createReadStream, createWriteStream } from 'fs';
import { pipeline, Transform } from 'stream';
import { promisify } from 'util';
import zlib from 'zlib';

const pipelineAsync = promisify(pipeline);

// Обробка файлу 2GB без завантаження в пам'ять
await pipelineAsync(
  createReadStream('huge-file.csv'),
  new Transform({
    transform(chunk, encoding, callback) {
      const processed = chunk.toString().toUpperCase();
      callback(null, processed);
    }
  }),
  zlib.createGzip(),
  createWriteStream('output.csv.gz')
);
// Backpressure: pipeline автоматично pauseує readable якщо writable не встигає
```

**Worker Threads для CPU-bound**
```javascript
// main.js
import { Worker } from 'worker_threads';

function runWorker(data) {
  return new Promise((resolve, reject) => {
    const worker = new Worker('./heavy-computation.js', { workerData: data });
    worker.on('message', resolve);
    worker.on('error', reject);
  });
}
const result = await runWorker({ numbers: [1, 2, 3, 4, 5] });

// heavy-computation.js
import { workerData, parentPort } from 'worker_threads';
const result = workerData.numbers.reduce((a, b) => a + b, 0);
parentPort.postMessage(result);
```

**Практичне завдання**
Написати скрипт що читає CSV файл 500MB через Streams (рядок за рядком), підраховує статистику (кількість рядків, mid значення певної колонки) і виводить результат — без завантаження всього файлу в пам'ять.

---

### Модуль 5.2 — HTTP, CORS, Security Headers

**Що конкретно вивчити**

**HTTP методи та статус коди**
- `GET` — отримати (safe, idempotent, cacheable)
- `POST` — створити (not safe, not idempotent)
- `PUT` — замінити повністю (not safe, idempotent)
- `PATCH` — часткове оновлення (not safe, not idempotent)
- `DELETE` — видалити (not safe, idempotent)
- 200 OK, 201 Created, 204 No Content
- 400 Bad Request, 401 Unauthorized, 403 Forbidden, 404 Not Found, 409 Conflict, 422 Unprocessable Entity
- 500 Internal Server Error, 502 Bad Gateway, 503 Service Unavailable

**CORS**
```javascript
// Preflight: браузер спершу відправляє OPTIONS запит
// Access-Control-Allow-Origin: https://mysite.com (не * якщо credentials!)
// Access-Control-Allow-Methods: GET,POST,PUT,DELETE
// Access-Control-Allow-Headers: Content-Type,Authorization
// Access-Control-Allow-Credentials: true (для cookies)
// Access-Control-Max-Age: 86400 (кешувати preflight 24h)

// Express cors middleware
app.use(cors({
  origin: process.env.ALLOWED_ORIGIN,
  credentials: true,
  methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE'],
}));
```

**Security Headers**
```javascript
// Helmet.js встановлює всі автоматично
import helmet from 'helmet';
app.use(helmet());

// Вручну:
res.setHeader('X-Content-Type-Options', 'nosniff');
res.setHeader('X-Frame-Options', 'DENY');
res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
res.setHeader('Permissions-Policy', 'camera=(), microphone=(), geolocation=()');
```

**Compression та файли**
```javascript
import compression from 'compression';
app.use(compression()); // gzip для відповідей > 1KB

// Multipart файли через multer або busboy
// chunked transfer: відповідь відправляється шматками (streaming)
res.write(chunk1);
res.write(chunk2);
res.end();
```

**Real-time: SSE та WebSocket**
```javascript
// SSE — від сервера до клієнта (одностороннє)
app.get('/events', (req, res) => {
  res.writeHead(200, {
    'Content-Type': 'text/event-stream',
    'Cache-Control': 'no-cache',
    'Connection': 'keep-alive'
  });
  const interval = setInterval(() => {
    res.write(`data: ${JSON.stringify({ time: Date.now() })}\n\n`);
  }, 1000);
  req.on('close', () => clearInterval(interval));
});

// Клієнт
const source = new EventSource('/events');
source.onmessage = (e) => console.log(JSON.parse(e.data));
```

---

### Модуль 5.3 — REST API Design та Validation

**Що конкретно вивчити**

**RESTful resource naming**
```
# Ресурс — іменник, множина
GET    /users           # список
POST   /users           # створити
GET    /users/:id       # один
PUT    /users/:id       # замінити
PATCH  /users/:id       # оновити частково
DELETE /users/:id       # видалити

# Вкладені ресурси
GET  /users/:id/posts   # пости конкретного юзера
POST /users/:id/posts   # створити пост для юзера

# Не дієслова в URL!
# Погано:  POST /createUser
# Добре:   POST /users

# Версіонування
GET /api/v1/users
GET /api/v2/users
```

**Pagination**
```javascript
// Offset-based (просто але неефективно для великих offset)
GET /users?page=3&limit=20
// SQL: LIMIT 20 OFFSET 60
// Проблема: якщо між запитами додали записи — дублі або пропуски

// Cursor-based (ефективно для стрічок, infinite scroll)
GET /users?cursor=eyJpZCI6MTAwfQ&limit=20
// cursor = base64(JSON({ id: lastId }))
// SQL: WHERE id > 100 LIMIT 20
// Не пропускає записи при вставці нових
```

**Validation з Zod**
```typescript
import { z } from 'zod';

const CreateUserSchema = z.object({
  email: z.string().email('Invalid email'),
  password: z.string().min(8, 'Min 8 chars').max(100),
  name: z.string().min(1).max(50).optional(),
  age: z.number().int().min(13).max(120),
  role: z.enum(['user', 'admin']).default('user'),
});

type CreateUserDto = z.infer<typeof CreateUserSchema>;

// Middleware
function validate(schema: z.ZodSchema) {
  return (req: Request, res: Response, next: NextFunction) => {
    const result = schema.safeParse(req.body);
    if (!result.success) {
      return res.status(422).json({
        error: 'Validation failed',
        details: result.error.flatten().fieldErrors
      });
    }
    req.body = result.data; // типізовано та очищено
    next();
  };
}

router.post('/users', validate(CreateUserSchema), createUser);
```

**Error handling**
```typescript
// Централізований error handler
class AppError extends Error {
  constructor(
    public message: string,
    public statusCode: number = 500,
    public code?: string
  ) {
    super(message);
  }
}

app.use((err: Error, req: Request, res: Response, next: NextFunction) => {
  if (err instanceof AppError) {
    return res.status(err.statusCode).json({
      error: err.message,
      code: err.code
    });
  }
  // Невідома помилка
  console.error(err);
  res.status(500).json({ error: 'Internal server error' });
});
```

**Практичне завдання**
Побудувати REST API Task Manager:
- `POST /auth/register`, `POST /auth/login` (JWT)
- `GET /tasks`, `POST /tasks`, `GET /tasks/:id`, `PATCH /tasks/:id`, `DELETE /tasks/:id`
- Filtering: `GET /tasks?status=pending&tag=work`
- Pagination: cursor-based
- Zod validation для всіх endpoints
- Structured logging через Pino (кожен request — JSON лог)

---

# Фаза 6 — Бази даних

🎯 **Мета фази**
SQL — найважливіша навичка бекенд розробника після самої мови програмування. Плюс — як ефективно кешувати через Redis.

🗂️ **Наскрізний проєкт фази — Додаємо БД до API**
Підключаємо PostgreSQL до Task Manager API через Prisma. Складні запити: пагінація, повнотекстовий пошук задач, агрегація статистики. Redis для кешування і rate limiting.

---

### Модуль 6.1 — SQL та PostgreSQL

**Що конкретно вивчити**

**DDL та constraints**
```sql
CREATE TABLE users (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email       TEXT NOT NULL UNIQUE,
  name        TEXT NOT NULL,
  role        TEXT NOT NULL DEFAULT 'user' CHECK (role IN ('user', 'admin')),
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW(),
  updated_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE tasks (
  id          UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id     UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
  title       TEXT NOT NULL CHECK (length(title) >= 1 AND length(title) <= 200),
  status      TEXT NOT NULL DEFAULT 'pending',
  due_date    DATE,
  created_at  TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX idx_tasks_user_id ON tasks(user_id);
CREATE INDEX idx_tasks_status ON tasks(status);
CREATE INDEX idx_tasks_user_status ON tasks(user_id, status); -- composite
```

**Всі типи JOIN**
```sql
-- INNER JOIN: тільки рядки що є в обох таблицях
SELECT u.name, t.title FROM users u INNER JOIN tasks t ON u.id = t.user_id;

-- LEFT JOIN: всі з лівої, NULL якщо немає в правій
SELECT u.name, COUNT(t.id) as task_count
FROM users u LEFT JOIN tasks t ON u.id = t.user_id
GROUP BY u.id, u.name;

-- FULL OUTER JOIN: всі з обох, NULL де немає збігу

-- SELF JOIN: таблиця з собою (наприклад менеджер → підлеглі)
SELECT e.name, m.name as manager
FROM employees e LEFT JOIN employees m ON e.manager_id = m.id;
```

**Window Functions**
```sql
-- ROW_NUMBER: нумерація в межах групи
SELECT
  task_id, user_id, title, created_at,
  ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) as rn
FROM tasks;

-- Топ 3 задачі по кожному юзеру
SELECT * FROM (
  SELECT *, ROW_NUMBER() OVER (PARTITION BY user_id ORDER BY created_at DESC) as rn
  FROM tasks
) t WHERE rn <= 3;

-- LEAD/LAG: доступ до сусідніх рядків
SELECT
  date,
  revenue,
  LAG(revenue) OVER (ORDER BY date) as prev_revenue,
  revenue - LAG(revenue) OVER (ORDER BY date) as delta
FROM daily_revenue;

-- Running total
SELECT date, revenue, SUM(revenue) OVER (ORDER BY date) as cumulative
FROM daily_revenue;
```

**CTE та рекурсивні CTE**
```sql
-- Звичайний CTE
WITH active_users AS (
  SELECT id, name FROM users WHERE last_login > NOW() - INTERVAL '30 days'
),
user_task_counts AS (
  SELECT user_id, COUNT(*) as cnt FROM tasks GROUP BY user_id
)
SELECT au.name, utc.cnt
FROM active_users au
LEFT JOIN user_task_counts utc ON au.id = utc.user_id;

-- Рекурсивний CTE: дерево категорій
WITH RECURSIVE category_tree AS (
  -- Base case: кореневі категорії
  SELECT id, name, parent_id, 0 as depth
  FROM categories WHERE parent_id IS NULL

  UNION ALL

  -- Рекурсія: дочірні
  SELECT c.id, c.name, c.parent_id, ct.depth + 1
  FROM categories c
  INNER JOIN category_tree ct ON c.parent_id = ct.id
)
SELECT * FROM category_tree ORDER BY depth, name;
```

**ACID та Transactions**
```sql
-- Транзакція: атомарна одиниця роботи
BEGIN;
  UPDATE accounts SET balance = balance - 100 WHERE id = 1;
  UPDATE accounts SET balance = balance + 100 WHERE id = 2;
  -- Якщо будь-який рядок падає — обидва зміни скасовуються
COMMIT;
-- або ROLLBACK; при помилці

-- Isolation levels
SET TRANSACTION ISOLATION LEVEL SERIALIZABLE;
-- READ COMMITTED (default PostgreSQL): бачить тільки committed дані
-- REPEATABLE READ: гарантує що прочитані рядки не змінились
-- SERIALIZABLE: найсуворіший, транзакції ніби виконуються послідовно

-- SELECT FOR UPDATE: блокує рядки для оновлення
BEGIN;
SELECT balance FROM accounts WHERE id = 1 FOR UPDATE; -- lock
UPDATE accounts SET balance = balance - 100 WHERE id = 1;
COMMIT;
```

**Практичне завдання**
Написати наступні запити для Task Manager БД:
1. Топ 5 юзерів за кількістю виконаних задач цього місяця
2. Задачі зі статистикою: кількість виконаних/невиконаних, середній час виконання
3. Рекурсивне дерево: `sub_tasks` таблиця (задача може мати підзадачі)
4. Транзакція: перемістити задачу в інший проєкт + зберегти в `task_history`

---

### Модуль 6.2 — PostgreSQL специфіка, індекси, оптимізація

**Що конкретно вивчити**

**Типи індексів**
- **B-tree** (default): рівність, порівняння `<`, `>`, `BETWEEN`, `LIKE 'prefix%'`
- **Hash**: тільки рівність `=`, трохи швидший за B-tree для рівності
- **GIN** (Generalized Inverted Index): масиви, JSONB, повнотекстовий пошук
- **GiST**: геометрія, IP адреси, range types
- **BRIN** (Block Range INdex): дуже великі таблиці з фізично впорядкованими даними (timestamps)

```sql
-- Partial index: індексує тільки підмножину рядків
CREATE INDEX idx_tasks_pending ON tasks(user_id) WHERE status = 'pending';

-- Expression index
CREATE INDEX idx_users_email_lower ON users(LOWER(email));
-- Тепер: WHERE LOWER(email) = 'user@example.com' використає індекс

-- Composite index — порядок важливий!
CREATE INDEX idx_tasks_user_status_date ON tasks(user_id, status, created_at DESC);
-- Корисний для: WHERE user_id = ? AND status = ? ORDER BY created_at DESC
-- Не корисний для: WHERE status = ? (не перший стовпець)
```

**EXPLAIN ANALYZE**
```sql
EXPLAIN ANALYZE
SELECT * FROM tasks WHERE user_id = '...' AND status = 'pending' ORDER BY created_at DESC LIMIT 10;

-- Що шукати:
-- Seq Scan: перебір всієї таблиці (підозріло на великій таблиці)
-- Index Scan: використання індексу (добре)
-- Bitmap Heap Scan: гібрид (часто добре)
-- cost=0.00..25.88: приблизна вартість
-- actual time=0.023..1.245: реальний час в ms
-- rows=1000: кількість рядків
-- Buffers: hit=N — N блоків з кешу (добре), read=N — з диска (повільно)
```

**PostgreSQL специфіка**
```sql
-- JSONB оператори
SELECT * FROM tasks WHERE metadata @> '{"priority": "high"}'; -- contains
SELECT metadata->>'priority' FROM tasks;  -- get field as text
SELECT metadata->'tags' FROM tasks;        -- get field as JSONB

-- Повнотекстовий пошук
ALTER TABLE tasks ADD COLUMN search_vector TSVECTOR
  GENERATED ALWAYS AS (to_tsvector('english', title || ' ' || COALESCE(description, ''))) STORED;
CREATE INDEX idx_tasks_search ON tasks USING GIN(search_vector);

SELECT * FROM tasks WHERE search_vector @@ plainto_tsquery('english', 'fix bug');
-- ILIKE '%pattern%' — не використовує індекс, повільно!

-- LISTEN/NOTIFY для real-time
LISTEN task_updates;
NOTIFY task_updates, '{"taskId": "123", "status": "done"}';
-- Node.js через pg: client.on('notification', handler)
```

**Практичне завдання**
1. Знайти у Task Manager API повільний запит (через `pg_stat_statements` або `EXPLAIN ANALYZE`), додати правильний індекс та виміряти покращення
2. Реалізувати повнотекстовий пошук задач з ранжуванням результатів (`ts_rank`)

---

### Модуль 6.3 — Prisma ORM

**Що конкретно вивчити**

**Schema та relations**
```prisma
model User {
  id        String   @id @default(cuid())
  email     String   @unique
  tasks     Task[]   // one-to-many
  profile   Profile? // one-to-one (optional)
  createdAt DateTime @default(now())
}

model Task {
  id       String   @id @default(cuid())
  title    String
  userId   String
  user     User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  tags     Tag[]    @relation("TaskTags") // many-to-many
}

model Tag {
  id    String @id @default(cuid())
  name  String @unique
  tasks Task[] @relation("TaskTags")
}
// Prisma автоматично створює pivot table _TaskTags
```

**Prisma Client**
```typescript
// Складні запити
const tasks = await prisma.task.findMany({
  where: {
    userId: session.userId,
    status: { in: ['pending', 'in_progress'] },
    dueDate: { lte: new Date() }, // прострочені
    title: { contains: searchQuery, mode: 'insensitive' }
  },
  include: {
    tags: { select: { id: true, name: true } }, // не всі поля
    _count: { select: { comments: true } }
  },
  orderBy: [{ dueDate: 'asc' }, { createdAt: 'desc' }],
  take: 20,
  skip: cursor ? 1 : 0,
  cursor: cursor ? { id: cursor } : undefined
});

// Транзакція
await prisma.$transaction([
  prisma.task.update({ where: { id }, data: { status: 'done' } }),
  prisma.activityLog.create({ data: { userId, action: 'task_completed', taskId: id } })
]);

// Interactive transaction (з помилками)
await prisma.$transaction(async (tx) => {
  const task = await tx.task.findUniqueOrThrow({ where: { id } });
  if (task.userId !== userId) throw new Error('Forbidden');
  return tx.task.delete({ where: { id } });
});
```

---

### Модуль 6.4 — Redis та кешування

**Що конкретно вивчити**

**Структури даних Redis**
```bash
# String
SET user:1:name "John" EX 3600  # з TTL 1 годину
INCR page:views                  # атомарний лічильник

# Hash
HSET user:1 name "John" age "30"
HGET user:1 name
HMGET user:1 name age

# List (черга)
LPUSH queue:tasks "task1"    # push зліва
RPOP queue:tasks             # pop справа (FIFO)
LRANGE queue:tasks 0 -1      # всі елементи

# Set
SADD user:1:roles "admin" "editor"
SISMEMBER user:1:roles "admin"  # O(1)
SMEMBERS user:1:roles

# Sorted Set (рейтинги, leaderboards)
ZADD leaderboard 1000 "user:1"
ZADD leaderboard 850 "user:2"
ZRANGE leaderboard 0 9 WITHSCORES REV  # top 10

# TTL management
TTL key          # секунд до закінчення
EXPIRE key 300   # встановити TTL
PERSIST key      # видалити TTL
```

**Caching patterns**
```typescript
// Cache-Aside (Lazy Loading) — найпоширеніший
async function getUser(id: string) {
  const cached = await redis.get(`user:${id}`);
  if (cached) return JSON.parse(cached);

  const user = await prisma.user.findUnique({ where: { id } });
  if (user) await redis.setex(`user:${id}`, 3600, JSON.stringify(user));
  return user;
}

// Invalidation при оновленні
async function updateUser(id: string, data: Partial<User>) {
  const user = await prisma.user.update({ where: { id }, data });
  await redis.del(`user:${id}`); // видалити кеш
  return user;
}

// Rate Limiting через Sliding Window
async function rateLimit(key: string, limit: number, windowSec: number) {
  const now = Date.now();
  const windowStart = now - windowSec * 1000;

  const pipe = redis.pipeline();
  pipe.zremrangebyscore(key, 0, windowStart); // видалити старі
  pipe.zadd(key, now, `${now}`);              // додати поточний
  pipe.zcard(key);                            // порахувати
  pipe.expire(key, windowSec);               // TTL
  const results = await pipe.exec();
  const count = results[2][1] as number;
  return count <= limit;
}
```

**Практичне завдання**
Додати до Task Manager API:
1. Кешування `GET /users/:id` через Cache-Aside, TTL 1 год, інвалідація при PATCH
2. Rate limiting: 100 запитів на хвилину по IP
3. Distributed lock при паралельній обробці задач

---

# Фаза 7 — Безпека

🎯 **Мета фази**
Написати захищений код — це не опція. Зрозуміти атаки, правильно реалізувати аутентифікацію.

🗂️ **Наскрізний проєкт фази — Аудит та захист Task Manager API**
Пройти OWASP checklist по своєму API і виправити всі вразливості. Реалізувати повну систему auth з JWT Refresh Token Rotation.

---

### Модуль 7.1 — OWASP Top 10 та атаки

**Що конкретно вивчити**

**Injection**
```typescript
// SQL Injection — ЗАВЖДИ параметризовані запити
// Небезпечно:
db.query(`SELECT * FROM users WHERE email = '${email}'`);
// Безпечно:
db.query('SELECT * FROM users WHERE email = $1', [email]);
// Prisma захищає автоматично

// NoSQL Injection (MongoDB)
// Небезпечно:
User.find({ email: req.body.email }); // якщо body = { email: { $gt: "" } }
// Безпечно — валідувати через Zod

// Command Injection
// Небезпечно:
exec(`convert ${filename} output.png`);
// Безпечно:
execFile('convert', [filename, 'output.png']);
```

**XSS (Cross-Site Scripting)**
```typescript
// Stored XSS: зберегти script в БД, потім відобразити
// DOM-based XSS: innerHTML = userInput — небезпечно!
element.textContent = userInput; // безпечно, не парсить HTML

// DOMPurify для HTML що дозволено вставляти
import DOMPurify from 'dompurify';
element.innerHTML = DOMPurify.sanitize(userHtml);

// CSP Header — останній рубіж оборони
res.setHeader('Content-Security-Policy',
  "default-src 'self'; script-src 'self' 'nonce-{random}'; style-src 'self'"
);
```

**CSRF**
```typescript
// SameSite cookies: браузер не відправляє cookies з інших сайтів
res.cookie('session', token, {
  httpOnly: true,
  secure: true,
  sameSite: 'strict' // або 'lax' для GET запитів
});
// SameSite=strict: CSRF захист вбудований в браузер
// Для API з Authorization header — CSRF не актуальний
```

**IDOR (Insecure Direct Object Reference)**
```typescript
// Небезпечно: будь-хто може отримати будь-яку задачу
app.get('/tasks/:id', async (req, res) => {
  const task = await db.tasks.findById(req.params.id);
  res.json(task);
});

// Безпечно: перевіряти ownership
app.get('/tasks/:id', authenticate, async (req, res) => {
  const task = await db.tasks.findOne({
    id: req.params.id,
    userId: req.user.id // обов'язково!
  });
  if (!task) return res.status(404).json({ error: 'Not found' });
  res.json(task);
});
```

**Практичне завдання**
Зробити security review свого API:
1. Перевірити всі endpoints на IDOR — чи є перевірка ownership?
2. Запустити `npm audit` та виправити всі critical/high вразливості
3. Додати helmet.js для security headers
4. Перевірити через OWASP ZAP (безкоштовний сканер)

---

### Модуль 7.2 — Auth, JWT, OAuth

**Що конкретно вивчити**

**JWT структура**
```
header.payload.signature
eyJhbGciOiJSUzI1NiJ9.eyJzdWIiOiJ1c2VyXzEyMyIsImV4cCI6MTcwMDAwMDAwMH0.signature
```
- Header: `{ "alg": "RS256", "typ": "JWT" }`
- Payload: `{ "sub": "user_123", "iat": 1700000000, "exp": 1700003600, "jti": "unique-id" }`
- Signature: HMAC-SHA256 або RSA підпис header+payload

**HS256 vs RS256**
- HS256: один секретний ключ — і для підписання і для перевірки. Простіше але небезпечніше у мікросервісах
- RS256: приватний ключ підписує (тільки auth сервер), публічний ключ перевіряє (будь-який мікросервіс). Безпечніше

**Access + Refresh Token pattern**
```typescript
// Access Token: 15 хвилин, зберігається в пам'яті (не localStorage!)
// Refresh Token: 30 днів, зберігається в httpOnly cookie

// Login
const accessToken = jwt.sign({ sub: user.id }, ACCESS_SECRET, { expiresIn: '15m' });
const refreshToken = jwt.sign({ sub: user.id, jti: randomUUID() }, REFRESH_SECRET, { expiresIn: '30d' });

// Зберегти refresh token hash у БД для валідації
await db.refreshTokens.create({ userId: user.id, tokenHash: hash(refreshToken), expiresAt });

res.cookie('refreshToken', refreshToken, {
  httpOnly: true, // JavaScript не може прочитати
  secure: true,   // тільки HTTPS
  sameSite: 'strict',
  maxAge: 30 * 24 * 60 * 60 * 1000
});
res.json({ accessToken }); // у body, клієнт зберігає в пам'яті

// Refresh endpoint
app.post('/auth/refresh', async (req, res) => {
  const { refreshToken } = req.cookies;
  const payload = jwt.verify(refreshToken, REFRESH_SECRET);
  const stored = await db.refreshTokens.findByUserId(payload.sub);

  if (!stored || !compare(refreshToken, stored.tokenHash)) {
    throw new UnauthorizedError('Invalid refresh token');
  }

  // Token Rotation: старий видаляємо, видаємо новий
  await db.refreshTokens.delete(stored.id);
  const newAccessToken = jwt.sign({ sub: payload.sub }, ACCESS_SECRET, { expiresIn: '15m' });
  const newRefreshToken = jwt.sign({ sub: payload.sub, jti: randomUUID() }, REFRESH_SECRET, { expiresIn: '30d' });
  await db.refreshTokens.create({ userId: payload.sub, tokenHash: hash(newRefreshToken) });

  res.cookie('refreshToken', newRefreshToken, { httpOnly: true, secure: true, sameSite: 'strict' });
  res.json({ accessToken: newAccessToken });
});
```

**Паролі — Argon2id**
```typescript
import argon2 from '@node-rs/argon2';
// Argon2id: memory-hard, стійкий до GPU/ASIC атак
// bcrypt: застарілий (bcrypt обмежений 72 байтами!)
// MD5/SHA: ніколи для паролів

const hash = await argon2.hash(password, {
  type: argon2.Algorithm.Argon2id,
  memoryCost: 65536, // 64 MB
  timeCost: 3,
  parallelism: 4
});

const valid = await argon2.verify(hash, password);
```

**Практичне завдання**
Замінити просту auth у Task Manager API на повну систему:
1. Argon2id для паролів
2. RS256 JWT (генерувати ключову пару через `openssl`)
3. Access + Refresh Token rotation
4. Logout: видалити refresh token з БД + httpOnly cookie

---

# Фаза 8 — React та Next.js

🎯 **Мета фази**
Зрозуміти React на рівні движка (Fiber, Reconciliation), навчитись писати оптимальні компоненти і побудувати повноцінний frontend для Task Manager.

🗂️ **Наскрізний проєкт фази — Task Manager Frontend (React/Next.js)**
Повноцінний frontend для нашого API: список задач, канбан дошка, drag & drop, темна тема, real-time оновлення через SSE. Це головний проєкт для портфоліо.

---

### Модуль 8.1 — React під капотом та хуки

**Що конкретно вивчити**

**Fiber Architecture**
- Fiber node: внутрішнє представлення компонента (doubly linked list)
- Render phase: знайти що змінилось (можна перервати, async)
- Commit phase: застосувати зміни до DOM (синхронна, не можна перервати)
- Reconciliation: порівняти попереднє дерево з новим, мінімальний набір змін

**Keys та diffing**
```jsx
// Без key — React порівнює за позицією
// Якщо додати елемент на початок — всі перемонтуються!
{items.map(item => <Item key={item.id} {...item} />)}
// key: стабільний унікальний ID, не index (якщо список сортується/фільтрується)
```

**Hooks детально**
```typescript
// useState
const [state, setState] = useState(initialValue);
// Функціональне оновлення — завжди для залежних від попереднього стану
setState(prev => prev + 1); // правильно
setState(state + 1);        // може бути stale якщо кілька оновлень в batch

// useEffect cleanup
useEffect(() => {
  const timer = setInterval(() => {}, 1000);
  const handler = () => {};
  window.addEventListener('resize', handler);
  return () => {
    clearInterval(timer);
    window.removeEventListener('resize', handler);
  };
}, []);

// useRef
const ref = useRef<HTMLInputElement>(null);
ref.current?.focus(); // DOM ref
const countRef = useRef(0); // mutable value без ре-рендеру

// useMemo та useCallback
const sorted = useMemo(() => [...items].sort(comparator), [items, comparator]);
const handleClick = useCallback((id: string) => { /* */ }, [dependency]);
// Не зловживати! Профілювати спочатку, оптимізувати потім

// useReducer для складного стану
type Action =
  | { type: 'INCREMENT' }
  | { type: 'SET_VALUE'; payload: number };

function reducer(state: number, action: Action): number {
  switch (action.type) {
    case 'INCREMENT': return state + 1;
    case 'SET_VALUE': return action.payload;
  }
}
const [count, dispatch] = useReducer(reducer, 0);

// useTransition — низькопріоритетні оновлення (не блокують UI)
const [isPending, startTransition] = useTransition();
startTransition(() => {
  setSearchResults(expensiveFilter(query)); // не блокує typing
});
```

**Оптимізація**
```typescript
// React.memo
const TaskCard = React.memo(({ task }: { task: Task }) => {
  return <div>{task.title}</div>;
}, (prevProps, nextProps) => prevProps.task.id === nextProps.task.id);
// Не мемоізувати все — тільки якщо доведено через Profiler

// Lazy loading
const KanbanBoard = React.lazy(() => import('./KanbanBoard'));
<Suspense fallback={<Skeleton />}>
  <KanbanBoard />
</Suspense>

// Error Boundary (тільки class component)
class ErrorBoundary extends React.Component {
  state = { hasError: false };
  static getDerivedStateFromError() { return { hasError: true }; }
  componentDidCatch(error, info) { reportError(error, info); }
  render() {
    if (this.state.hasError) return <ErrorFallback />;
    return this.props.children;
  }
}
```

---

### Модуль 8.2 — State management та Data Fetching

**Що конкретно вивчити**

**TanStack Query**
```typescript
// Server state (що зберігається на сервері — більшість даних!)
const { data: tasks, isLoading, error } = useQuery({
  queryKey: ['tasks', { status, userId }], // ключ кешу
  queryFn: () => api.getTasks({ status, userId }),
  staleTime: 30_000,    // 30 сек. вважати свіжим
  gcTime: 5 * 60_000,  // 5 хв. зберігати в кеші неактивний
});

// Mutation з optimistic update
const { mutate: updateTask } = useMutation({
  mutationFn: api.updateTask,
  onMutate: async (newTask) => {
    await queryClient.cancelQueries({ queryKey: ['tasks'] });
    const prev = queryClient.getQueryData(['tasks']);
    // Оновити UI одразу, не чекаючи сервер
    queryClient.setQueryData(['tasks'], (old) =>
      old.map(t => t.id === newTask.id ? { ...t, ...newTask } : t)
    );
    return { prev }; // для rollback
  },
  onError: (err, _, context) => {
    queryClient.setQueryData(['tasks'], context.prev); // rollback
  },
  onSettled: () => {
    queryClient.invalidateQueries({ queryKey: ['tasks'] }); // refetch
  }
});

// Infinite scroll
const { data, fetchNextPage, hasNextPage } = useInfiniteQuery({
  queryKey: ['tasks'],
  queryFn: ({ pageParam }) => api.getTasks({ cursor: pageParam }),
  getNextPageParam: (lastPage) => lastPage.nextCursor,
});
```

**Zustand для client state**
```typescript
// Тільки для справжнього UI стану: поточна вкладка, вибрані елементи, sidebar open/close
interface UIStore {
  sidebarOpen: boolean;
  selectedTaskIds: Set<string>;
  toggleSidebar: () => void;
  selectTask: (id: string) => void;
  clearSelection: () => void;
}

const useUIStore = create<UIStore>((set) => ({
  sidebarOpen: true,
  selectedTaskIds: new Set(),
  toggleSidebar: () => set(s => ({ sidebarOpen: !s.sidebarOpen })),
  selectTask: (id) => set(s => ({ selectedTaskIds: new Set([...s.selectedTaskIds, id]) })),
  clearSelection: () => set({ selectedTaskIds: new Set() }),
}));

// Selector для запобігання зайвих ре-рендерів
const sidebarOpen = useUIStore(s => s.sidebarOpen); // ре-рендер тільки при зміні sidebarOpen
```

---

### Модуль 8.3 — Next.js 15 App Router

**Що конкретно вивчити**

**Server Components vs Client Components**
```typescript
// Server Component (default у App Router) — немає useState, useEffect, handlers
// Переваги: даних з БД прямо, без API round-trip, менший JS bundle
async function TaskList() {
  const tasks = await prisma.task.findMany(); // прямо в компоненті!
  return <ul>{tasks.map(t => <TaskItem key={t.id} task={t} />)}</ul>;
}

// Client Component — потрібен для інтерактивності
'use client';
function TaskFilter({ onFilter }: { onFilter: (status: string) => void }) {
  const [selected, setSelected] = useState('all');
  return <select onChange={e => { setSelected(e.target.value); onFilter(e.target.value); }}>...</select>;
}

// Правило: push 'use client' якомога нижче в дереві
```

**Server Actions**
```typescript
// Мутації без API routes!
'use server';
async function createTask(formData: FormData) {
  const session = await getServerSession();
  if (!session) throw new Error('Unauthorized');

  const data = CreateTaskSchema.parse(Object.fromEntries(formData));
  const task = await prisma.task.create({ data: { ...data, userId: session.user.id } });
  revalidatePath('/tasks'); // переперендерити сторінку
  return task;
}

// У компоненті
<form action={createTask}>
  <input name="title" />
  <button type="submit">Create</button>
</form>
```

**Streaming та Suspense**
```typescript
// Завантажувати частини сторінки паралельно
export default function Page() {
  return (
    <div>
      <h1>Dashboard</h1>
      <Suspense fallback={<TasksSkeleton />}>
        <TaskList /> {/* завантажується асинхронно */}
      </Suspense>
      <Suspense fallback={<StatsSkeleton />}>
        <Stats /> {/* завантажується паралельно, не чекає TaskList */}
      </Suspense>
    </div>
  );
}
```

**Практичне завдання**
Побудувати Task Manager Frontend:
1. Dashboard: статистика через Server Components, SSR
2. Kanban board: drag & drop (dnd-kit), optimistic updates через TanStack Query
3. Real-time: SSE endpoint в API → EventSource на клієнті → оновлення через queryClient
4. Infinite scroll для списку задач
5. Search: debounced через `useDeferredValue`

---

# Фаза 9 — Vue 3 та Nuxt 4

🎯 **Мета фази**
Vue — другий за популярністю frontend фреймворк. Знаючи React, вивчити Vue значно легше. Побудуємо альтернативний frontend для Task Manager.

🗂️ **Наскрізний проєкт фази — Task Manager Vue/Nuxt frontend**
Паралельна реалізація того самого Task Manager frontend на Vue 3 + Nuxt 4. Порівняти підходи з React.

---

### Модуль 9.1 — Vue 3 Reactivity та Composition API

**Що конкретно вивчити**

**Reactivity system**
```typescript
// ref — для примітивів та будь-чого (рекомендований)
const count = ref(0);
count.value++; // .value потрібен у JS
// У template: {{ count }} (auto-unwrap, .value не потрібен)

// reactive — для об'єктів (обмеження: не можна reassign!)
const state = reactive({ count: 0, name: '' });
state.count++; // без .value
// Не можна: state = { count: 1 } — втрата реактивності
// Деструктуризація теж ламає: const { count } = state — не реактивно!
// Правильно: const { count } = toRefs(state)

// shallowRef: тільки поверхнева реактивність (для великих об'єктів)
const bigData = shallowRef({ nested: { value: 1 } });
// bigData.value.nested.value = 2 — НЕ тригерить оновлення
// bigData.value = newBigData — тригерить

// computed
const doubleCount = computed(() => count.value * 2);
// Lazy та cached: перераховується тільки якщо залежності змінились
const writableComputed = computed({
  get: () => count.value,
  set: (val) => { count.value = val; }
});
```

**watch vs watchEffect**
```typescript
// watch: явні залежності, доступ до старого значення
watch(count, (newVal, oldVal) => {
  console.log(newVal, oldVal);
}, { immediate: true, deep: true });

watch([count, name], ([newCount, newName]) => { /* */ });

// watchEffect: автоматичний трекінг залежностей
const stop = watchEffect((onCleanup) => {
  const handler = () => {};
  window.addEventListener('resize', handler);
  onCleanup(() => window.removeEventListener('resize', handler));
});
// Запускається одразу (як immediate: true)
// stop() — зупинити вотчер
```

**Composition API та composables**
```typescript
// composables/useTaskSearch.ts
export function useTaskSearch(tasks: Ref<Task[]>) {
  const query = ref('');
  const results = computed(() =>
    tasks.value.filter(t => t.title.toLowerCase().includes(query.value.toLowerCase()))
  );
  return { query, results };
}

// <script setup>
const { data: tasks } = await useFetch('/api/tasks');
const { query, results } = useTaskSearch(tasks);

// defineProps та defineEmits (компайл-тайм макроси, не треба import)
const props = defineProps<{
  task: Task;
  editable?: boolean;
}>();
const emit = defineEmits<{
  update: [task: Task];
  delete: [id: string];
}>();
```

**v-model на компонентах**
```typescript
// Батько
<CustomInput v-model="name" />
// Еквівалентно: <CustomInput :modelValue="name" @update:modelValue="name = $event" />

// CustomInput.vue
const props = defineProps<{ modelValue: string }>();
const emit = defineEmits<{ 'update:modelValue': [value: string] }>();
// <input :value="props.modelValue" @input="emit('update:modelValue', $event.target.value)">

// Multiple v-model
<DatePicker v-model:start="startDate" v-model:end="endDate" />
```

---

### Модуль 9.2 — Pinia, Vue Router, Nuxt 4

**Що конкретно вивчити**

**Pinia**
```typescript
// stores/useTaskStore.ts
export const useTaskStore = defineStore('tasks', () => {
  // Setup syntax (рекомендований)
  const tasks = ref<Task[]>([]);
  const loading = ref(false);

  const doneTasks = computed(() => tasks.value.filter(t => t.status === 'done'));

  async function fetchTasks() {
    loading.value = true;
    try {
      tasks.value = await $fetch('/api/tasks');
    } finally {
      loading.value = false;
    }
  }

  return { tasks, loading, doneTasks, fetchTasks };
});

// Використання
const taskStore = useTaskStore();
const { tasks, doneTasks } = storeToRefs(taskStore); // реактивно!
taskStore.fetchTasks();
```

**Navigation Guards**
```typescript
// router/index.ts
router.beforeEach(async (to, from) => {
  const authStore = useAuthStore();
  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
    return { name: 'login', query: { redirect: to.fullPath } };
  }
});

// Per-route guard
const routes = [{
  path: '/admin',
  component: AdminPanel,
  meta: { requiresAuth: true, roles: ['admin'] },
  beforeEnter: (to) => {
    if (!hasRole('admin')) return { name: 'forbidden' };
  }
}];
```

**Nuxt 4 специфіка**
```typescript
// useFetch — SSR aware, дедуплікація запитів
const { data: tasks, refresh } = await useFetch('/api/tasks', {
  key: 'tasks-list',
  transform: (data) => data.items,
  watch: [filters] // refetch при зміні filters
});

// useAsyncData — для складної логіки
const { data } = await useAsyncData('user', async () => {
  const [user, preferences] = await Promise.all([
    $fetch('/api/user'),
    $fetch('/api/preferences')
  ]);
  return { user, preferences };
});

// server/api/tasks.get.ts — server routes
export default defineEventHandler(async (event) => {
  const query = getQuery(event);
  const session = await requireAuth(event);
  return prisma.task.findMany({ where: { userId: session.userId } });
});

// useHead для SEO
useHead({
  title: `${task.value?.title} | Task Manager`,
  meta: [{ name: 'description', content: task.value?.description }]
});
useSeoMeta({ ogTitle: task.value?.title, ogImage: '/og-image.jpg' });
```

---

# Фаза 10 — Тестування

🎯 **Мета фази**
Тести — страховка що дозволяє рефакторити без страху. Навчитись писати тести що реально знаходять баги.

🗂️ **Наскрізний проєкт фази — Покрити Task Manager тестами**
Unit тести для бізнес логіки, integration тести для API endpoints, E2E тести для критичних флоу через Playwright.

---

### Модуль 10.1 — Unit та Integration тести

**Що конкретно вивчити**

**Vitest (або Jest)**
```typescript
// describe/it/expect
describe('TaskService', () => {
  it('should create task with default status', async () => {
    const task = await taskService.create({ title: 'Test', userId: 'user1' });
    expect(task.status).toBe('pending');
    expect(task.title).toBe('Test');
    expect(task.id).toBeDefined();
  });

  it('should throw when title is empty', async () => {
    await expect(taskService.create({ title: '', userId: 'user1' }))
      .rejects.toThrow('Title is required');
  });
});

// Mocks
vi.mock('./emailService', () => ({
  sendEmail: vi.fn().mockResolvedValue({ sent: true })
}));

// Spy
const spy = vi.spyOn(emailService, 'sendEmail');
await taskService.markDone(taskId);
expect(spy).toHaveBeenCalledWith({ to: user.email, subject: 'Task completed' });

// Fake timers
vi.useFakeTimers();
vi.advanceTimersByTime(5000);
vi.useRealTimers();

// test.each
test.each([
  ['pending', false],
  ['done', true],
  ['cancelled', true],
])('task with status %s isFinished=%s', (status, expected) => {
  expect(isFinished({ status })).toBe(expected);
});
```

**API Integration Tests з Supertest**
```typescript
// Реальна БД (testcontainers) або SQLite in-memory
import request from 'supertest';
import { app } from '../src/app';

describe('POST /tasks', () => {
  let authToken: string;

  beforeAll(async () => {
    await db.migrate();
    authToken = await getAuthToken(); // реальна авторизація
  });

  afterEach(async () => {
    await db.truncate(['tasks']); // очистити після кожного тесту
  });

  it('creates task and returns 201', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ title: 'Buy groceries' });

    expect(res.status).toBe(201);
    expect(res.body.task.title).toBe('Buy groceries');
    expect(res.body.task.status).toBe('pending');

    // Перевірити що реально збережено в БД
    const task = await prisma.task.findUnique({ where: { id: res.body.task.id } });
    expect(task).not.toBeNull();
  });

  it('returns 422 for empty title', async () => {
    const res = await request(app)
      .post('/tasks')
      .set('Authorization', `Bearer ${authToken}`)
      .send({ title: '' });
    expect(res.status).toBe(422);
  });
});
```

**React Testing Library**
```typescript
// Тестуємо як користувач, не внутрішній стан
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { server } from '../mocks/server'; // MSW
import { http, HttpResponse } from 'msw';

test('user can create a task', async () => {
  const user = userEvent.setup();
  render(<TaskForm />);

  await user.type(screen.getByLabelText('Task title'), 'Buy groceries');
  await user.click(screen.getByRole('button', { name: 'Create task' }));

  await waitFor(() => {
    expect(screen.getByText('Task created successfully')).toBeInTheDocument();
  });
});

// MSW для мокання API
server.use(
  http.get('/api/tasks', () => HttpResponse.json([{ id: '1', title: 'Test' }]))
);
```

---

### Модуль 10.2 — E2E з Playwright

**Що конкретно вивчити**

**Page Object Model**
```typescript
// pages/TasksPage.ts
class TasksPage {
  constructor(private page: Page) {}

  async goto() { await this.page.goto('/tasks'); }

  async createTask(title: string) {
    await this.page.getByRole('button', { name: 'New task' }).click();
    await this.page.getByLabel('Task title').fill(title);
    await this.page.getByRole('button', { name: 'Create' }).click();
  }

  async getTaskByTitle(title: string) {
    return this.page.getByRole('listitem').filter({ hasText: title });
  }
}

// tests/tasks.spec.ts
test('user can create and complete a task', async ({ page }) => {
  const tasksPage = new TasksPage(page);
  await tasksPage.goto();
  await tasksPage.createTask('Buy groceries');

  const task = await tasksPage.getTaskByTitle('Buy groceries');
  await expect(task).toBeVisible();
  await task.getByRole('checkbox').click();
  await expect(task).toHaveClass(/completed/);
});
```

**Network interception та fixtures**
```typescript
// Мокати API відповіді
await page.route('/api/tasks', route =>
  route.fulfill({ json: [{ id: '1', title: 'Mocked task' }] })
);

// Fixtures — підготовка стану
const test = base.extend({
  authenticatedPage: async ({ page }, use) => {
    await page.goto('/login');
    await page.fill('[name=email]', 'test@test.com');
    await page.fill('[name=password]', 'password123');
    await page.click('button[type=submit]');
    await page.waitForURL('/dashboard');
    await use(page);
  }
});

test.use({ storageState: 'auth.json' }); // зберегти auth state
```

**Практичне завдання**
1. Unit тести для TaskService (80%+ coverage): create, update, delete, validation
2. Integration тести для API: auth flow, CRUD endpoints
3. E2E: login → create task → mark done → logout (критичний шлях)

---

# Фаза 11 — Docker та DevOps

🎯 **Мета фази**
Контейнеризувати Task Manager і налаштувати CI/CD пайплайн — від push до автоматичного деплою.

🗂️ **Наскрізний проєкт фази — Production-ready деплой Task Manager**
Docker + docker-compose для локальної розробки, GitHub Actions CI/CD, деплой на VPS з Nginx та SSL.

---

### Модуль 11.1 — Docker

**Що конкретно вивчити**

**Dockerfile — multi-stage build**
```dockerfile
# Stage 1: build
FROM node:20-alpine AS builder
WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production && npm cache clean --force

FROM node:20-alpine AS development
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .

FROM builder AS production
# Запускати від non-root user (безпека!)
RUN addgroup -g 1001 -S nodejs && adduser -S nextjs -u 1001
COPY --from=development --chown=nextjs:nodejs /app/dist ./dist
COPY --from=builder /app/node_modules ./node_modules
USER nextjs
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s CMD wget -qO- http://localhost:3000/health || exit 1
CMD ["node", "dist/main.js"]
```

**docker-compose.yml**
```yaml
services:
  api:
    build: { context: ., target: development }
    volumes: ["./src:/app/src"] # hot reload
    ports: ["3000:3000"]
    environment:
      DATABASE_URL: postgresql://postgres:password@postgres:5432/taskmanager
      REDIS_URL: redis://redis:6379
    depends_on:
      postgres: { condition: service_healthy }
      redis: { condition: service_healthy }

  postgres:
    image: postgres:16-alpine
    volumes: ["postgres_data:/var/lib/postgresql/data"]
    environment:
      POSTGRES_DB: taskmanager
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U postgres"]
      interval: 5s
      timeout: 5s
      retries: 5

  redis:
    image: redis:7-alpine
    healthcheck:
      test: ["CMD", "redis-cli", "ping"]

volumes:
  postgres_data:
```

---

### Модуль 11.2 — GitHub Actions та CI/CD

**Що конкретно вивчити**

**CI Pipeline**
```yaml
# .github/workflows/ci.yml
name: CI
on:
  push: { branches: [main] }
  pull_request: { branches: [main] }

jobs:
  test:
    runs-on: ubuntu-latest
    services:
      postgres:
        image: postgres:16
        env: { POSTGRES_PASSWORD: postgres }
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    steps:
      - uses: actions/checkout@v4
      - uses: actions/setup-node@v4
        with: { node-version: '20', cache: 'npm' }
      - run: npm ci
      - run: npm run typecheck
      - run: npm run lint
      - run: npm test
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
      - name: Upload coverage
        uses: codecov/codecov-action@v3

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - name: Build Docker image
        run: docker build --target production -t task-manager:${{ github.sha }} .
      - name: Push to registry
        run: |
          docker tag task-manager:${{ github.sha }} ghcr.io/${{ github.repository }}:${{ github.sha }}
          docker push ghcr.io/${{ github.repository }}:${{ github.sha }}
```

**Практичне завдання**
1. Написати Dockerfile для Task Manager API (multi-stage, non-root user)
2. docker-compose для локальної розробки (API + PostgreSQL + Redis)
3. GitHub Actions: при PR запускати tests + typecheck, при merge в main — build і push Docker image
4. Задеплоїти на VPS: Nginx як reverse proxy, SSL через Certbot, автоматичний pull нового Docker image

---

# Фаза 12 — Моніторинг та Observability

🎯 **Мета фази**
"Задеплоїв і молюсь" — не підхід. Знати що відбувається в production через метрики, логи та трейси.

---

### Модуль 12.1 — Prometheus, Grafana, Loki

**Що конкретно вивчити**

**Метрики через prom-client**
```typescript
import { Counter, Histogram, Registry } from 'prom-client';

const httpRequestDuration = new Histogram({
  name: 'http_request_duration_seconds',
  help: 'Duration of HTTP requests in seconds',
  labelNames: ['method', 'route', 'status_code'],
  buckets: [0.001, 0.005, 0.015, 0.05, 0.1, 0.5, 1, 2, 5]
});

const httpRequestsTotal = new Counter({
  name: 'http_requests_total',
  help: 'Total number of HTTP requests',
  labelNames: ['method', 'route', 'status_code']
});

// Middleware
app.use((req, res, next) => {
  const end = httpRequestDuration.startTimer();
  res.on('finish', () => {
    const labels = { method: req.method, route: req.route?.path, status_code: res.statusCode };
    end(labels);
    httpRequestsTotal.inc(labels);
  });
  next();
});

// /metrics endpoint для Prometheus
app.get('/metrics', async (req, res) => {
  res.set('Content-Type', register.contentType);
  res.end(await register.metrics());
});
```

**PromQL запити**
```promql
# RPS
rate(http_requests_total[5m])

# 95th percentile latency
histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))

# Error rate
rate(http_requests_total{status_code=~"5.."}[5m]) /
rate(http_requests_total[5m])
```

**Структуроване логування через Pino**
```typescript
import pino from 'pino';
const logger = pino({ level: 'info' });

// Structured JSON logs — легко шукати через Loki
logger.info({ userId: req.user.id, taskId, action: 'task_created' }, 'Task created');
// {"level":30,"time":1234567890,"userId":"u1","taskId":"t1","action":"task_created","msg":"Task created"}

// Correlation ID для трасування запиту
const requestLogger = logger.child({ requestId: randomUUID() });
```

**Практичне завдання**
1. Додати prom-client до Task Manager API: метрики HTTP запитів, активних юзерів, розміру черги
2. docker-compose з Prometheus + Grafana
3. Grafana дашборд: RPS, error rate, p95 latency, активні юзери

---

# Фаза 13 — Performance та Web Vitals

🎯 **Мета фази**
Оптимізувати Task Manager frontend до "відмінних" показників Core Web Vitals.

---

### Модуль 13.1 — Core Web Vitals та оптимізація

**Що конкретно вивчити**

**Метрики**
- **LCP** (Largest Contentful Paint) < 2.5s: hero image або H1 заголовок
  - Виправлення: `preload` для hero image, `priority` в next/image, fast TTFB (< 600ms)
- **CLS** (Cumulative Layout Shift) < 0.1: зсуви контенту при завантаженні
  - Виправлення: завжди `width` + `height` на img, skeleton placeholders, `font-display: swap`
- **INP** (Interaction to Next Paint) < 200ms: час від кліку до відповіді UI
  - Виправлення: розбити довгі таски, `useTransition`, Web Workers для обчислень
- **TTFB** (Time to First Byte) < 600ms: час відповіді сервера
  - Виправлення: кешування, CDN, оптимізація запитів до БД

**Code splitting та Tree shaking**
```typescript
// Route-level splitting — Next.js робить автоматично

// Component-level splitting
const HeavyChart = dynamic(() => import('./Chart'), {
  loading: () => <Skeleton />,
  ssr: false // якщо не потрібен SSR
});

// Tree shaking — імпортуй конкретно, не все
import { debounce } from 'lodash/debounce'; // OK
import _ from 'lodash'; // BAD — весь lodash в bundle

// Bundle аналіз
// npx @next/bundle-analyzer
```

**Image оптимізація**
```typescript
// next/image: автоматично WebP/AVIF, responsive, lazy, blur placeholder
import Image from 'next/image';
<Image
  src="/hero.jpg"
  alt="Hero"
  width={1200}
  height={600}
  priority // для above-the-fold зображень (не lazy)
  placeholder="blur"
  blurDataURL="data:image/jpeg;base64,..."
/>
```

**Практичне завдання**
1. Запустити Lighthouse на Task Manager frontend
2. Досягти LCP < 2.5s, CLS < 0.1, INP < 200ms
3. Зменшити JS bundle на 30% через code splitting та tree shaking (порівняти через bundle analyzer)

---

# Фаза 14 — Архітектура та System Design

🎯 **Мета фази**
Перейти від "як написати функцію" до "як спроєктувати систему". Підготовка до System Design інтерв'ю.

---

### Модуль 14.1 — Design Patterns та Clean Architecture

**Що конкретно вивчити**

**SOLID практично**
```typescript
// S — Single Responsibility
// Погано: UserService що і авторизує і відправляє email і веде логи
class UserService {
  register(email: string, password: string) {
    // Validate, hash, save, send email, log — все в одному
  }
}
// Добре: розбити на UserRepository, EmailService, AuthService

// D — Dependency Inversion
interface EmailService { send(to: string, subject: string): Promise<void>; }
class TaskService {
  constructor(private emailService: EmailService) {} // залежність через інтерфейс
}
// У production: SmtpEmailService
// У тестах: MockEmailService
```

**Clean Architecture (Hexagonal)**
```
Domain (бізнес логіка) — без залежностей
  └── Application (use cases) — залежить від Domain
        └── Infrastructure (DB, HTTP, Email) — залежить від Application через interfaces
              └── Presentation (controllers, routes) — залежить від Application
```

**Repository Pattern**
```typescript
// Interface
interface TaskRepository {
  findById(id: string): Promise<Task | null>;
  findByUserId(userId: string, filters?: TaskFilters): Promise<Task[]>;
  save(task: Task): Promise<Task>;
  delete(id: string): Promise<void>;
}

// Реалізація
class PrismaTaskRepository implements TaskRepository {
  async findById(id: string) {
    return prisma.task.findUnique({ where: { id } });
  }
  // ...
}

// Use case
class CreateTaskUseCase {
  constructor(private taskRepo: TaskRepository) {}
  async execute(input: CreateTaskInput): Promise<Task> {
    const task = Task.create(input); // domain entity validation
    return this.taskRepo.save(task);
  }
}
```

---

### Модуль 14.2 — System Design

**Що конкретно вивчити**

**CAP Theorem**
- Consistency: всі вузли бачать одні й ті ж дані одночасно
- Availability: кожен запит отримує відповідь (не обов'язково актуальну)
- Partition Tolerance: система продовжує працювати при мережевих розривах
- **CP системи**: PostgreSQL, ZooKeeper — жертвують availability заради consistency
- **AP системи**: Cassandra, DynamoDB — жертвують consistency заради availability
- В реальності: partition tolerance обов'язкова, вибираєш між C та A

**Масштабування**
- Vertical scaling: більш потужний сервер (ліміт — найдорожчий сервер)
- Horizontal scaling: більше серверів (потребує stateless архітектури)
- Read replicas: replica для SELECT запитів, master для INSERT/UPDATE
- Database sharding: розбити таблицю по частинах (по user_id наприклад)
- Connection pooling: pgBouncer між застосунком та PostgreSQL

**Caching layers**
```
Запит від клієнта
  → CDN cache (статика, кеш HTML для static pages)
  → Application cache (Redis, in-memory для hot data)
  → Database query cache (pg_stat_statements, pgBouncer)
  → Database
```

**Проєктування систем — шаблон відповіді**
1. Уточнити вимоги (функціональні та нефункціональні)
2. Оцінити масштаб (MAU, RPS, розмір даних)
3. Визначити API (endpoints, payload)
4. Спроєктувати схему БД
5. High-level архітектура (компоненти та зв'язки)
6. Deep dive в критичні частини
7. Обговорити bottlenecks та trade-offs

**Практичне завдання**
Спроєктувати (на папері або Excalidraw) систему продажу квитків на концерти:
- 10 млн. користувачів, піковий трафік 50,000 RPS в момент відкриття продажів
- Гарантоване придбання одного квитка (не дублі)
- Описати: API, БД схему, кешування, як уникнути oversell

---

# Фаза 15 — Брокери повідомлень

🎯 **Мета фази**
Асинхронна комунікація між сервісами для надійності та масштабованості.

---

### Модуль 15.1 — Redis черги (BullMQ) та RabbitMQ

**Що конкретно вивчити**

**BullMQ**
```typescript
import { Queue, Worker } from 'bullmq';

// Producer — додати задачу в чергу
const emailQueue = new Queue('emails', { connection: redis });
await emailQueue.add('send-welcome', { userId, email }, {
  attempts: 3,
  backoff: { type: 'exponential', delay: 2000 },
  removeOnComplete: { count: 100 },
  delay: 5000 // відправити через 5 секунд
});

// Consumer — обробник
const worker = new Worker('emails', async (job) => {
  const { userId, email } = job.data;
  await sendEmail(email, 'Welcome!');
  // Якщо кидає exception — автоматичний retry
}, { connection: redis, concurrency: 5 });

worker.on('failed', (job, err) => {
  // після всіх attempts — потрапляє в Dead Letter Queue
  logger.error({ jobId: job.id, err }, 'Job failed permanently');
});
```

**Чому черги?**
- **Decoupling**: API відповідає одразу, обробка асинхронно
- **Rate limiting**: не перевантажувати зовнішні API
- **Retry**: автоматичні повторні спроби при тимчасових помилках
- **Visibility**: BullMQ Dashboard для моніторингу черг

---

### Модуль 15.2 — Kafka та Event-Driven Architecture

**Що конкретно вивчити**

**Kafka концепції**
- Topic: категорія повідомлень (як таблиця в БД)
- Partition: паралельна обробка (більше partition = більше споживачів паралельно)
- Offset: позиція в partition (Kafka зберігає все, можна "перемотати")
- Consumer Group: кілька інстансів ділять partition між собою
- Retention: скільки зберігати повідомлення (за замовчуванням 7 днів)

**Event-Driven Architecture**
```typescript
// Events — факти що сталися (immutable)
// Commands — запит на дію
// Queries — запит даних

// Outbox pattern: гарантована публікація після DB транзакції
await prisma.$transaction(async (tx) => {
  const task = await tx.task.update({ where: { id }, data: { status: 'done' } });
  // Зберегти event в outbox таблицю в тій самій транзакції
  await tx.outboxEvent.create({
    data: { type: 'task.completed', payload: JSON.stringify(task) }
  });
});
// Окремий процес читає outbox і публікує в Kafka/RabbitMQ

// Saga pattern для розподілених транзакцій
// Choreography: сервіси реагують на events один одного
// Orchestration: центральний Saga orchestrator керує потоком
```

---

# Фаза 16 — Підготовка до співбесіди

🎯 **Мета фази**
Конвертувати всі знання та проєкти в оффер. Не просто "я щось знаю" а "я можу довести що знаю".

---

### Модуль 16.1 — Алгоритмічна практика

**Що конкретно вивчити та практикувати**

**Обов'язкові патерни**
- **Two Pointers**: sorted array задачі, palindrome перевірки
- **Sliding Window**: maximum subarray, longest substring
- **Hash Map**: two sum, frequency counting, anagrams
- **Stack**: valid parentheses, monotonic stack
- **BFS**: shortest path, level-order traversal
- **DFS**: path finding, permutations, combinations
- **Binary Search**: пошук у відсортованому, "мінімізувати максимум"
- **Dynamic Programming**: мемоізація overlapping subproblems

**План практики**
1. 30 Easy задач — пройти по патернах, не гонитись за кількістю
2. 20 Medium — по 5 на кожен патерн
3. Для кожної задачі: написати пояснення словами перед кодом
4. Після вирішення: розбрати оптимальне рішення та зрозуміти чому воно краще

**Як пояснювати на співбесіді**
1. "Я хочу переконатись що правильно розумію завдання: ..."
2. "Мій перший підхід — brute force O(n²) через вкладені цикли. Але можна краще."
3. "Якщо використати HashMap, ми можемо зменшити до O(n)..."
4. "Давайте пройдемо по прикладу: для input [2,7,11], target 9..."
5. Писати код поступово, коментуючи кожен крок

---

### Модуль 16.2 — Behavioral та технічна підготовка

**Що конкретно вивчити**

**STAR метод**
- **S**ituation: контекст та обставини
- **T**ask: твоя роль та відповідальність
- **A**ction: що конкретно ти зробив (не "ми", а "я")
- **R**esult: вимірюваний результат

**Підготувати по STAR для кожного проєкту з портфоліо:**
- "Розкажи про найскладніший технічний виклик"
- "Як ти приймав архітектурне рішення?"
- "Розкажи про ситуацію де ти не встиг у дедлайн"
- "Як ти пояснюєш складні технічні концепції не-технічним колегам?"

**Знати свої проєкти з числами:**
- "Task Manager API обробляє ~500 RPS на одному VPS. LCP < 1.8s. Test coverage 78%."
- Знати чому обрав PostgreSQL а не MongoDB
- Знати trade-offs будь-якого рішення

**System Design сесія (45 хвилин)**
1. 5 хв: уточнення вимог
2. 5 хв: оцінка масштабу
3. 10 хв: API design
4. 10 хв: DB schema
5. 10 хв: high-level архітектура
6. 5 хв: deep dive або bottlenecks

**Практичне завдання**
1. Провести 3 мок-інтерв'ю з іншими розробниками (або AI)
2. Підготувати 5 STAR-відповідей для своїх проєктів
3. Спроєктувати вголос (запис на відео) систему: Twitter, URL shortener, або Notion
4. Оновити GitHub: README для кожного проєкту з description, tech stack, deployment link

---

# 📁 Фінальне портфоліо

Після завершення роадмапу у тебе буде:

**1. CLI Task Manager** (Фаза 0–4)
- Чистий TypeScript, структури даних власна реалізація, тести

**2. Персональне портфоліо** (Фаза 1–3)
- Чистий HTML/CSS/JS без фреймворків, 100 Lighthouse score, адаптивне, accessible

**3. Task Manager REST API** (Фаза 5–7)
- Node.js + TypeScript + PostgreSQL + Redis + Prisma
- JWT auth, rate limiting, Swagger docs, тести

**4. Task Manager — React/Next.js Frontend** (Фаза 8)
- SSR, Server Components, TanStack Query, real-time, Kanban board

**5. Task Manager — Vue/Nuxt Frontend** (Фаза 9)
- SSR через Nuxt, Pinia, однакова функціональність що й React версія

**6. Production Deployment** (Фаза 11–12)
- Docker + CI/CD + VPS + Nginx + SSL + Prometheus + Grafana

Кожен проєкт: публічний GitHub репозиторій, README з описом, живе демо (Vercel/Railway/VPS).