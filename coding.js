const demos = [
  [
    "0-2",
    "Build a counter that adds two per click using two queued updates.",
    "I use functional updates because both calls otherwise read the same snapshot. React can batch them and still apply both increments in order.",
    "Click twice and expect 4. Reset and expect 0.",
    `function App(){
  const [count,setCount]=useState(0)
  function add(){
    setCount(n=>n+1)
    setCount(n=>n+1)
  }
  return <><button onClick={add}>Count {count}</button>
    <button onClick={()=>setCount(0)}>Reset</button></>
}`,
  ],
  [
    "3-0",
    "Build a case-insensitive searchable list with an empty state.",
    "I store just the query and derive the matching rows. That avoids synchronization effects and handles clearing naturally. For a large result set I would profile filtering separately from rendering.",
    "Type RE, then xyz, then clear the input.",
    `function App(){
  const [q,setQ]=useState('')
  const list=['React','Redux','Node'].filter(
    name=>name.toLowerCase().includes(q.trim().toLowerCase())
  )
  return <><input aria-label="Search" value={q}
    onChange={e=>setQ(e.target.value)}/>
    {list.length ? list.map(name=><p key={name}>{name}</p>)
      : <p role="status">No matches</p>}</>
}`,
  ],
  [
    "v2-1-8",
    "Implement useDebounce and show only the settled search term.",
    "I separate immediate input state from the value used for searching. Each effect cancels its previous timer before scheduling another one. In a real search I also protect against out-of-order responses.",
    "Type three letters rapidly. Only the final query should appear after 400 ms.",
    `function useDebounce(value,delay){
  const [settled,set]=useState(value)
  useEffect(()=>{
    const id=setTimeout(()=>set(value),delay)
    return ()=>clearTimeout(id)
  },[value,delay])
  return settled
}
function App(){
  const [text,set]=useState('')
  const query=useDebounce(text,400)
  return <><input aria-label="Search" value={text}
    onChange={e=>set(e.target.value)}/>
    <p>Searching for {query}</p></>
}`,
  ],
  [
    "v2-4-8",
    "Build a start, pause and reset timer without creating duplicate intervals.",
    "I let one effect own the interval and use a functional updater to avoid stale counts. For time accuracy in background tabs I would derive elapsed time from timestamps instead of counting callbacks.",
    "Start, pause, resume and reset. Watch for speed changes.",
    `function App(){
  const [run,toggle]=useState(false)
  const [seconds,set]=useState(0)
  useEffect(()=>{
    if(!run) return
    const id=setInterval(()=>set(t=>t+1),1000)
    return ()=>clearInterval(id)
  },[run])
  return <>{seconds}s
    <button onClick={()=>toggle(!run)}>{run?'Pause':'Start'}</button>
    <button onClick={()=>{toggle(false);set(0)}}>Reset</button></>
}`,
  ],
  [
    "0-3",
    "Create a todo list with add, toggle and delete. Support duplicate labels.",
    "I generate a stable ID when the user adds a row. Updates replace just the affected object and deletion filters by ID, so duplicate labels are safe. In production I would reconcile IDs with the server.",
    "Add the same label twice, check the second, then delete the first.",
    `function App(){
  const [rows,set]=useState([])
  const id=useRef(0)
  function submit(e){
    e.preventDefault()
    const input=e.currentTarget.elements.task
    const text=input.value.trim()
    if(!text)return
    set([...rows,{id:id.current++,text,done:false}])
    input.value=''
  }
  return <><form onSubmit={submit}>
    <input name="task" aria-label="Task"/><button>Add</button>
  </form>{rows.map(r=><div key={r.id}>
    <label><input type="checkbox" checked={r.done}
      onChange={()=>set(rows.map(x=>x.id===r.id?{...x,done:!x.done}:x))}/>
      {r.text}</label>
    <button onClick={()=>set(rows.filter(x=>x.id!==r.id))}>Delete</button>
  </div>)}</>
}`,
  ],
  [
    "0-1",
    "Build an accessible accordion with at most one open panel.",
    "I store a single active ID so the one-open rule follows from the data model. Native buttons support keyboard activation, and aria-expanded exposes state. A second click clears the active ID.",
    "Open the second panel, then use Enter to collapse it.",
    `function App(){
  const [active,set]=useState(null)
  return ['Props','State','Context'].map((name,i)=>
    <section key={name}>
      <button aria-controls={'panel'+i} aria-expanded={active===i}
        onClick={()=>set(active===i?null:i)}>{name}</button>
      <div id={'panel'+i} hidden={active!==i}>
        {['Parent inputs','Component memory','Shared values'][i]}
      </div>
    </section>)
}`,
  ],
  [
    "4-1",
    "Simulate two overlapping searches and ensure the latest one wins.",
    "I associate each effect with one query and invalidate that effect during cleanup. An old completion cannot replace a newer result. For real fetch calls I would also cancel the transport to save resources.",
    "Click slow then fast. Wait two seconds and verify Fast remains visible.",
    `function App(){
  const [q,setQ]=useState('')
  const [result,set]=useState('')
  useEffect(()=>{
    if(!q)return
    let current=true
    set('Loading')
    const request=new Promise(resolve=>
      setTimeout(()=>resolve(q),q==='Slow'?1500:150))
    request.then(value=>{if(current)set(value)})
    return ()=>{current=false}
  },[q])
  return <>{['Slow','Fast'].map(x=>
    <button key={x} onClick={()=>setQ(x)}>{x}</button>)}
    <p role="status">{result}</p></>
}`,
  ],
  [
    "3-2",
    "Implement undo and redo with a reducer.",
    "I model past, present and future explicitly. Undo moves the current value into future, redo reverses that step and a new edit clears future. For large documents I would cap history or store patches.",
    "Add twice, undo, add again. Redo must be disabled.",
    `function reducer(s,a){
  const {past,present,future}=s
  if(a==='add')return {past:[...past,present],present:present+1,future:[]}
  if(a==='undo' && past.length)return {
    past:past.slice(0,-1),present:past.at(-1),future:[present,...future]}
  if(a==='redo' && future.length)return {
    past:[...past,present],present:future[0],future:future.slice(1)}
  return s
}
function App(){
  const [s,send]=useReducer(reducer,{past:[],present:0,future:[]})
  return <>{s.present}
    <button onClick={()=>send('add')}>Add</button>
    <button disabled={!s.past.length} onClick={()=>send('undo')}>Undo</button>
    <button disabled={!s.future.length} onClick={()=>send('redo')}>Redo</button></>
}`,
  ],
  [
    "v2-2-5",
    "Implement a generic TypeScript list that accepts a typed render function.",
    "I relate rows and the renderer through the same generic parameter and require an ID for stable keys. Callers get inferred field names. I would type-check the contract separately with tsc.",
    "Verify both names render. Change the renderer to show the IDs.",
    `function List<T extends {id:number}>({items,render}:{
  items:T[], render:(item:T)=>React.ReactNode
}){
  return <ul>{items.map(x=><li key={x.id}>{render(x)}</li>)}</ul>
}
function App(){
  return <List items={[{id:1,name:'Sam'},{id:2,name:'Priya'}]}
    render={x=><strong>{x.name}</strong>}/>
}`,
  ],
  [
    "6-2",
    "Implement a modal with initial focus and keyboard dismissal.",
    "I use showModal to get native modal behavior and inert background content. The dialog has a name and an explicit close action. I verify Escape and focus restoration in a real browser.",
    "Open it, press Escape, then activate the opener again with the keyboard.",
    `function App(){
  const ref=useRef(null)
  return <><button onClick={()=>ref.current.showModal()}>Open</button>
    <dialog ref={ref} aria-labelledby="heading">
      <h2 id="heading">Confirm changes</h2>
      <button autoFocus onClick={()=>ref.current.close()}>Close</button>
    </dialog></>
}`,
  ],
];
export const components = demos.map(([id, q, a, check, code]) => ({
  id,
  q,
  a,
  check,
  code,
  kind: "React coding",
  key: "component-" + id,
}));
export const labNotes = [
  [
    "v2-0-4",
    "I accumulate price times quantity with an initial zero. This handles empty carts in linear time and constant extra space. I would use integer minor units for actual currency.",
  ],
  [
    "v2-0-5",
    "I use optional chaining and a nullish default. An empty name is different from an absent field, so I avoid a truthiness fallback.",
  ],
  [
    "v2-0-9",
    "I count each status in one pass. For a large input I use a null-prototype accumulator to avoid inherited keys and copying the entire map on every iteration.",
  ],
  [
    "1-0",
    "I close over the starting value and increment before returning. Each factory call creates an independent lexical binding.",
  ],
  [
    "v2-1-2",
    "I use a Map and check membership separately so cached zero values work. The key must cover every input that affects the result. I would bound the cache for an unbounded domain.",
  ],
  [
    "0-2",
    "I capture the step and return a pure updater. React supplies the latest pending count, so multiple increments compose.",
  ],
  [
    "1-2",
    "I use map and copy only the matching record. This is linear in the array length and keeps references stable for unchanged rows.",
  ],
  [
    "3-0",
    "I derive open items with filter. It leaves the source unchanged and avoids duplicated state that can drift out of sync.",
  ],
  [
    "3-2",
    "I handle each action as a pure transition. Unknown actions return the existing state, which makes unrelated dispatches safe.",
  ],
  [
    "v2-1-10",
    "A Set preserves insertion order and removes duplicate IDs. It needs linear extra space and expected linear time.",
  ],
  [
    "v2-5-7",
    "I keep order in ids and use a dictionary for direct reads. I assume unique IDs and would clarify the merge policy if duplicates are allowed.",
  ],
  [
    "v2-5-4",
    "I traverse the ordered IDs, look up the records and select active names. I would memoize this derived array for a frequently updated Redux screen.",
  ],
  [
    "v2-2-10",
    "I validate the actual runtime fields before treating the payload as typed. I reject fractional IDs, missing names and null inputs.",
  ],
  [
    "v2-6-6",
    "I clamp size before computing offset so both use the same page length. For large changing datasets I would switch to a stable cursor.",
  ],
  [
    "v2-6-5",
    "I check the trusted user role and take exactly one branch. Authentication must run first. Resource ownership still requires a separate check.",
  ],
];
export const algorithms = [
  [
    "v2-1-10",
    "Two sum",
    "Return the first pair of indices whose numbers sum to target, or [] if absent. Scan by increasing second index.",
    "nums,target",
    `(()=>{
  const seen=new Map()
  for(let i=0;i<nums.length;i++){
    const x=nums[i]
    if(seen.has(target-x)) return [seen.get(target-x),i]
    if(!seen.has(x))seen.set(x,i)
  }
  return []
})()`,
    'solve([3,3],6).join()==="0,1" && solve([1,2,4],5).join()==="0,2" && solve([2],4).length===0',
    "I check for the complement before inserting the current item so I never reuse one index. A Map gives expected linear time with linear extra space.",
  ],
  [
    "v2-1-8",
    "Debounce",
    "Return a trailing debounce wrapper that preserves the receiver and the latest arguments.",
    "fn,delay",
    `(()=>{
  let timer
  return function(...args){
    clearTimeout(timer)
    timer=setTimeout(()=>fn.apply(this,args),delay)
  }
})()`,
    'await (async()=>{const seen=[];const f=solve(function(x){seen.push(this.id+x)},20); f.call({id:1},3);f.call({id:4},2);if(seen.length)return false;await new Promise(r=>setTimeout(r,60));return seen.join()==="6"})()',
    "I close over one timer per wrapper. Each call cancels pending work and schedules the latest arguments. A regular outer function and arrow callback preserve the receiver.",
  ],
  [
    "v2-0-4",
    "Flatten nested arrays",
    "Flatten a nested numeric array in order without Array.flat.",
    "xs",
    "xs.reduce((acc,x)=>{if(Array.isArray(x))acc.push(...solve(x));else acc.push(x);return acc},[])",
    'solve([1,[2,[3]],[],4]).join()==="1,2,3,4" && solve([]).length===0',
    "I recursively visit nested arrays and preserve left-to-right order. This concise version copies nested results and risks deep recursion. For large inputs I would use an explicit stack and a shared result array.",
  ],
  [
    "v2-0-9",
    "First unique character",
    "Return the first character occurring once in a string or null.",
    "text",
    `(()=>{
 const count=new Map()
 for(const c of text)count.set(c,(count.get(c)??0)+1)
 for(const c of text)if(count.get(c)===1)return c
 return null
})()`,
    'solve("aabcbd")==="c" && solve("aabb")===null && solve("")===null',
    "I count code points, then scan the original order to find the first unique value. Both passes are linear. I would clarify whether a character means a code point or a grapheme.",
  ],
  [
    "v2-1-2",
    "Curry a function",
    "Curry a fixed positive arity function. Support grouped arguments.",
    "fn",
    "function curried(...args){return args.length>=fn.length?fn(...args):(...rest)=>curried(...args,...rest)}",
    "solve((a,b,c)=>a+b+c)(1)(2)(3)===6 && solve((a,b,c)=>a*b*c)(2,3)(4)===24",
    "I accumulate arguments in closures until I reach the declared arity. This assumes a fixed signature because defaults and rest parameters change what length reports.",
  ],
  [
    "1-3",
    "Implement Promise.all",
    "Return a promise for an array of values or promises in original order, rejecting on the first failure. Do not call Promise.all.",
    "xs",
    `new Promise((resolve,reject)=>{
 const out=[]
 let left=xs.length
 if(!left)resolve(out)
 xs.forEach((x,i)=>Promise.resolve(x).then(v=>{
   out[i]=v
   if(--left===0)resolve(out)
 },reject))
})`,
    '(await solve([new Promise(r=>setTimeout(()=>r(1),25)),2])).join()==="1,2" && (await solve([])).length===0 && await solve([Promise.reject("bad")]).then(()=>false,e=>e==="bad")',
    "I normalize each input with Promise.resolve and store completions by input index. A counter tracks completion, including an explicit empty case. The first rejection settles the result without cancelling the others.",
  ],
  [
    "v2-1-10",
    "Balanced brackets",
    "Return whether a string of round, square and curly brackets is balanced.",
    "text",
    `(()=>{
 const stack=[],pairs={')':'(',']':'[','}':'{'}
 for(const c of text){
   if(c in pairs){if(stack.pop()!==pairs[c])return false}
   else stack.push(c)
 }
 return stack.length===0
})()`,
    'solve("([]{})")===true && solve("([)]")===false && solve("]")===false && solve("(")===false && solve("")===true',
    "A stack matches the most recent unmatched opener. I reject an unexpected closing bracket immediately and require an empty stack at the end. Time and worst-case space are linear.",
  ],
  [
    "v2-1-9",
    "LRU cache",
    "Return a cache with get(key) and put(key,value). Positive capacity. Reads refresh recency. Missing keys return -1.",
    "capacity",
    `(()=>{
 const data=new Map()
 function put(k,v){
   data.delete(k)
   data.set(k,v)
   if(data.size>capacity)data.delete(data.keys().next().value)
 }
 return {put,get(k){
   if(!data.has(k))return -1
   const v=data.get(k)
   put(k,v)
   return v
 }}
})()`,
    "(()=>{const c=solve(2);c.put(1,0);c.put(2,2);if(c.get(1)!==0)return false;c.put(3,3);return c.get(2)===-1 && c.get(1)===0 && c.get(3)===3})()",
    "Map preserves insertion order. I delete and reinsert a hit to mark it as recent and evict the oldest key when over capacity. For explicit constant-time recency operations I can combine a hash map and doubly linked list.",
  ],
];

export const tasks = [
  [
    "Cart total",
    "Sum price times quantity for all items. Return zero for an empty cart.",
    "cart",
    "cart.reduce((sum,x)=>sum+x.price*x.quantity,0)",
    "solve([{price:4,quantity:2},{price:3,quantity:0}])===8 && solve([])===0",
  ],
  [
    "Safe display name",
    "Return user.profile.name or Guest when missing. Preserve an empty string.",
    "user",
    'user?.profile?.name ?? "Guest"',
    'solve(null)==="Guest" && solve({})==="Guest" && solve({profile:{name:""}})==="" && solve({profile:{name:"Jo"}})==="Jo"',
  ],
  [
    "Group by status",
    "Return an object mapping status strings to their frequencies.",
    "rows",
    "rows.reduce((a,r)=>{a[r.status]=(a[r.status]??0)+1;return a},Object.create(null))",
    'solve([{status:"ok"},{status:"ok"}]).ok===2 && Object.keys(solve([])).length===0',
  ],
  [
    "Private counter",
    "Return a function that increments a private counter before returning it. Each counter must be independent.",
    "start",
    "() => ++start",
    "(()=>{const a=solve(0),b=solve(4);return a()===1 && b()===5 && a()===2})()",
  ],
  [
    "Memoize one argument",
    "Accept a function of one number and cache its result per argument, including zero results.",
    "fn",
    "(()=>{const cache=new Map(); return x=>{if(!cache.has(x))cache.set(x,fn(x)); return cache.get(x)}})()",
    "(()=>{let n=0;const f=solve(x=>{n++;return x*2});return f(0)===0 && f(2)===4 && f(0)===0 && n===2})()",
  ],

  [
    "Functional updater",
    "Return the updater function you would pass to setCount to add step to the latest count.",
    "step",
    "prev => prev + step",
    "solve(2)(3)===5 && solve(-1)(0)===-1",
  ],
  [
    "Immutable toggle",
    "Toggle done for a matching id. Return a new array and preserve unchanged item references.",
    "items, id",
    "items.map(x => x.id === id ? {...x, done: !x.done} : x)",
    "out!==items && out[0]===items[0] && out[1].done===true && items[1].done===false && solve(out,2)[1].done===false",
  ],
  [
    "Derived state",
    "Return only open items (done is false) without mutating the array.",
    "items",
    "items.filter(x => !x.done)",
    "solve(items).length===1 && solve(items)[0].id===2 && solve([]).length===0 && items.length===2",
  ],
  [
    "Counter reducer",
    'Support actions {type:"add", amount:number} and {type:"reset"}. Return the old numeric state for unknown actions.',
    "state, action",
    'action.type==="add" ? state+action.amount : action.type==="reset" ? 0 : state',
    'solve(4,{type:"add",amount:3})===7 && solve(7,{type:"reset"})===0 && solve(1,{})===1',
  ],
  [
    "Deduplication",
    "Merge two pages of numeric IDs, preserving first occurrence order and removing duplicates.",
    "a, b",
    "[...new Set([...a,...b])]",
    'JSON.stringify(solve([3,1,3],[1,2]))==="[3,1,2]" && solve([],[]).length===0',
  ],
  [
    "Normalize entities",
    "Return an object with ids in input order and an entities dictionary keyed by id.",
    "rows",
    "({ids:rows.map(x=>x.id), entities:Object.fromEntries(rows.map(x=>[x.id,x]))})",
    'solve(items).entities[2]===items[1] && solve(items).ids.join()==="1,2" && solve([]).ids.length===0',
  ],
  [
    "Redux selector",
    "Return the names of active users in the order specified by state.ids.",
    "state",
    "state.ids.map(id=>state.entities[id]).filter(u=>u.active).map(u=>u.name)",
    'solve({ids:[2,1,3],entities:{1:{active:true,name:"A"},2:{active:true,name:"B"},3:{active:false,name:"C"}}}).join()==="B,A"',
  ],
  [
    "Runtime validation",
    "Accept only non-null objects with an integer id and a string name. Return a boolean.",
    "x",
    'Number.isInteger(x?.id) && typeof x.name==="string"',
    'solve(null)===false && solve({id:"1",name:"A"})===false && solve({id:1,name:"A"})===true && solve({id:1.2,name:"A"})===false',
  ],
  [
    "API pagination",
    "Given numeric page and size, return {limit, offset}. Pages start at one. Clamp size between 1 and 100 and page to at least 1. Inputs are integers.",
    "page,size",
    "(()=>{const limit=Math.max(1,Math.min(100,size)); return {limit,offset:(Math.max(1,page)-1)*limit}})()",
    "solve(3,200).offset===200 && solve(0,8).offset===0 && solve(1,0).limit===1 && solve(3,10).offset===20",
  ],
  [
    "Express middleware",
    "Return a middleware function that calls next() for req.user.role matching role, and otherwise calls res.sendStatus(403).",
    "role",
    "(req,res,next)=>req.user?.role===role ? next() : res.sendStatus(403)",
    '(()=>{const f=solve("editor"),calls=[],r={sendStatus:x=>calls.push(x)},next=()=>calls.push(200);f({},r,next);f({user:{role:"viewer"}},r,next);f({user:{role:"editor"}},r,next);return calls.join()==="403,403,200"})()',
  ],
];

for (const [id, title, prompt, args, code, tests, answer] of algorithms) {
  tasks.push([title, prompt, args, code, tests]);
  labNotes.push([id, answer]);
}
