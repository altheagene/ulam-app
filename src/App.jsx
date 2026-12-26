import Header from './components/Header.jsx'
import Main from './components/MainContent.jsx'
import Opening from './components/Opening.jsx'
import { PaintedFilter } from './components/Illustration.jsx'

export default function App() {
  return (
    <>
      <PaintedFilter />
      <Opening />
      <Header />
      <Main />
    </>
  )
}
