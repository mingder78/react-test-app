import { ThemeProvider  } from '@yourorg/my-react-lib'

function Consumer() {
 return (
    <div>
      <span data-testid="theme">theme</span>
     
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <Consumer />
    </ThemeProvider>
  )
}

export default App
