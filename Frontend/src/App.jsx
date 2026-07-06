import Home from './app/url/pages/Home.jsx';
import { UrlProvider } from './app/url/url.context.jsx';

const App = () => {
  return (
    <UrlProvider>
      <Home />
    </UrlProvider>
  )
}

export default App