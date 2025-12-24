import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import PropsExample from './components/propsExample.jsx';
import EventHandling from './components/EventHandling.jsx';
import StateExample from './components/StateExample.jsx';
import ListExamples from './components/listExamples.jsx';
import TaskManager from './components/TaskManager.jsx';
import UseStateExample from './components/hooks-concepts/useState-Example.jsx';
import UseReducerExample from './components/hooks-concepts/useReducerExample.jsx';
import UseActionStateExample from './components/hooks-concepts/useActionStateExample.jsx';
import UseFormStatusExample from './components/hooks-concepts/useFormStatusExample.jsx';
import UseEffectExample from './components/hooks-concepts/useEffectExample.jsx';
import UseLayoutEffectExample from './components/hooks-concepts/useLayoutEffectExample.jsx';
import UseContextExample from './components/hooks-concepts/useContextExample.jsx';
import UseRefExample from './components/hooks-concepts/useRefExample.jsx';
import UseMemoExample from './components/hooks-concepts/useMemoExample.jsx';
import UseCallbackExample from './components/hooks-concepts/useCallbackExample.jsx';
function App() {
  const [count, setCount] = useState(0)

  return (
    <>
    {/* <PropsExample title="Props Example Component" technology="React" /> */}
    {/* <StateExample /> */}
    {/* <EventHandling />
    <ListExamples/> */}
    {/* <TaskManager /> */}
    <UseStateExample />
    <UseReducerExample />
    <UseActionStateExample/>
    <UseFormStatusExample/>
    <UseEffectExample/>
    <UseLayoutEffectExample/>
    <UseContextExample/>
    <UseRefExample/>
    <UseMemoExample/>
    <UseCallbackExample/>
    </>
  )
}

export default App
