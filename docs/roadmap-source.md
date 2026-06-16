```
Розроби особистий трекер прогресу навчання — простий fullstack застосунок тільки для мене.

## Стек
- Next.js 15 (App Router) + TypeScript + Tailwind CSS
- PostgreSQL + Prisma (ORM)
- NextAuth.js v5 (проста авторизація через email+password)
- Розгорнути на Vercel (frontend + API routes) + Neon або Supabase (PostgreSQL безкоштовно)

## Що має робити

**Auth:** просто логін/реєстрація, один юзер — я.

**Roadmap трекер:**
- 17 фаз навчання з модулями та темами (детальна структура нижче у seed)
- Checkbox на кожну тему — відмітив як вивчив, зберігається у БД
- Прогрес по кожній фазі у відсотках
- Загальний прогрес

**Нотатки:**
- До кожної теми можна додати markdown нотатку
- Зберігається у БД

**Проєкти:**
- 8 проєктів із roadmap + можливість додати власний
- Статус: not_started / in_progress / done
- Поля: GitHub посилання, деплой посилання, опис

**Дашборд:**
- Загальний прогрес (%)
- Активна фаза
- Останні відмічені теми
- Streak (скільки днів поспіль є активність)

## Структура БД (Prisma schema)

User, Session (NextAuth), Progress (userId + topicId + completedAt), Note (userId + topicId + content), Project (userId + key + status + githubUrl + deployUrl + description), ActivityLog (userId + date — для streak)

## Seed даних — повна структура roadmap

Фаза 0 — Основи CS:
Модуль "Алгоритми та структури даних": Big O нотація, масиви і зв'язні списки, хеш-таблиці та колізії, дерева (BST, DFS, BFS), сортування (merge, quick, bubble), рекурсія, динамічне програмування basics, практика LeetCode easy/medium
Модуль "Мережі": модель OSI (7 рівнів), TCP vs UDP, DNS як працює, HTTP/1.1 vs HTTP/2 vs HTTP/3, TLS/SSL handshake та HTTPS, WebSocket upgrade handshake, що відбувається коли вводиш URL (DNS→TCP→TLS→HTTP→render), CDN принцип роботи
Модуль "Linux та Terminal": bash навігація та pipes, grep/awk/sed, chmod/chown/permissions, процеси: ps/kill/top/htop, ssh та scp, cron jobs, environment variables, shell scripting basics
Модуль "Git глибоко": rebase vs merge (коли що), interactive rebase (squash/fixup/reorder), cherry-pick/stash/bisect, git hooks (pre-commit/commit-msg), вирішення конфліктів правильно, git flow vs trunk-based development, monorepo підходи

Фаза 1 — HTML та браузер:
Модуль "Браузер під капотом": Critical Rendering Path повністю, DOM та CSSOM побудова, Render Tree → Layout → Paint → Composite, що викликає Reflow (дорого) vs Repaint vs Composite (GPU), як скрипти блокують парсинг (sync/defer/async), preload vs prefetch vs preconnect, requestAnimationFrame та requestIdleCallback, IntersectionObserver/MutationObserver/ResizeObserver
Модуль "HTML специфікація": DOCTYPE та quirks mode, семантичні теги (article/section/aside/nav/main/figure/time), void elements, всі типи input та нативна валідація, FormData API та multipart/form-data, data-* та aria-* атрибути, picture та srcset для responsive images, template елемент та slot, Web Components basics, iframe sandboxing
Модуль "Accessibility": WCAG 2.1 рівні A/AA/AAA, ARIA roles та aria-label/labelledby/describedby/live, keyboard navigation та focus management, focus trap у модалках, screen reader тестування (NVDA/VoiceOver), кольоровий контраст, prefers-reduced-motion

Фаза 2 — CSS та SCSS:
Модуль "Cascade та Box Model": cascade (origin/importance), specificity 0-0-0 система точно, :is() та :where() вплив на specificity, @layer, inheritance які властивості наслідуються, box-sizing content-box vs border-box, margin collapse (коли і чому), negative margins, stacking context (коли створюється)
Модуль "Layout": Flexbox повністю (головна/поперечна осі, flex-grow/shrink/basis, gap, order, align-self), CSS Grid (fr unit, auto-fill vs auto-fit, minmax, grid-area, subgrid), Position (static/relative/absolute/fixed/sticky — коли що точно), Multi-column layout, aspect-ratio, container queries (@container)
Модуль "Анімації та сучасний CSS": transition та timing functions (cubic-bezier), @keyframes та animation, FLIP техніка, scroll-driven animations, View Transitions API, :has() parent selector, CSS nesting (native), logical properties (margin-inline/padding-block), clamp() для fluid typography, oklch кольори, @property typed custom properties, CSS custom properties (variables) та JS interop
Модуль "SCSS та архітектура": variables vs CSS custom properties (коли що), nesting та & selector, @use та @forward (vs deprecated @import), mixins з аргументами та @content, functions та maps, @each/@for/@while, @extend та placeholder selectors (небезпеки), BEM методологія детально (Block__Element--Modifier), 7-1 folder pattern

Фаза 3 — JavaScript глибоко:
Модуль "V8 та Event Loop": V8 pipeline (parsing→AST→ignition→turbofan), hidden classes та inline caches, deoptimization, GC (minor Scavenger + major Mark-Sweep), memory leaks (замикання/таймери/DOM refs/listeners), Call Stack + Web APIs + Callback Queue + Microtask Queue, порядок мікротаски перед макротасками, чому Promise.resolve() != setTimeout(fn,0), starvation рендеру мікротасками
Модуль "Типи та перетворення": 7 примітивних типів, typeof підводні камені (typeof null), Abstract Equality Comparison алгоритм, ToPrimitive (Symbol.toPrimitive/valueOf/toString порядок), IEEE 754 і чому 0.1+0.2!=0.3, boxing/unboxing
Модуль "Scope, замикання, this": lexical scoping та scope chain, var hoisting vs TDZ для let/const, function hoisting (оголошення vs вираз), замикання практично (module pattern/memoization), IIFE, this у глобальному/функції/методі/стрілці/класі/callback, call/apply/bind, new — 4 кроки під капотом
Модуль "Прототипи та ООП": prototype chain та __proto__, Object.create(), class як sugar над прототипами, private fields (#field), static methods/fields, Symbol (iterator/toPrimitive/hasInstance), Proxy та Reflect (use cases), Object.defineProperty (writable/enumerable/configurable — як Vue 2 reactivity)
Модуль "Асинхронність": callbacks та error-first convention, Promise internal states та microtask queue, Promise.all/allSettled/race/any — коли що, async/await під капотом (generator + Promise), Generators (function*/yield), AsyncIterator та for await...of, AbortController та AbortSignal, race conditions та вирішення
Модуль "Модулі та сучасний JS": CommonJS (require/module.exports, синхронний, копія), ESM (import/export, статичний аналіз, live binding), dynamic import() для code splitting, circular dependencies в CJS vs ESM, structuredClone(), Optional chaining/nullish coalescing, logical assignment (&&=/||=/??=), Array.at()/findLast()/toSorted()/toReversed(), Error.cause, Temporal API

Фаза 4 — TypeScript:
Модуль "Система типів": структурна vs номінальна типізація, type vs interface (declaration merging, розширення), union та intersection types, literal types та as const, template literal types, discriminated unions та exhaustive check з never, satisfies оператор
Модуль "Generics та advanced types": Generics (параметри/constraints extends/defaults/multiple), Mapped types (readonly/optional/Record/Partial/Required/Pick/Omit/Exclude/Extract/NonNullable), Conditional types (T extends U ? X : Y), infer keyword, ReturnType/Parameters/ConstructorParameters/InstanceType/Awaited, Branded types (UserId != ProductId), Variance (covariance/contravariance у функціях)
Модуль "TypeScript конфігурація": tsconfig.json (strict/strictNullChecks/noImplicitAny/target/lib/paths/moduleResolution bundler), declaration files (.d.ts та @types/*), Decorators (legacy vs Stage 3), type narrowing (typeof/instanceof/in/as const), declaration merging та ambient modules, Project references для monorepo

Фаза 5 — Vue 3 та Nuxt 4:
Модуль "Reactivity system": як Proxy замінив Object.defineProperty у Vue 3, track та trigger механізм, ref (.value та auto-unwrapping у templates), reactive (обмеження: не можна reassign, primitives), shallowRef/shallowReactive (оптимізація), toRef/toRefs/toRaw/markRaw
Модуль "Composition API": setup() vs script setup, composables патерн (useX()), computed (lazy/caching/setter), watch (immediate/deep/flush pre-post-sync/cleanup), watchEffect (авто-трекінг/onCleanup), lifecycle hooks у Composition API, defineProps/defineEmits/defineExpose, v-model на компонентах (modelValue + update:modelValue / multiple v-model)
Модуль "Компоненти та патерни": slots (default/named/scoped), provide/inject з InjectionKey типізацією, dynamic components (:is), defineAsyncComponent та Suspense, Teleport, KeepAlive (onActivated/onDeactivated), custom directives (всі хуки), render functions та h(), JSX у Vue
Модуль "Pinia та Vue Router": defineStore (options vs setup стиль), storeToRefs, $patch/$reset/$subscribe, plugins (persist), history modes (hash/HTML5/memory), navigation guards (beforeEach/beforeResolve/afterEach/per-route/component — порядок виклику), lazy loading routes, meta fields типізація, navigation failures, scroll behavior
Модуль "Nuxt 4": auto-imports система, rendering modes (universal/SPA/SSG/hybrid), useFetch vs useAsyncData vs $fetch (deduplication/keys різниця), useNuxtApp/useRuntimeConfig/useAppConfig, server routes (Nitro handlers/middleware/plugins), Nitro storage layer, Nuxt plugins (client-only/server-only), route middleware (anonymous/named/global), useHead/useSeoMeta, як писати Nuxt module

Фаза 6 — React та Next.js:
Модуль "React під капотом": JSX → React.createElement → ReactElement, Fiber architecture (fiber node/work loop), Reconciliation та diffing algorithm (keys — чому важливі), Concurrent Mode та scheduler, Render vs Commit фази
Модуль "Хуки детально": useState (stale state/functional updates), useEffect (dependency array/cleanup/коли не потрібен), useRef (DOM refs/mutable values без re-render), useMemo vs useCallback (реальна оптимізація vs передчасна), useReducer (коли краще useState), useContext (re-render проблема/оптимізація через memo), useId, useTransition та startTransition, useDeferredValue, useImperativeHandle + forwardRef, useLayoutEffect vs useEffect
Модуль "Performance та патерни": React.memo (shallow comparison/коли не допомагає), усунення зайвих ре-рендерів (Profiler/why-did-you-render), virtual scrolling (react-window/TanStack Virtual), React.lazy + Suspense code splitting, Error Boundaries, custom hooks патерни (useLocalStorage/useDebounce/usePrevious/useOnClickOutside)
Модуль "State management та data fetching": Context API правильна структура, Zustand (selectors), Redux Toolkit (createSlice/createAsyncThunk/RTK Query), TanStack Query (useQuery/useMutation/invalidation/optimistic updates/caching), SWR (stale-while-revalidate), Server State vs Client State різниця
Модуль "Next.js 15 App Router": Server vs Client Components (коли що/"use client"), Streaming та Suspense boundaries, Server Actions, Route handlers, Middleware, Static/Dynamic/PPR rendering, Parallel та Intercepting routes, next/image оптимізація, next.config (rewrites/redirects/headers)

Фаза 7 — Node.js та Backend:
Модуль "Node.js платформа": V8 + libuv архітектура, libuv thread pool (4 потоки default), фази Event Loop Node.js (timers→I/O callbacks→idle→poll→check setImmediate→close) — відрізняється від браузера, блокувальні vs неблокувальні операції, CPU-bound vs I/O-bound (чому Node добрий для I/O), Worker Threads для CPU-bound, Cluster module для багатоядерних CPU, Streams (Readable/Writable/Transform/pipeline/backpressure), Buffer та encoding, process (env/argv/exit codes/SIGTERM/SIGINT), CommonJS vs ESM у Node
Модуль "HTTP та протоколи": CORS (preflight OPTIONS/необхідні заголовки/credentials), заголовки безпеки (HSTS/X-Frame-Options/X-Content-Type-Options/Referrer-Policy/Permissions-Policy), compression (gzip vs brotli), chunked transfer encoding, multipart/form-data файли, SSE (Server-Sent Events), WebSocket двонаправлені
Модуль "NestJS": DI container та IoC, Providers scopes (DEFAULT/REQUEST/TRANSIENT), Guards/Interceptors/Pipes/Exception Filters — порядок виконання точно (Middleware→Guards→Interceptors before→Pipes→Handler→Interceptors after→Filters), Custom decorators, ConfigModule з Joi валідацією, Swagger генерація, BullMQ черги (jobs/workers/retry/DLQ), Microservices транспорти
Модуль "REST та API Design": resource naming conventions, versioning (URL vs header vs query), pagination (offset vs cursor-based), filtering/sorting через query params, OpenAPI 3.0 специфікація, GraphQL (queries/mutations/subscriptions/resolvers/DataLoader N+1), gRPC та Protocol Buffers basics, tRPC type-safe RPC

Фаза 8 — Бази даних:
Модуль "SQL та PostgreSQL": DDL (CREATE/ALTER/DROP/constraints), DML (SELECT/INSERT/UPDATE/DELETE/UPSERT ON CONFLICT), всі типи JOIN (INNER/LEFT/RIGHT/FULL OUTER/CROSS/SELF — що повертає кожен), GROUP BY/HAVING/aggregations, subqueries vs JOINs продуктивність, Window functions (ROW_NUMBER/RANK/DENSE_RANK/LAG/LEAD/FIRST_VALUE/PARTITION BY), CTE (WITH та рекурсивні для trees/graphs), транзакції (BEGIN/COMMIT/ROLLBACK), ACID, Isolation levels (READ UNCOMMITTED/COMMITTED/REPEATABLE READ/SERIALIZABLE), аномалії (dirty read/non-repeatable/phantom), locking (row-level/table-level/deadlocks/SELECT FOR UPDATE)
Модуль "PostgreSQL специфіка та індекси": індекси B-tree/Hash/GIN/GIST/BRIN (коли що), partial та expression indexes, EXPLAIN та EXPLAIN ANALYZE (seq scan vs index scan vs bitmap scan), JSONB оператори, array type, повнотекстовий пошук (tsvector/tsquery/GIN index), LISTEN/NOTIFY, pg_stat_user_tables, нормалізація 1NF/2NF/3NF/BCNF
Модуль "Prisma 7": schema.prisma (models/relations 1-to-1/1-to-many/many-to-many), migrations (migrate dev vs migrate deploy), Prisma Client (findUnique/findMany/create/update/upsert/delete), include vs select, transactions ($transaction/interactive), raw queries ($queryRaw/$executeRaw), prisma.config.ts з defineConfig (Prisma 7 особливість)
Модуль "Redis та NoSQL": структури даних Redis (String/Hash/List/Set/Sorted Set/Stream/HyperLogLog), TTL та eviction policies, Pub/Sub, Redis Streams з consumer groups, Lua scripts для атомарних операцій, Redis Sentinel vs Cluster, caching patterns (Cache-Aside/Write-Through/Write-Behind), distributed locks (Redlock), pipelining та MULTI/EXEC, MongoDB (документна модель/CRUD/aggregation pipeline/коли vs PostgreSQL), Elasticsearch basics (інвертований індекс/query DSL)

Фаза 9 — Безпека:
Модуль "OWASP та атаки": OWASP Top 10 детально, SQL/NoSQL/Command Injection захист, XSS (stored/reflected/DOM-based/DOMPurify/CSP), CSRF (SameSite cookies/tokens/double submit cookie), SSRF атаки на внутрішні сервіси, IDOR (Insecure Direct Object Reference), Broken Access Control, Security Misconfiguration, Vulnerable Components (npm audit/Snyk), brute-force protection
Модуль "Auth та JWT": JWT структура (header.payload.signature base64url), HS256 vs RS256 (symmetric vs asymmetric — коли RS256 краще у мікросервісах), claims (iss/sub/aud/exp/iat/jti), Access Token (15хв в пам'яті) + Refresh Token (30 днів httpOnly cookie), Refresh Token Rotation, httpOnly cookie vs localStorage (чому httpOnly захищає від XSS), JWT blacklist через Redis (jti), OAuth 2.0 flows (Authorization Code з PKCE), OpenID Connect, Argon2id для паролів (чому не bcrypt/MD5/SHA)
Модуль "Заголовки безпеки та захист": CSP директиви (nonce/strict-dynamic), HSTS (includeSubDomains/preload), Permissions-Policy, CORP/COEP/COOP, rate limiting algorithms (token bucket/leaky bucket/sliding window/fixed window), distributed rate limiting через Redis, secret management (Vault/AWS Secrets Manager/rotation), 2FA (TOTP/QR codes)

Фаза 10 — Тестування:
Модуль "Теорія та unit тести": testing pyramid vs testing trophy, TDD (Red→Green→Refactor), BDD basics, Vitest/Jest (describe/it/expect/матчери), mocks vs spies vs stubs vs fakes різниця, jest.fn()/vi.fn()/spyOn(), module mocking, fake timers, snapshot тести (коли корисні/шкідливі), параметризовані тести (test.each), mutation testing (Stryker), code coverage (line/branch/function/statement — що кожна означає)
Модуль "Component та integration тести": Vue Testing Library (render/screen/fireEvent/userEvent/waitFor), React Testing Library + act(), принцип "тестуй як користувач", MSW (Mock Service Worker — перехоплення на рівні Service Worker), Pinia testing (createTestingPinia), тестування composables та custom hooks, Supertest для NestJS HTTP ендпоінтів, тестова БД для integration тестів, database seeding та cleanup, testcontainers
Модуль "E2E тести — Playwright": Page Object Model (POM) патерн, locators (getByRole/getByText/getByTestId), assertions (toBeVisible/toHaveText/toHaveURL), network interception (route.fulfill()/route.abort()), fixtures (test-level та worker-level), parallel execution, screenshots та відео при падінні, visual regression testing

Фаза 11 — Docker:
Модуль "Docker fundamentals": images vs containers (незмінний образ/змінний контейнер), шари та copy-on-write layer caching, Dockerfile (FROM/RUN/COPY/ADD/ENV/ARG/WORKDIR/EXPOSE/USER/CMD/ENTRYPOINT), CMD vs ENTRYPOINT (exec form vs shell form), multi-stage builds (builder→runtime мінімальний образ), .dockerignore, non-root user (безпека), Alpine vs Debian vs distroless (trade-offs), оптимізація розміру, теги та версіонування (чому latest — погана практика)
Модуль "Docker Compose та Networking": services/networks/volumes, depends_on з condition (service_healthy), health checks, environment та env_file, profiles, override files (docker-compose.override.yml для dev), Docker networking (bridge/host/overlay), container DNS (звернення за ім'ям сервісу), expose vs ports, named volumes vs bind mounts vs tmpfs, Registry (Docker Hub/GHCR), image scanning (Trivy/Snyk)

Фаза 12 — CI/CD та DevOps:
Модуль "GitHub Actions": workflow events (push/pull_request/schedule/workflow_dispatch/release), jobs (runs-on/steps/uses/run/needs), matrix strategy, secrets vs vars, environments з approval rules, artifacts, caching (actions/cache для node_modules), GITHUB_TOKEN permissions, reusable workflows, composite actions, concurrency (cancel-in-progress), OIDC безпарольна аутентифікація
Модуль "Deploy стратегії та Nginx": типова pipeline (lint→typecheck→unit→build→integration→push Docker→deploy staging→e2e→deploy prod), rolling update vs blue-green vs canary, feature flags, Nginx (reverse proxy/proxy_pass/upstream, load balancing/SSL termination/rate limiting/gzip/websocket proxying/proxy_cache), VPS (Certbot Let's Encrypt/PM2), AWS basics (EC2/S3/RDS/CloudFront/Route 53/IAM least privilege)
Модуль "Kubernetes basics": навіщо оркестрація, Pods/Deployments/Services (ClusterIP/NodePort/LoadBalancer), ConfigMaps та Secrets, Ingress та nginx-ingress, resource limits та requests, liveness та readiness probes, Horizontal Pod Autoscaler, kubectl основні команди

Фаза 13 — Моніторинг та Observability:
Модуль "Prometheus та метрики": три стовпи observability (Metrics/Logs/Traces), pull-based модель скрейпінгу, PromQL (rate()/increase()/histogram_quantile()/topk()/label matchers), типи метрик (Counter/Gauge/Histogram/Summary — коли що), prom-client для Node.js, labels та cardinality explosion небезпека, Alertmanager (правила/маршрутизація/inhibition/silences), recording rules
Модуль "Grafana та Loki": datasources (Prometheus/Loki/Tempo/PostgreSQL), panels (Time series/Stat/Gauge/Logs/Traces), variables для динамічних дашбордів, unified alerting, provisioning як код (yaml), Loki (log aggregation без індексації/LogQL/{app="api"} | json | level="error"), Promtail/Alloy для log shipping, Grafana Tempo для трейсинг
Модуль "OpenTelemetry та Application monitoring": OTel стандарт (traces/metrics/logs), SDK для Node.js (@opentelemetry/sdk-node), automatic instrumentation (http/express/pg), exporters (OTLP), W3C Trace Context propagation, Sentry (error tracking/performance/session replay), structured logging JSON + Pino, Correlation ID (унікальний ID крізь всі сервіси), health check endpoints (/health/ready/metrics), SLI/SLO/SLA/Error Budget

Фаза 14 — Performance та Web Vitals:
Модуль "Core Web Vitals": LCP (< 2.5s — що впливає/як покращити), CLS (< 0.1 — причини зсувів/як фіксувати), INP (< 200ms — замінив FID), TTFB (вплив сервера/CDN), FCP, вимірювання (Lighthouse/web-vitals library/CrUX реальні дані), code splitting (route-level/component-level/vendor), tree shaking (що заважає: side effects/dynamic imports/CommonJS), compression (gzip vs brotli), Resource Hints (preload/prefetch/preconnect), Critical Path CSS, font loading стратегії (font-display/subsetting/preload)
Модуль "Image та JS оптимізація": формати (JPEG/PNG/WebP/AVIF — коли що), srcset та sizes, lazy loading (loading="lazy"/IntersectionObserver), placeholder (blur hash/dominant color/skeleton), довгі таски > 50ms блокують main thread, Web Workers для важких обчислень, debounce vs throttle (деталі реалізації), Virtual scrolling (react-window/vue-virtual-scroller — реалізація та коли), Memory profiling у Chrome DevTools, HTTP cache (Cache-Control/ETag/Last-Modified), CDN edge caching та cache invalidation, Service Worker cache стратегії (Cache First/Network First/Stale While Revalidate)

Фаза 15 — Брокери повідомлень:
Модуль "Redis черги та RabbitMQ": навіщо черги (decoupling/buffer/гарантована доставка/retry/delayed jobs), BullMQ (queues/jobs/workers/priority/delay/attempts/backoff/concurrency/rate limiting/events/Bull Dashboard), RabbitMQ exchanges (direct/fanout/topic/headers), queues та bindings, acknowledgement (ack/nack/requeue), dead letter queue (DLQ), durable vs transient messages
Модуль "Apache Kafka та Event-Driven": Kafka як log (не черга), topics/partitions/offsets, consumer groups для паралельної обробки, retention та replay подій, коли Kafka > RabbitMQ (event sourcing/high throughput), Kafka Connect та Streams, Event-Driven Architecture (events vs commands vs queries), eventual consistency, Saga pattern (choreography vs orchestration), Outbox pattern (гарантована публікація після DB транзакції)

Фаза 16 — Архітектура та System Design:
Модуль "Design Patterns": SOLID практично, DRY/KISS/YAGNI/SoC/Law of Demeter, Creational (Singleton/Factory/Builder/Prototype), Structural (Adapter/Decorator/Facade/Proxy/Composite), Behavioral (Observer/Strategy/Command/Chain of Responsibility/State/Iterator), Composition over Inheritance
Модуль "Архітектурні патерни": Layered Architecture, Clean Architecture / Hexagonal (Ports and Adapters), CQRS, Event Sourcing, Microservices (переваги/недоліки/коли НЕ треба), Modular Monolith, BFF pattern, DDD (Ubiquitous Language/Bounded Context/Entities/Value Objects/Aggregates/Domain Events/Repository pattern)
Модуль "System Design": CAP theorem (Consistency/Availability/Partition Tolerance), scaling (vertical vs horizontal), load balancing algorithms та session affinity, Database scaling (replication/sharding/partitioning), Caching layers (CDN→Edge→Application→Database), rate limiting algorithms детально, як проектувати URL shortener, chat (WhatsApp-like), news feed (Twitter-like), file upload (S3-like), API Design (REST vs GraphQL vs tRPC vs gRPC — коли що)

Фаза 17 — Підготовка до співбесіди:
Модуль "Технічна підготовка": LeetCode medium (arrays/strings/hash maps/trees/graphs), system design практика вголос (45хв сесії), code review задачі (знаходити баги), architectural questions ("як переписати моноліт"), знати свої проєкти дуже глибоко з конкретними числами (LCP з Xs до Ys, обробляємо Nk rps)
Модуль "Behavioral та soft skills": STAR метод (Situation/Task/Action/Result), "розкажи про складний кейс", "як ти приймав архітектурне рішення", "як ти вирішував конфлікти в команді", презентація проєктів з портфоліо, salary negotiation basics

## Що треба зробити

1. Створи всю структуру проєкту
2. Налаштуй Prisma schema із seed файлом що містить ВСІ фази/модулі/теми вище
3. Реалізуй NextAuth.js v5
4. Зроби всі сторінки та API routes
5. Задеплой на Vercel + Neon (надай інструкцію)

Пиши чистий, типізований TypeScript код. Компоненти — у app/ директорії Next.js App Router. Не додавай нічого зайвого — це особистий інструмент, не продакшн SaaS.
```