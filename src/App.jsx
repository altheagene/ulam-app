import Header from './components/Header.jsx'
import Main from './components/MainContent.jsx'
import { PaintedFilter } from './components/Illustration.jsx'

export default function App() {
  return (
    <>
      <PaintedFilter />
      <Header />
      <Main />
    </>
  )
}
