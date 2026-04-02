import NavBar from '../../components/NavBar/NavBar.jsx'
import './landingpage.css'
import { Link } from 'react-router-dom'

export default function LandingPage() {
    return (
        <>
            <div className="page">
                <NavBar />

                <h1>Landing Page Test</h1>
            </div>
        </>
    )
}