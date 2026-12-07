import { BrowserRouter, Route, Routes } from 'react-router-dom'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { AboutPage, AchievementsPage, ContactPage, ExperiencePage, ProjectDetailPage, ProjectsPage } from './pages/Pages'
import './styles.css'

function AppLayout() {
  return <><Navbar /><Routes><Route path="/" element={<Home />} /><Route path="/about" element={<AboutPage />} /><Route path="/projects" element={<ProjectsPage />} /><Route path="/projects/:slug" element={<ProjectDetailPage />} /><Route path="/experience" element={<ExperiencePage />} /><Route path="/achievements" element={<AchievementsPage />} /><Route path="/contact" element={<ContactPage />} /><Route path="*" element={<Home />} /></Routes><Footer /></>
}

export default function App() {
  return <BrowserRouter><AppLayout /></BrowserRouter>
}
