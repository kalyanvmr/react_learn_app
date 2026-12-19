// Editable, deterministic examples for the JS scratchpad. The complete upstream
// Vitest suites stay alongside the individual exercises in the practice project.
export const samples = [
  [
    "let n=0; const add=api.debounce(()=>n++,10); add(); add(); await wait(50)",
    "n",
    1,
  ],
  ["let n=0; const add=api.throttle(()=>n++,100); add(); add()", "n", 1],
  [
    "let n=0; const square=api.memoize(x=>{n++;return x*x}); square(2)",
    "[square(2),n]",
    [4, 1],
  ],
  ["const add=api.curry((a,b,c)=>a+b+c)", "add(1)(2)(3)", 6],
  [
    "const original={a:{n:1}}; const copy=api.deepClone(original); copy.a.n=4",
    "original.a.n",
    1,
  ],
  ["", "api.flatten([1,[2,[3]]])", [1, 2, [3]]],
  ["", "api.pipe(x=>x+1,x=>x*3)(4)", 15],
  ["let n=0; const run=api.once(()=>++n); run(); run()", "n", 1],
  ["", "api.deepEqual({a:[1,2]}, {a:[1,2]})", true],
  ["", "api.get({a:{b:42}},'a.b')", 42],
  ["", "await api.promiseAll([Promise.resolve(2),1])", [2, 1]],
  [
    "let attempts=0; const result=await api.retry(()=>{if(++attempts<2)throw Error('Retry'); return 'ok'},{delay:1})",
    "[result,attempts]",
    ["ok", 2],
  ],
  [
    "const hub=new api.EventEmitter(); let n=0; hub.once('test',()=>n++); hub.emit('test'); hub.emit('test')",
    "n",
    1,
  ],
  [
    "const cache=new api.LRUCache(2); cache.put('a',1);cache.put('b',2);cache.get('a');cache.put('c',3)",
    "cache.get('a')",
    1,
  ],
  ["", "await api.promisePool([async()=>1, async()=>2],1)", [1, 2]],
  ["", "api.myCall(function(x){return this.n+x},{n:4},8)", 12],
  ["", "api.myMap([1,2,3],x=>x*2)", [2, 4, 6]],
  ["", "api.chunk([1,2,3,4,5],2)", [[1, 2], [3, 4], [5]]],
  ["", "api.twoSum([2,7,11,15],9)", [0, 1]],
  ["", "api.camelCase('hello world')", "helloWorld"],
  ["", "api.classNames('btn', {active:true,hidden:false})", "btn active"],
  [
    "const store=api.createStore({n:0});store.setState({n:1})",
    "store.getState().n",
    1,
  ],
  ["", "api.parseQuery('q=react%20hooks').q", "react hooks"],
  [
    "const parent=document.createElement('main'); parent.innerHTML='<p>React</p>'",
    "api.getDepth(parent.firstChild)",
    1,
  ],
];
export function example(index) {
  const [setup, expression, expected] = samples[index];
  return [
    "// Edit this example. Use log() for extra output.",
    "import * as api from './index.js'",
    "export async function run(log){",
    "  const wait=ms=>new Promise(resolve=>setTimeout(resolve,ms))",
    "  " + setup,
    "  const actual=" + expression,
    "  const expected=" + JSON.stringify(expected),
    "  log('Expected',expected)",
    "  log('Received',actual)",
    "  log(JSON.stringify(actual)===JSON.stringify(expected)?'✓ Example passed':'✗ Try again')",
    "}",
  ].join("\n");
}
export const harness = [
  "import {run} from './example.js'",
  "export default function App(){",
  " const [lines,set]=React.useState([])",
  " React.useEffect(()=>{const log=(...values)=>set(old=>[...old,values.map(v=>typeof v==='string'?v:JSON.stringify(v)).join(' ')]);console.log=log;run(log).catch(e=>log('Error',String(e)))},[])",
  " return <pre style={{whiteSpace:'pre-wrap'}}>{lines.join('\\n')||'Running…'}</pre>",
  "}",
].join("\n");
