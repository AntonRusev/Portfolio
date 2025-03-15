import { Routes, Route } from 'react-router-dom';

import './App.css';

import ActiveSectionContextProvider from './context/ActiveSectionContext';

import { Nav } from './components/Nav/Nav';
import { Home } from './components/Home/Home';
import { Background } from './components/Background/Background';
import { Calculator } from './components/Calculator/Calculator';
import { Choreminder } from './components/Choreminder/Choreminder';
import { Info } from './components/Info/Info';
import { Nfts } from './components/Nfts/Nfts';
import { Trivial } from './components/Trivial/Trivial';


function App() {
    return (
        <>
            <ActiveSectionContextProvider> {/* Context for highlighting the link to the currently active section on the NavBar */}
                <Nav />
                <div className="parallax">
                    <div className='layer parallax-back'>
                        <Background />
                    </div>

                    <div className=' layer paralax-base'>
                        <Routes>
                            <Route path='/' element={<Home />} />
                            <Route path='/info' element={<Info />} />
                            <Route path='/calculator' element={<Calculator />} />
                            <Route path='/choreminder' element={<Choreminder />} />
                            <Route path='/nfts' element={<Nfts />} />
                            <Route path='/trivial' element={<Trivial />} />
                        </Routes>
                    </div>
                </div>
            </ActiveSectionContextProvider>
        </>
    );
};

export default App;
