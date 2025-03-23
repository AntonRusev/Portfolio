import { Routes, Route } from 'react-router-dom';

import './App.css';

import ActiveSectionContextProvider from './context/ActiveSectionContext';

import { Nav } from './components/Nav/Nav';
import { Home } from './components/Home/Home';
import { Parallax } from './components/Parallax/Parallax';
import { Info } from './components/Info/Info';

function App() {
    return (
        <>
            <ActiveSectionContextProvider> {/* Context for highlighting the link to the currently active section on the NavBar */}
                <Nav />
                <div className="parallax">
                    <div className='layer parallax-back'>
                        <Parallax />
                    </div>

                    <div className=' layer paralax-base'>
                        <Routes>
                            <Route path='/' element={<Home />} />
                            <Route path='/info' element={<Info />} />
                        </Routes>
                    </div>
                </div>
            </ActiveSectionContextProvider>
        </>
    );
};

export default App;
