import Navbar from "./Navbar.jsx";
import Background from "./Background.jsx";

export default function Layout({ children, navVariant}) {
    return (
    <>
        <Background/>
        <Navbar variant={navVariant}/>

        <main style={{
            position: 'relative',
            zIndex: 10,
            minHeight: '100vh',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: '2rem'
        }}>
            <div>
                {children}
            </div>
        </main>
    </>
    )
}