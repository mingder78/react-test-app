import { ThemeProvider, MyThingProvider  } from '@yourorg/my-react-lib'
import { Counter } from './components/Counter'

function Consumer() {
 return (
    <div>
      <span data-testid="theme">theme</span>
    </div>
  );
}

function App() {
  return (
    <MyThingProvider>
    <ThemeProvider>
      <Consumer />
      <Counter />
    </ThemeProvider>
    </MyThingProvider>
  )
}

export default App
