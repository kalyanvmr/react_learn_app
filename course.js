const data = `React Fundamentals
Components & JSX|How does JSX become a screen?|A component is a function returning a description of UI. JSX compiles to element creation calls. React calls components during render, then commits the needed DOM changes. Keep render pure so retries are safe.|Which expression renders a custom component with a name prop?|<Profile name="Sam" />|<profile name="Sam" />|<Profile>name="Sam"</Profile>|Uppercase tags reference JS bindings. Nested text becomes children.
Props & composition|How do you share a flexible card layout?|Pass read-only inputs as props. Accept children for arbitrary content and named slots for actions. Let a parent pass callbacks for changes it owns.|Who should change a value passed by the parent?|The owner via a callback|The child by assigning props.value|Every consumer independently|One source of truth keeps siblings consistent.
State & events|Why does logging immediately after setCount show the old count?|Each render sees a snapshot. An event handler closes over it. Setters enqueue the next state and React batches updates. Use updater functions when deriving from pending state.|Starting at 0, call setCount(count+1) twice in one click. Result?|1|2|0|Both enqueue replacement with 1. Two functional increments would produce 2.
Lists & keys|Why can edits move to the wrong row after sorting?|Keys identify siblings across updates. React matches element type and identity to preserve local state. Changing a key deliberately resets a subtree.|Best key for a reorderable list?|Stable database ID|Array index|Math.random()|An index follows position. Random keys remount on every render.
Conditional rendering|How can a numeric zero sneak into the UI?|JSX accepts JS expressions. Logical AND returns the first falsy operand. React ignores booleans and null but renders numbers.|What does items.length && <List /> render for an empty array?|0|Nothing|An empty list|Use items.length > 0 as the condition.
Forms & validation|When would you control an input?|Use value and onChange with state for immediate feedback or linked fields. For simpler forms read uncontrolled fields with FormData at submit. Validate on the server too.|How should a controlled text input start while data loads?|Empty string|undefined|Only defaultValue|Keep value a string throughout to avoid switching modes.

JavaScript & TypeScript
Scope & closures|Why can a delayed callback read stale data?|A closure keeps references to its lexical environment. Each component call creates fresh bindings. Use an updater for pending state or a ref for the latest mutable value.|Which loop creates a separate binding per iteration?|for (let i=0…) |for (var i=0…)|One outer variable reused|Block-scoped let creates per-iteration bindings.
Event loop & promises|Explain the order of synchronous code, promises and timers.|The current stack completes before queued microtasks drain. Promise reactions are microtasks. Timers schedule tasks and can run later than their delay.|Schedule a zero timer, then a resolved promise callback, then log A. Order?|A, promise, timer|timer, promise, A|A, timer, promise|Microtasks drain before the next timer task.
Immutability & arrays|How would you update one nested record efficiently?|Use map to replace only the changed record. Copy every changed level with spread and share the remaining references for cheap comparisons.|What does an array spread copy?|Outer container|Every nested object|Only primitive entries|Mutating a shared item still alters the previous snapshot.
Async coordination|How do you load independent dashboard panels?|Start requests together. Promise.all rejects on the first rejection without cancelling siblings. Use allSettled for partial success and AbortController for cancellation.|Which preserves every outcome when one rejects?|Promise.allSettled|Promise.all|Promise.race|Each settled entry has a status and a value or reason.
Type narrowing|How do you model loading, success and failure safely?|Use a discriminated union with literal status fields. Only success contains data. Switch on status and assign the default branch to never to detect missing cases.|Best type for unvalidated JSON?|unknown|any|never|Narrow or validate unknown before use. Static assertions do no runtime validation.
Generics & utility types|How do you type a reusable table?|Use a generic T for rows and a render callback receiving T. Constrain column fields with keyof T. Preserve inference from the supplied rows.|Given Fields = the union of id and name, which selects only those keys?|Pick<User, Fields>|Partial<User>|Required<User>|Pick retains only selected keys.

Hooks Deep Dive
Rules of Hooks|Why must ordinary hooks run in the same order?|React associates hook state with call order within a component. Put conditions inside effects or split a conditional child into its own component.|Where can useState run?|Top level of a custom hook|Inside an event handler|After a conditional early return|Hooks need a stable render call sequence.
Effects & cleanup|Why does a chat connection open twice in development?|Effects synchronize committed UI with external systems. Strict Mode can run setup, cleanup and setup to expose leaks. Return cleanup and include reactive dependencies.|When roomId changes, what happens first between the two effect runs?|Old connection cleanup|New connection setup|A full page reload|Cleanup sees the old values before setup uses new ones.
Refs & DOM|How would you focus a search box?|Attach a useRef object to the input. After commit an event can call input.current?.focus(). Store timer handles in refs too.|What triggers a render?|Updating state to a new value|Assigning ref.current|Changing a local variable|Refs persist across renders but changes are invisible to React.
Memoization hooks|How do useMemo and useCallback differ?|useMemo caches a computed result. useCallback caches a function identity. Both depend on Object.is comparisons. Measure before adding them and never rely on caches for correctness.|Which caches a filtered array?|useMemo|useEffect|useId|Compute during render with dependencies on items and filter.
Custom hooks|How would you reuse online status logic?|Extract a useOnline hook with subscription and cleanup. For a shared external store use useSyncExternalStore with a stable snapshot and subscribe function.|Do two calls to a custom hook share local useState?|No, each has independent state|Always|Only when named alike|Hooks share logic. Shared data needs a common owner or store.
Layout effects|How do you position a tooltip without flicker?|Measure the committed DOM in useLayoutEffect and update position before paint. It blocks painting, so prefer useEffect for work without visual timing constraints.|Where should a blocking pre-paint measurement go?|useLayoutEffect|During render|setTimeout|Commit creates the nodes needed for measurement.

State Management
Lifting state|How would you synchronize two inputs?|Move the canonical value to the nearest shared ancestor. Derive formatted versions during render and pass change handlers down.|Where should a filtered count live?|Derived during render|Duplicated in local state|In a second context|Derived data avoids synchronization bugs.
Context|Why do unrelated consumers update?|Consumers subscribe to the nearest provider value. A fresh object changes identity even when fields match. Split by update frequency and stabilize values where useful.|Does memo block a consumed context update?|No|Always|Only with JSX children|Context subscriptions are independent of prop comparison.
Reducers|When would you choose useReducer?|Model related transitions as actions. A pure reducer takes previous state and action and returns the next state. Test transitions independently.|Where should an API call go?|Event handler or async layer|Inside the reducer|Inside render|Reducers must be replayable without external effects.
Redux Toolkit|How do you structure a large shared store?|Group slices by feature. createSlice uses Immer drafts for immutable updates. Subscribe with narrow selectors and move async work to thunks or RTK Query.|Why can a selector returning a fresh object hurt?|Reference equality fails|Redux mutates the DOM|Actions stop dispatching|useSelector uses strict equality by default. Memoize derived outputs.
Server state|How would you keep a list fresh after editing?|Cache by resource and parameters. Invalidate matching queries after a mutation. For optimistic updates snapshot previous data, reconcile and roll back on failure.|What belongs in a paginated query key?|Page and filters|Only the endpoint|Only the loading flag|Distinct results need distinct cache identities.

Routing, APIs & Security
Client routing|Why does a deep link work locally but return 404 on refresh?|History navigation can update the URL without requesting HTML. A refresh reaches the host. Configure an SPA fallback for page routes while excluding assets and APIs.|Where should shareable filters live?|URL search parameters|A module variable|Only component state|URLs preserve filters across reloads and navigation.
Fetching & races|How do you stop slow searches overwriting newer results?|Abort obsolete fetches in cleanup and ignore late results. Handle loading, empty and failure states. Check response.ok before parsing.|What happens on an HTTP 404 with fetch?|It normally resolves with ok false|It always rejects|It retries automatically|HTTP errors require explicit checks.
Authentication & CORS|Can a route guard protect private data?|Guard routes for user experience. Authorize each request server-side. CORS controls browser access to responses across origins. Cookie authentication also needs CSRF defenses.|Where is authorization enforced?|At the API|In hidden buttons|In localStorage|Clients can be modified or bypassed.
XSS prevention|How would you display untrusted comments?|Render text through normal JSX escaping. Sanitize allowed rich HTML with a maintained sanitizer. Validate URL schemes and use CSP as defense in depth.|Which sink requires special review?|dangerouslySetInnerHTML|Text children|A numeric count|Raw HTML bypasses React text escaping.
HTTP caching|How do you reduce repeat downloads?|Use long immutable caching for hashed assets. Revalidate mutable HTML with validators such as ETag. Keep private data out of shared caches.|Which status indicates a validator matched on a conditional GET?|304|201|401|The client can reuse its cached representation.

Performance & React Internals
Reconciliation|Can a render occur without DOM changes?|React computes the next tree, compares it to the previous one and commits necessary mutations. Concurrent work can be restarted or discarded.|When is DOM mutation safe for React itself?|Commit phase|Every component call|While computing props|Render must remain pure.
Profiling & memo|How would you investigate typing lag?|Reproduce with realistic data. Record React Profiler commits and browser main-thread work. Localize state before memoizing expensive stable children. Compare timings again.|What defeats default React.memo bailout?|New object prop each render|Stable primitive props|Unchanged callback reference|Each prop is compared using Object.is.
Virtualization|How would you show 100,000 rows?|Window visible rows plus overscan. Preserve stable keys, measure variable heights and handle keyboard focus. Paginate upstream to limit transfer.|Which technique bounds mounted row count?|Virtualization|Debouncing alone|useCallback|Only a moving subset needs DOM nodes.
Suspense & splitting|How would you reduce initial JavaScript?|Declare lazy imports at module scope and wrap routes in Suspense. Choose boundaries around coherent UI. Handle rejected imports with error boundaries.|What activates a Suspense fallback?|A pending lazy component|Any fetch in useEffect|An onClick promise|Suspense needs integrated resources.
Concurrent rendering|How do you keep search responsive?|Update the controlled input urgently. Defer expensive results with useDeferredValue or mark result updates with startTransition. This schedules work and does not debounce network calls.|Which update must remain urgent?|Controlled input value|Results chart|Background tab content|Transitions can be interrupted and restarted.
SSR & hydration|Why does hydration mismatch happen?|Server rendering emits HTML. hydrateRoot attaches React behavior expecting the same initial output. Dates, randomness and browser-only branches can diverge.|Where should a client-only preference be read for a post-hydration update?|An effect|Random server output|Module scope on both platforms|Use deterministic initial markup before client changes.
Server Components & React 19|How do you reduce client bundle size in a modern framework?|Keep data access and heavy formatting in Server Components. Pass serializable data into interactive client boundaries. Actions can handle mutations with useActionState for feedback and useOptimistic for pending UI.|Which feature requires a client component?|useState|Server database read|Server-only formatting|Interactive state needs a client boundary. Authorize all server actions.

Testing, CSS & Accessibility
Component tests|How would you test an async login?|Render with Testing Library. Locate controls by role and accessible name, await user interactions and mock the network boundary. Assert visible success and failure.|Which query waits for a result to appear?|findByRole|getByRole|queryByRole|findBy retries asynchronously.
Test strategy|How do you balance coverage and speed?|Unit test pure logic, integrate components with real providers, and exercise critical journeys in a browser with Playwright. Control time and data to prevent flakes.|Best test for a real multi-page checkout journey?|Browser end-to-end|Snapshot of a button|Reducer unit test|A browser covers routing, focus and actual interactions.
Accessible dialogs|How do you make a modal keyboard friendly?|Give the dialog an accessible name, move focus inside, contain tab navigation, support Escape and restore focus. Prefer native dialog with showModal.|What should happen on close in a typical workflow?|Focus returns to the opener|Focus disappears|Focus stays hidden|Predictable focus supports keyboard users.
Responsive CSS|How do you build a responsive dashboard?|Use Grid for two-dimensional tracks and Flexbox for a row. Let tracks shrink with minmax(0,1fr). Use media or container queries and test zoom.|Which layout aligns rows and columns together?|CSS Grid|Inline text|Absolute positioning alone|Grid coordinates both axes.
Web vitals|How do you measure real user experience?|Track LCP for loading, INP for interaction responsiveness and CLS for layout shifts. Inspect field data at the 75th percentile and reproduce regressions in lab traces.|What helps prevent image-driven CLS?|Reserve image dimensions|Increase JavaScript|Remove aspect ratios|Reserved space prevents later movement.

System Design & Leadership
Frontend architecture|Design a multi-tenant client dashboard.|Clarify roles, data volume and latency. Split by feature with shared accessible primitives. Scope caches by tenant, enforce backend access and clear sensitive state on tenant switches. Measure errors and latency.|What avoids mixing tenant query results?|Include tenant identity in cache keys|Global unscoped cache|CSS themes|Server authorization remains essential even with scoped caches.
Resilience & monitoring|How do you contain a crashing widget?|Wrap independent widgets in error boundaries with fallback and retry. Log sanitized diagnostics with release IDs. Handle async and event failures explicitly.|What can a standard error boundary catch?|A descendant render error|An arbitrary timer throw|Its own render error|Boundaries isolate descendant rendering failures.
Build & deployment|How do you release a risky migration?|Run type checks, tests and production builds in CI. Introduce a flag, canary the release and compare error rates. Retain previous assets and define rollback criteria.|What should trigger rollback?|A predefined error budget breach|A successful smoke test|A smaller bundle|Agree on measurable guardrails before release.
Client communication|A client wants an impossible deadline. What do you do?|Clarify the business outcome. Show dependencies and risks, propose a smaller safe milestone, agree acceptance criteria and document the decision. Use a real example with a measurable result.|What best supports a scope decision?|Options with impact and risk|An unqualified promise|Silent scope cuts|Make trade-offs explicit and confirm ownership.
Mentoring & ownership|Tell me about a production incident you led.|Use STAR. Describe the situation and your responsibility, explain containment, stakeholder updates and root cause, then quantify recovery and prevention. Avoid blaming individuals.|What makes the result credible?|Measured impact and follow-up|Tool names alone|A vague team success|Separate your contribution from team outcomes.`;
function fields(line, count) {
  const parts = line.split("|");
  if (parts.length !== count) throw Error("Invalid lesson fields: " + parts[0]);
  return parts.map((s) => s.trim());
}
const original = data.split("\n\n").map((block, g) => {
  const [title, ...lines] = block.split("\n");
  return {
    title,
    items: lines.map((line, i) => {
      const [name, q, lesson, test, right, b, c, why] = fields(line, 8);
      return { id: g + "-" + i, g, i, name, q, lesson, test, right, b, c, why };
    }),
  };
});
const snippets = [
  "function Profile({ name }) {\n  return <h2>Hello, {name}</h2>\n}\nconst view = <Profile name=\"Sam\" />\n// The component receives { name: 'Sam' }.",
  "function Card({ children, onClose }) {\n  return <section>{children}\n    <button onClick={onClose}>Close</button>\n  </section>\n}\n<Card onClose={dismiss}>Welcome</Card>",
  "function addTwo() {\n  setCount(c => c + 1)\n  setCount(c => c + 1)\n}\n// Starting at 0, React applies 0 → 1 → 2.",
  "{users.map(user =>\n  <EditableRow key={user.id} user={user} />\n)}\n// Reverse the list. The draft follows the ID.",
  "{items.length > 0\n  ? <List items={items} />\n  : <p>No items</p>}",
  "const [email, setEmail] = useState('')\nreturn <input type=\"email\" value={email}\n  onChange={e => setEmail(e.target.value)} />",
  "function counter() {\n  let n = 0\n  return () => ++n\n}\nconst a = counter(), b = counter()\nconsole.log(a(), a(), b()) // 1 2 1",
  "setTimeout(() => console.log('timer'), 0)\nPromise.resolve().then(() => console.log('microtask'))\nconsole.log('sync')\n// sync → microtask → timer",
  "const next = users.map(user =>\n  user.id === id\n    ? { ...user, address: { ...user.address, city } }\n    : user\n)",
  "const results = await Promise.allSettled([\n  loadProfile(), loadOrders()\n])\nfor (const result of results) {\n  if (result.status === 'fulfilled') render(result.value)\n  else report(result.reason)\n}",
  "type Result = {status:'ready', data:string}\n  | {status:'error', message:string}\nfunction show(r: Result) {\n  return r.status === 'ready' ? r.data : r.message\n}",
  "type User = {id:number, name:string, email:string}\ntype Summary = Pick<User, 'id' | 'name'>\ntype Changes = Partial<Omit<User, 'id'>>",
  "function useTitle(title) {\n  useEffect(() => {\n    if (title) document.title = title\n  }, [title])\n}\n// Keep the condition inside the hook.",
  "useEffect(() => {\n  const connection = connect(roomId)\n  return () => connection.disconnect()\n}, [roomId])",
  "const input = useRef(null)\nreturn <>\n  <input ref={input} />\n  <button onClick={() => input.current?.focus()}>\n    Focus\n  </button>\n</>",
  "const visible = useMemo(\n  () => items.filter(x => x.name.includes(query)),\n  [items, query]\n)\nconst select = useCallback(id => onPick(id), [onPick])",
  "function useOnline() {\n  const [online, set] = useState(navigator.onLine)\n  useEffect(() => {\n    const sync = () => set(navigator.onLine)\n    window.addEventListener('online', sync)\n    window.addEventListener('offline', sync)\n    return () => {\n      window.removeEventListener('online', sync)\n      window.removeEventListener('offline', sync)\n    }\n  }, [])\n  return online\n}\n// Browser-only example",
  "useLayoutEffect(() => {\n  const box = anchor.current.getBoundingClientRect()\n  setTop(box.bottom + 8)\n}, [anchor])",
  "const [query, setQuery] = useState('')\nreturn <>\n  <Search value={query} onChange={setQuery} />\n  <Results query={query} />\n</>",
  "const value = useMemo(() => ({user, logout}), [user, logout])\nreturn <AuthContext.Provider value={value}>\n  {children}\n</AuthContext.Provider>",
  "function reducer(state, action) {\n  if (action.type === 'clear') return []\n  return state\n}\nconst [items, dispatch] = useReducer(reducer, [])",
  "const count = useSelector(s => s.cart.length)\nconst dispatch = useDispatch()\nreturn <button onClick={() => dispatch(clear())}>\n  Clear {count}\n</button>",
  "const key = ['orders', tenantId, page, filter]\n// After a successful edit, invalidate related pages.\nqueryClient.invalidateQueries({\n  queryKey: ['orders', tenantId]\n})",
  "const [params, setParams] = useSearchParams()\nconst page = Number(params.get('page') ?? 1)\nconst next = () => setParams({ page: String(page+1) })",
  "useEffect(() => {\n  const c = new AbortController()\n  fetch(url, { signal: c.signal })\n    .then(r => {\n      if (!r.ok) throw Error(String(r.status))\n      return r.json()\n    })\n    .then(data => { if (!c.signal.aborted) setData(data) })\n    .catch(e => { if (!c.signal.aborted) setError(e) })\n  return () => c.abort()\n}, [url])",
  "app.get('/profile', authenticate, async (req,res) => {\n  res.json(await readProfile(req.user.id))\n})\n// Resolve identity from the verified session.",
  "function Comment({ text }) {\n  return <p>{text}</p>\n}\n// A string containing markup appears as text.",
  'GET /catalog\nIf-None-Match: "v42"\n\nHTTP/1.1 304 Not Modified\nETag: "v42"',
  "<Editor key={document.id} value={document.text} />\n// Re-render with the same ID to retain local state.\n// Switch IDs to reset it.",
  "const Results = memo(function Results({ rows }) {\n  return rows.map(row => <Row key={row.id} row={row} />)\n})\n// Compare profiler timings with stable vs copied rows.",
  "const start = Math.floor(scrollTop / rowHeight)\nconst end = start + Math.ceil(height / rowHeight) + 1\nconst rows = data.slice(start, end)\n// Offset this window by start * rowHeight inside a\n// spacer whose height equals data.length * rowHeight.",
  "const Report = lazy(() => import('./Report'))\nfunction Page() {\n  return <Suspense fallback={<p>Loading…</p>}>\n    <Report />\n  </Suspense>\n}",
  "const [text, setText] = useState('')\nconst deferred = useDeferredValue(text)\nreturn <>\n  <input value={text} onChange={e => setText(e.target.value)} />\n  <MemoizedResults query={deferred} />\n</>",
  "function LocalTime({ iso }) {\n  const [label, set] = useState(iso)\n  useEffect(() => set(new Date(iso).toLocaleString()), [iso])\n  return <time dateTime={iso}>{label}</time>\n}",
  "async function Product({ id }) {\n  const item = await db.product.findUnique({ where: { id } })\n  return <BuyButton id={item.id} />\n}\n// BuyButton lives in a separate 'use client' module.",
  "const user = userEvent.setup()\nrender(<Login />)\nawait user.click(screen.getByRole('button', {name:'Sign in'}))\nexpect(await screen.findByRole('alert')).toBeVisible()",
  "await page.getByRole('button', {name:'Checkout'}).click()\nawait expect(page.getByRole('heading', {\n  name:'Order confirmed'\n})).toBeVisible()",
  '<button onClick={() => modal.current.showModal()}>Edit</button>\n<dialog ref={modal} aria-labelledby="title">\n  <h2 id="title">Edit account</h2>\n  <form method="dialog"><button>Close</button></form>\n</dialog>',
  ".cards {\n  display: grid;\n  grid-template-columns: repeat(auto-fit, minmax(min(100%, 16rem), 1fr));\n  gap: 1rem;\n}",
  '<img src="/cover.webp" alt="Course cover"\n  width="800" height="450"\n  style={{ width: \'100%\', height: \'auto\' }} />',
  "Browser → route shell → feature modules → API\nAPI → session + tenant authorization → scoped queries\nCache key → tenant + resource + filters\nLogout → clear private cache and subscriptions",
  "<WidgetBoundary fallback={<Retry />}>\n  <RevenueChart />\n</WidgetBoundary>\n// WidgetBoundary is a custom class implementing\n// getDerivedStateFromError and componentDidCatch.",
  "Example rollout plan\n1. Compare baseline p95 latency and error rate.\n2. Enable the change for 5% of users.\n3. Pause if errors double over a representative window.\n4. Disable the flag and verify recovery.",
  "Practice response\n“We can deliver read-only reporting by Friday.\nEditable exports need another test cycle because they\naffect permissions. Which outcome matters most for\nthe demo? I’ll document the decision and test plan.”",
  "Prepare your own story\nSituation → affected users and observable symptoms\nTask → your responsibility and constraints\nAction → containment, diagnosis and coordination\nResult → measured recovery and prevention",
];
original.flatMap((g) => g.items).forEach((l, i) => (l.code = snippets[i]));
const syllabus = `JavaScript Foundations|Beginner|Build a shopping cart with quantities, discounts and a subtotal. Keep the original catalog unchanged and test zero quantities.
Variables & data types|What happens when JavaScript stores a value?|A variable is a name for a value. Start with const when the binding stays fixed and let when you will reassign it. Strings, numbers, booleans, null, undefined, symbols and bigints are primitives. Objects hold properties and can be shared through multiple bindings. Copying an object reference gives both names access to the same object.|const profile = { score: 0 }~const player = profile~player.score += 5~console.log(profile.score)|What will the console print?|5|0|A TypeError|const protects the binding. Mutating a property through player changes the one shared object. Use a spread copy to isolate a top-level change.
Operators & coercion|Why does adding form values sometimes concatenate them?|Input values arrive as strings. Binary plus concatenates when a primitive operand is a string. Convert explicitly and validate with Number.isFinite. Strict equality compares without coercing operands.|const price = '12'~console.log(price + 3)~console.log(Number(price) + 3)|What are the two outputs?|'123' and 15|15 and 15|'123' and '123'|The explicit conversion makes both operands numeric. Handle blank input separately because Number('') is zero.
Control flow & loops|When should you stop a loop early?|Use if for branches, for...of for iterable values and break once further work is unnecessary. continue skips a single iteration. For a first matching element, find is often clearer.|let sum = 0~for (const n of [2, -1, 4, 6]) {~  if (n < 0) continue~  if (n > 4) break~  sum += n~}|What is sum?|6|12|5|The negative value is skipped. The last value stops the loop before addition.
Functions & default parameters|What is the difference between returning and logging?|Parameters are local bindings for arguments. A return ends execution and gives the caller a result. A function without an explicit return produces undefined. Defaults apply to omitted or undefined arguments.|function greet(name = 'Guest') {~  return 'Hello ' + name~}~console.log(greet(null))|What is printed?|Hello null|Hello Guest|undefined|null is an explicit value. Use nullish coalescing inside the function to treat it as missing.
Arrays, map, filter & reduce|How do you turn records into a total?|Use filter to keep matching entries, map to transform each entry, and reduce to combine values. Seed the accumulator to handle empty arrays. Each pass costs linear time for constant work per item.|const total = [1,2,3,4]~  .filter(n => n % 2 === 0)~  .map(n => n * 2)~  .reduce((a,b) => a+b, 0)|What is total?|12|6|20|The even values 2 and 4 become 4 and 8 before summation.
Objects & destructuring|How do you safely read incomplete API responses?|Destructure fields by name and use optional chaining to stop at null or undefined. Nullish coalescing supplies a fallback while retaining false, empty strings and zero.|const { user } = { user: { age: 0 } }~const age = user?.age ?? 18|What is age?|0|18|undefined|Zero is present. A logical OR fallback would incorrectly replace it.
Scope, hoisting & TDZ|Why can a variable exist but be inaccessible?|var is function-scoped and initialized to undefined on entry. let and const are block-scoped and inaccessible before initialization. Function declarations can normally be invoked before their source line.|const x = 1~{~  console.log(x)~  let x = 2~}|What happens?|ReferenceError|Prints 1|Prints undefined|The inner binding shadows the outer one for the whole block, including its temporal dead zone.
@1-0
@1-2
Strings, maps & sets|How would you count repeated words?|Normalize case, tokenize, and keep one count per key in a Map. A Set stores only unique values. Both support efficient membership checks without scanning an array each time.|const counts = new Map()~for (const word of 'a b a'.split(' ')) {~  counts.set(word, (counts.get(word) ?? 0) + 1)~}|What is counts.size?|2|3|1|There are two distinct keys. The count for a is two.

Advanced JavaScript|Intermediate|Build a debounced search box. Prevent stale responses, handle partial failures and remove listeners when the page closes.
this, call, apply & bind|Why does a method lose its receiver when passed as a callback?|For a regular function the call site determines this. call and apply invoke immediately with an explicit receiver. bind creates a reusable function. Arrow functions capture lexical this.|const account = { id: 7, read() { return this.id } }~const read = account.read.bind(account)~console.log(read.call({id: 9}))|Which id wins?|7|9|undefined|A bound receiver cannot be replaced by call in ordinary invocation.
Prototypes & classes|Where are class methods stored?|Property lookup checks own properties before following the prototype chain. Class syntax places ordinary methods on the prototype so instances can share them. Instance fields belong to each object.|class Person { greet() { return 'Hi' } }~const a = new Person()~const b = new Person()|Is a.greet === b.greet?|Yes|No|Only after calling greet|Both lookups resolve to the same prototype method.
Higher-order functions & currying|How do you reuse logic with configuration?|Higher-order functions accept or return functions. Currying converts multiple arguments to a sequence of one-argument functions. A closure retains configuration for reuse.|const multiply = a => b => a*b~const double = multiply(2)|What is double(6)?|12|8|A function|The first call retains 2 and the second supplies 6.
Modules & bundling|What makes unused exports removable?|Static ES module imports expose dependency relationships at build time. Bundlers can remove unused exports when side effects allow. Dynamic import creates an asynchronous loading boundary.|export const add = (x,y) => x+y~export const subtract = (x,y) => x-y~// consumer.js~// import { add } from './math.js'|What is removing unused exports called?|Tree shaking|Hydration|Polyfilling|Top-level side effects can still require evaluation even if exports are unused.
@1-1
Promises, async & errors|How does await affect execution?|An async function returns a promise. await suspends that function until settlement while other work continues. Catch errors near their recovery boundary. finally runs after success or failure.|async function load() {~  try { return await Promise.reject('offline') }~  catch { return 'cached' }~}|What does load() return?|A promise fulfilled with cached|A plain string|A rejected promise|Await makes rejection visible to the local catch. Returning a rejected promise directly would bypass this catch.
@1-3
DOM events & delegation|How can one listener handle many dynamic rows?|Events travel through capture, target and usually bubble phases. Attach a handler to a stable ancestor and resolve the nearest action from event.target. preventDefault cancels default behavior. stopPropagation affects propagation.|list.addEventListener('click', event => {~  const item = event.target.closest('button')~  if (item && list.contains(item)) select(item.id)~})|What does event.currentTarget refer to here?|list|Always the button|The deepest clicked icon|currentTarget identifies the listener host while target identifies the event origin in this example.
Debounce & throttle|How do you limit expensive work during input?|Debounce waits for a quiet interval. Throttle bounds how often work can run during continuous events. Keep timer identity stable and cancel pending work when a component unmounts.|let timer~function searchLater(text) {~  clearTimeout(timer)~  timer = setTimeout(() => search(text), 300)~}|Three calls 50 ms apart produce how many searches?|One|Three|Zero|Each call cancels the preceding scheduled search until typing pauses.
Garbage collection & leaks|Why might a detached element stay in memory?|Reachable objects cannot be collected. A long-lived listener, cache or timer can retain a closure and its captured data. Compare heap snapshots after repeated mount and unmount cycles.|function subscribe(fn) {~  window.addEventListener('resize', fn)~  return () => window.removeEventListener('resize', fn)~}|Which callback should cleanup pass?|The original fn|A fresh wrapper|An empty function|Listener identity and capture mode must match for removal.
Algorithms & complexity|How can you detect duplicate IDs in one pass?|Compare time and space trade-offs. A nested scan can do quadratic work. A Set trades linear extra memory for expected linear total time with typical hash implementations.|function duplicate(ids) {~  const seen = new Set()~  for (const id of ids) {~    if (seen.has(id)) return true~    seen.add(id)~  }~  return false~}|Worst-case extra storage with n unique IDs?|O(n)|O(1)|O(n²)|All distinct keys must be retained by this approach.

TypeScript|Intermediate|Type a reusable data table with generic rows, typed columns, nullable API responses and exhaustive loading states.
Annotations & inference|When should you add a type annotation?|TypeScript checks JavaScript before execution. It infers many local types. Annotate public contracts, parameters and empty collections where intent is unclear. Types disappear at runtime.|const names: string[] = []~names.push('Sam')~names.push(4)|Which line fails type checking?|names.push(4)|names.push('Sam')|The declaration|A number is incompatible with the declared string element type.
Interfaces & type aliases|How does structural typing affect component props?|Compatibility depends on required members. Interfaces describe extendable object shapes and support declaration merging. Type aliases can also describe unions, tuples and intersections.|interface User { id: number }~const value = { id: 1, name: 'Ada' }~const user: User = value|Is this assignment valid?|Yes|No, extra property|Only with a cast|The variable satisfies the shape. Fresh object literals receive additional excess property checks.
Unions, literals & intersections|How do you constrain API parameters?|A literal union limits valid alternatives. An intersection combines obligations from multiple types. Conflicting property types can create impossible fields.|type Method = 'GET' ∪ 'POST'~type ApiRequest = { method: Method } & { path: string }|Which object satisfies this local type?|{method:'GET',path:'/'}|{method:'DELETE',path:'/'}|{method:'POST'}|Both fields are required and the method must be allowed.
@1-4
Null safety & guards|How do you handle missing results safely?|Enable strict mode. Narrow nullable results with checks before accessing properties. Non-null assertions silence the compiler without providing a runtime guarantee.|const match = users.find(u => u.id === id)~const label = match?.name ?? 'Unknown'|What happens if there is no match?|Unknown|Runtime error|An empty object|Optional chaining returns undefined and the fallback supplies a label.
Generic functions|How do you preserve input type information?|A generic type parameter ties inputs and outputs together. A constraint specifies required capabilities without discarding additional fields.|function first<T>(values: T[]): T ∪ undefined {~  return values[0]~}~const n = first([1,2])|Under strict null checks what is the return type here?|number or undefined|any|string|An empty array has no first item.
@1-5
keyof & indexed access|How would you type a property reader?|keyof produces the available property names. An indexed access type retrieves the corresponding value type. Constraining a second parameter prevents invalid keys.|function read<T, K extends keyof T>(o:T, key:K): T[K] {~  return o[key]~}~read({ id: 1 }, 'name')|Why does this fail?|name is outside keyof T|Generic functions cannot return values|The number must be a string|The inferred object exposes only id.
Mapped & conditional types|How do you derive types instead of duplicating them?|Mapped types iterate over a key union. Conditional types branch on assignability. infer captures a nested type from a matching structure.|type Flags<T> = { [K in keyof T]: boolean }~type Item<T> = T extends Array<infer U> ? U : T~type Result = Item<string[]>|What is Result?|string|string[]|boolean|The array pattern captures its element type as U.
React props & events|How do you type a reusable controlled input?|Define value and change callback as a pair. Use React.ChangeEvent for a named handler or let JSX infer inline types. ReactNode supports flexible children.|type Props = { value:string, onChange:(s:string)=>void }~function Field(p:Props) {~  return <input value={p.value}~    onChange={e => p.onChange(e.currentTarget.value)} />~}|What does the parent receive?|A string|A DOM node|The entire event|The wrapper extracts the input value and exposes a smaller contract.
Strict builds & runtime validation|Why can a typed application still crash on JSON?|Assertions do not inspect data. Treat external payloads as unknown and validate before use. Run tsc --noEmit in CI because transpilation alone can skip type checks.|function isName(x: unknown): x is string {~  return typeof x === 'string'~}|Which operation actually checks runtime data?|typeof|as string|An interface declaration|Runtime guards must implement the contract they claim.

React Essentials|Core|Build a searchable product list with controlled inputs, editable rows and an accessible empty state. Verify row identity after sorting.
@0-0
@0-1
@0-4
@0-3
@0-2
@0-5
@3-0
Render purity & Strict Mode|Why can an item appear twice after a render?|React may call components multiple times. Pure rendering produces the same UI for the same inputs and avoids mutating anything that existed before the call. Keep user actions in event handlers.|function Menu({ items }) {~  items.push('Help')~  return items.join(', ')~}|What is the safe replacement?|Return [...items,'Help'].join(', ')|Push in useMemo|Disable Strict Mode|Copying avoids mutating the caller's array on every render.
Class lifecycle & migration|How do you migrate a subscription from a class?|Classes often subscribe on mount, update on prop changes and unsubscribe on unmount. Group those operations by external resource in a function component effect with cleanup. Keep derived values in render.|useEffect(() => {~  const sub = service.watch(id)~  return () => sub.close()~}, [service, id])|What replaces componentWillUnmount for this subscription?|The returned cleanup|The dependency array alone|useMemo|Cleanup also runs before resubscription when dependencies change.

React Hooks & Patterns|Intermediate|Create a reusable useSearch hook with loading, error, cancellation and caching. Test rapid query changes and unmounting.
@2-0
@2-1
@2-2
@2-3
@2-4
@2-5
@3-1
@3-2
Stale closures & intervals|Why can a timer stop counting at one?|An interval created on mount closes over that render. If the callback only needs the previous state, pass an updater. If it reads other changing props you still need an appropriate dependency strategy.|useEffect(() => {~  const id = setInterval(() => setN(n => n+1), 1000)~  return () => clearInterval(id)~}, [])|Why does the increment stay current?|React passes the pending state|The closure re-renders every second|The interval reads the DOM|Functional updates avoid reading a captured count.
Portals & compound components|How can a modal escape clipping but keep theme access?|A portal changes DOM placement while preserving the React parent tree. Compound components such as Dialog.Trigger and Dialog.Panel can share open state through context. Handle focus separately.|return createPortal(<Panel />, document.body)|Which tree governs React event bubbling here?|React component tree|Only DOM ancestry|Neither|Events can reach React ancestors even when the DOM nodes are separated.
External stores|How do you subscribe safely under concurrent rendering?|useSyncExternalStore connects React to an external subscription. Its snapshot must keep identity until data changes. Provide a compatible server snapshot when rendering on the server.|const state = useSyncExternalStore(~  store.subscribe, store.getSnapshot~)|What can cause repeated render loops?|A fresh snapshot object on every read|A stable subscribe function|Immutable updates on changes|React compares snapshots to decide whether data changed.

Redux & Redux Toolkit|Advanced|Build an order management screen with normalized entities, a derived subtotal and an RTK Query mutation. Verify rollback after an API failure.
Store, actions & dispatch|How does an action change the UI?|The store owns application state. Dispatch describes an event. Reducers compute the next snapshot and subscribed views select the fields they need. Keep transient input state local unless multiple consumers need it.|store.dispatch({ type: 'cart/added', payload: 42 })~console.log(store.getState().cart)|What computes the next state for this plain action?|Reducer|Selector|Provider|A standard dispatch runs reducers synchronously before notifying subscribers.
@3-3
Slices & Immer|Why does push work inside a slice?|createSlice generates actions and a reducer. Immer records changes to a draft and produces an immutable result with structural sharing. Either mutate the draft or return a replacement in a case reducer.|const cart = createSlice({~  name:'cart', initialState: [],~  reducers:{ add(state, action) { state.push(action.payload) } }~})|What action type does cart.actions.add generate?|cart/add|add/cart|cart.actions.add|The slice name prefixes the reducer key.
Provider & typed hooks|How do React components reach Redux?|Provider makes a store available through context. useSelector subscribes to a selected result and useDispatch sends actions. Infer RootState and AppDispatch from the configured store.|const store = configureStore({ reducer: { cart: cart.reducer } })~type RootState = ReturnType<typeof store.getState>~type AppDispatch = typeof store.dispatch|Which hook reads updates?|useSelector|useDispatch|useRef|Dispatch returns the dispatch function without selecting state.
Reselect & derived data|How do you avoid recalculating filtered data?|createSelector memoizes a result function based on input selector outputs. Extract stable references in input selectors and transform them in the result function. Avoid storing duplicated derived lists.|const active = createSelector(~  [s => s.users],~  users => users.filter(u => u.active)~)|When can the cached result be reused?|Unchanged users reference|Every new users array|Only after a network request|Stable inputs allow reference reuse even when unrelated state changes.
Middleware & thunks|Where should Redux side effects run?|Middleware wraps dispatch and can inspect or forward actions. Thunks receive dispatch and getState for async orchestration. Listener middleware reacts to events such as logout across features.|const audit = store => next => action => {~  log(action.type)~  return next(action)~}|What forwards this action?|next(action)|store.getState()|log(action.type)|Omitting next swallows this action. Dispatching it again can recurse.
Async lifecycles|How should a screen represent an async thunk?|createAsyncThunk dispatches pending, fulfilled and rejected actions. Handle them in extraReducers. Track requestId to ignore superseded responses. Use unwrap when the calling component needs a rejected promise on failure.|try {~  await dispatch(loadUser(id)).unwrap()~  navigate('/profile')~} catch { showError() }|What causes a failed thunk to reach catch here?|unwrap()|extraReducers alone|useSelector|A normal thunk dispatch promise resolves to the final action for createAsyncThunk.
Normalized entities|How do you avoid duplicated records?|Keep a canonical entity per ID and reference it by ID elsewhere. createEntityAdapter provides reducers and selectors for ids and entities. Keep ordering separate from the records.|const users = createEntityAdapter()~const state = users.getInitialState()|Which structure provides direct lookup by ID?|entities|ids.indexOf|A filtered copy|An entity dictionary avoids scanning the whole list.
@3-4
RTK Query & invalidation|How can editing a record update all visible lists?|Define an API slice, add its reducer and middleware, then consume generated hooks. Query tags describe cached resources. Mutations invalidate matching tags so active subscribers can refetch.|getOrders: build.query({~  query: () => '/orders', providesTags: ['Orders']~})|What should an addOrder mutation declare?|invalidatesTags: ['Orders']|providesTags only|A new store|Matching tags connect the mutation to affected active queries.
Redux debugging & persistence|Why keep actions serializable?|Plain data is easier to inspect, replay, persist and migrate. Keep sockets and promises in services. Persist only selected safe fields with a version and reset user-specific data on logout.|const event = { type:'saved', payload: Date.now() }|Which value is easiest to replay and serialize?|Numeric timestamp|Live socket|Promise|Capture time outside the reducer to keep replays deterministic.

Node.js & Express|Advanced|Build an Express orders API with pagination, schema checks, authenticated updates and integration tests. Add a streaming CSV export and graceful shutdown.
Node runtime & npm|How does server-side JavaScript differ from browser code?|Node executes JavaScript with V8 and provides filesystem, process and network APIs. A package manifest defines scripts and dependencies. Commit the lockfile for reproducible installation and keep private configuration outside the frontend.|const port = Number(process.env.PORT ?? 3000)~console.log(port)|Which installs from a consistent npm lockfile in CI?|npm ci|npm init|npm run dev|npm ci rejects manifest drift and starts with a clean dependency tree.
CommonJS & ESM|How does Node select a module format?|CommonJS uses require and module.exports. ES modules use import and export. Explicit .mjs and .cjs extensions clarify the format. Set type in package.json for ordinary .js files.|import { readFile } from 'node:fs/promises'~const text = await readFile('./notes.txt','utf8')|Which file supports top-level await directly?|notes.mjs|notes.cjs|package.json|ES modules support asynchronous evaluation.
Event loop & libuv|Why can a single CPU-heavy request slow every client?|JavaScript callbacks usually run on one event loop per isolate. libuv coordinates OS network events and a pool for operations such as filesystem work. A long synchronous callback delays unrelated requests.|app.get('/report', (req,res) => {~  const result = expensiveLoop()~  res.json(result)~})|What helps isolate sustained CPU work?|A bounded worker thread pool|Wrapping the loop in async|A longer HTTP timeout|An async keyword does not move synchronous computation to another thread.
Buffers & streams|How would you export a multi-gigabyte file?|Buffers hold bytes. Readable and writable streams move chunks incrementally. Backpressure lets a slow consumer limit production. pipeline coordinates errors and teardown.|import { pipeline } from 'node:stream/promises'~await pipeline(createReadStream(file), response)|What does write returning false normally signal?|Wait for drain|All bytes are lost|End of file|Continuing without respecting pressure can inflate memory use.
Events & cleanup|When would you use EventEmitter?|Emitters decouple in-process producers from listeners. emit invokes listeners synchronously in registration order. Remove long-lived subscriptions, handle error events and use once for a single notification.|bus.once('ready', start)~bus.emit('ready')~bus.emit('ready')|How often does start run?|Once|Twice|Never|once unregisters after the first delivery.
Express middleware|How does a request move through Express?|Middleware runs in registration order. Parse JSON before reading bodies. Authenticate before protected routes and either end the response or call next. Place error handlers after routes.|app.use(express.json())~app.use('/orders', authenticate, ordersRouter)~app.use((err,req,res,next) => res.status(500).json({error:'Failed'}))|Which signature identifies error middleware?|Four parameters|Two parameters|An async keyword|Express recognizes the leading error argument via the four-argument signature.
REST contracts & validation|How would you design create and update endpoints?|Use resource URLs, POST for creation, PUT for idempotent replacement and PATCH for partial edits. Validate bodies and bound pagination. Use stable errors and avoid exposing stacks.|app.post('/orders', async (req,res) => {~  const order = await create(validate(req.body))~  res.status(201).location('/orders/'+order.id).json(order)~})|Which status means created?|201|204|409|A Location header identifies the created resource. Express 5 forwards rejected handler promises.
Sessions, JWT & permissions|How would you protect account routes?|Authenticate credentials through a trusted identity system. Sessions use an opaque identifier with server-side state. Validate token signature, expiry, audience and issuer before trusting claims. Check ownership on each operation.|const order = await findOrder(req.user.id, req.params.id)~if (!order) return res.sendStatus(404)|What belongs in the lookup?|Authenticated owner and requested ID|Only a client-supplied owner|Only the visible row number|Authentication alone does not establish resource ownership.
SQL, indexes & transactions|How do you avoid partial writes when creating an order?|Group related writes in a transaction on the same connection. Roll back on failure. Parameterize user values. Index columns used together for filtering and ordering, then inspect the query plan.|SELECT id FROM orders~WHERE owner_id = $1~ORDER BY created_at DESC LIMIT 20|Which index fits this query pattern?|owner_id, created_at|description alone|price alone|The leading equality column narrows the range and the next supports ordering.
Caching, queues & retries|How do you keep slow notifications off the request path?|Persist work to a durable queue and process it asynchronously. Expect duplicate delivery and assign idempotency keys. Use bounded retries with backoff. Cache frequent reads with explicit invalidation and expiry.|if (await alreadyProcessed(job.id)) return~await sendWithIdempotencyKey(job.id, job.payload)|Why pass an idempotency key to the provider?|Retries can repeat a completed side effect|It increases concurrency|It encrypts the payload|A local check alone can race or miss a crash after sending.
WebSockets & SSE|How would you deliver live status updates?|SSE streams text events over HTTP from server to client. WebSockets allow two-way messages. Authenticate subscriptions, handle disconnects and resume from event IDs when available.|const feed = new EventSource('/events')~feed.onmessage = e => render(JSON.parse(e.data))|Which API closes this client?|feed.close()|feed.end()|feed.abort()|Close subscriptions on unmount to avoid duplicate updates.
API testing & operations|How do you deploy a reliable service?|Test routes with realistic requests and isolated fixtures. Include authorization and invalid bodies. Track latency percentiles and error rates with correlation IDs. On shutdown stop accepting traffic, drain requests and close pools with a deadline.|process.on('SIGTERM', () => {~  server.close(() => pool.end())~})|What should readiness indicate?|Can safely receive traffic|Every test ever passed|The process has a PID|Readiness can change while a process is alive. Add a deadline for stuck connections.

Routing, APIs & Security|Advanced|Build protected nested routes with URL filters and cancellation. Demonstrate access denial at the API and a reliable retry path.
@4-0
@4-1
@4-2
@4-3
@4-4
Nested routes & loaders|How do you avoid waterfalls in nested pages?|Match URL segments to parent layouts and child pages. Render children through Outlet. Data routers can start matching loaders before component mount and expose route-level pending and error UI.|const route = { path:'users/:id',~  loader: ({params}) => fetch('/api/users/'+params.id),~  Component: Profile }|Where does the path parameter come from?|params.id|location.hash only|A Redux action|The route matcher extracts dynamic path segments.

Performance & Modern React|Expert|Profile a slow dashboard. Record baseline interaction latency, isolate the expensive subtree and compare production timings after optimization.
@5-0
@5-1
@5-2
@5-3
@5-4
@5-5
@5-6
Next.js rendering strategies|When would you pre-render a route?|Static generation reuses HTML for shared content. Request-time rendering supports personalized pages. Revalidation refreshes cached content on a schedule or event. Keep private responses out of shared caches.|// App Router server component~const result = await fetch(url, { cache: 'no-store' })|Which strategy suits a private account page?|Request-scoped rendering|Public shared HTML cache|One static page with user data|Data freshness and privacy determine caching policy.
Actions & optimistic UI|How can a form feel instant while a request is pending?|In React 19 useActionState associates a state result and pending flag with an action. useOptimistic can show a temporary update while an action runs. Reconcile against authoritative data and show errors on failure.|const [message, action, pending] = useActionState(save, '')~return <form action={action}><button disabled={pending}>Save</button>{message}</form>|What does save receive before the submitted form data?|Previous state|A DOM event|A store instance|useActionState prepends the previous result to the action arguments.

Testing, CSS & Accessibility|Advanced|Build a responsive modal form. Test submission, error recovery, keyboard focus and small screens with a browser test.
Semantic HTML & forms|Why choose native controls?|Native buttons provide keyboard behavior, roles and focus. Associate labels with inputs, group related fields and announce errors. Give non-submit buttons an explicit type inside forms.|<label htmlFor="email">Email</label>~<input id="email" type="email" required />|Which attribute connects this JSX label to the field?|htmlFor|placeholder|name|The label references the input id and provides its accessible name.
CSS cascade & box model|Why can a 200px component overflow its column?|The cascade resolves declarations by origin, importance, layer, specificity and order. With content-box, padding and borders add to width. border-box includes them in the specified width.|.box { width:200px; padding:10px; border:1px solid; box-sizing:content-box }|What is the outer width without margins?|222px|200px|220px|Both horizontal edges add 11px.
@6-3
@6-2
@6-0
@6-1
@6-4

System Design & Leadership|Expert|Present a 30-minute multi-tenant design. Include a diagram, API contracts, accessibility, performance budgets, failure modes and a staged rollout.
@7-0
@7-1
@7-2
Micro-frontends & design systems|When should teams independently deploy frontend features?|Start with feature modules and shared design tokens. Independent release requirements may justify route-level micro-frontends. Define ownership, dependency compatibility, navigation and observability contracts before splitting.|shell → identity + navigation~orders → versioned API + design tokens~reports → independent route + error boundary|Which need most strongly supports a split?|Independent releases across teams|Changing a button color|A small single-team form|Runtime composition adds coordination and bundle overhead.
@7-3
@7-4`;
export const groups = syllabus.split("\n\n").map((block, g) => {
  const [header, ...rows] = block.split("\n");
  const [title, level, project] = header.split("|");
  const items = rows.map((line, i) => {
    if (line.startsWith("@")) {
      const [a, b] = line.slice(1).split("-");
      return { ...original[a].items[b], g, i };
    }
    const [name, q, lesson, code, test, right, b, c, why] = fields(line, 9);
    return {
      id: "v2-" + g + "-" + i,
      g,
      i,
      name,
      q,
      lesson,
      code: code.replaceAll("~", "\n").replaceAll("∪", "|"),
      test,
      right,
      b,
      c,
      why,
    };
  });
  return { title, level, project, items };
});
export const all = groups.flatMap((g) => g.items);

export const resources = [
  [
    "MDN JavaScript Guide",
    "developer.mozilla.org/en-US/docs/Web/JavaScript/Guide",
    "Trace this example by hand. Which values are copied and which objects are shared? Change one input to null and predict the result.",
  ],
  [
    "MDN JavaScript Reference",
    "developer.mozilla.org/en-US/docs/Web/JavaScript/Reference",
    "Explain execution order, retained references and the cost as input grows. Give an example of a production bug caused by a wrong assumption here.",
  ],
  [
    "TypeScript Handbook",
    "www.typescriptlang.org/docs/handbook/intro.html",
    "Separate the guarantees made by the compiler from those enforced at runtime. Show one invalid input that would need a runtime guard.",
  ],
  [
    "React Learn",
    "react.dev/learn",
    "Identify who owns the data. Walk through an initial render and a user update. What should happen if the component remounts?",
  ],
  [
    "React Hooks reference",
    "react.dev/reference/react/hooks",
    "Trace a mount, an update and an unmount. Which values must stay stable? Which external resources need cleanup?",
  ],
  [
    "Redux Essentials",
    "redux.js.org/tutorials/essentials/part-1-overview-concepts",
    "Trace a user action from dispatch to the next render. Identify a simpler local alternative and explain at what scale you would choose Redux.",
  ],
  [
    "Node.js Learn",
    "nodejs.org/en/learn",
    "What happens if 500 clients arrive together? Identify the bottleneck, a failure mode, a recovery strategy and a metric you would monitor.",
  ],
  [
    "MDN HTTP guides",
    "developer.mozilla.org/en-US/docs/Web/HTTP",
    "Walk through two overlapping requests, an expired session and a server error. Explain where to validate input and which failures are safe to retry.",
  ],
  [
    "React reference",
    "react.dev/reference/react",
    "Name a measurable performance problem, propose a baseline experiment and explain how you would detect a regression after releasing the change.",
  ],
  [
    "WAI accessibility tutorials",
    "www.w3.org/WAI/tutorials/",
    "Describe a keyboard-only user journey. Decide which behavior to test in isolation and which needs a real browser, then justify the split.",
  ],
  [
    "Web performance guides",
    "web.dev/learn/performance/",
    "Prepare a two-minute client explanation. Include one alternative, a cost estimate, a rollout metric and an example of how you would respond to disagreement.",
  ],
];
