import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Landing from './components/Landing'
import Skills from './components/Skills'
import './App.css'
import Description from './components/Description'
import Projects from './components/Projects'
import Quote from './components/Quote'
import ContactFormAlt from './components/ContactFormAlt'
import Footer from './components/Footer'
import Nav from './components/Nav'
import BlogList from './components/blog/BlogList'
import BlogPost from './components/blog/BlogPost'

function Home() {
  return (
    <>
        <Landing />
        <Skills />
        <Description />
        <Quote />
        <Projects />
        <div className='flex flex-col lg:flex-row gap-6 mb-10 px-5'>
            <ContactFormAlt />
        </div>
    </>
  )
}

function App() {
  return (
    <BrowserRouter>
        <Nav />
        <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/blog" element={<BlogList />} />
            <Route path="/blog/:slug" element={<BlogPost />} />
        </Routes>
        <Footer />
    </BrowserRouter>
  )
}

export default App
