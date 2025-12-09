import React from 'react'
import Navbar from './Components/Navbar'
import Home from './Pages/Home'
import Product from './Pages/Product'
import About from './Pages/About'
//import Contact from './Pages/Contact'
import { Route, createBrowserRouter, createRoutesFromElements, RouterProvider } from 'react-router-dom'
import RootLayout from './Layout/RootLayout'
import ContactLayout from './Layout/contactLayout'
import ContactInfo from './Components/ContactInfo'
import ContactForm from './components/ContactForm'
import NotFound from './Components/NotFound'
import JobsLayout from './Layout/JobsLayout'
import Jobs, { JobsLoader } from './Pages/Jobs'
import JobDetails, { JobDetailsLoader } from './Components/JobDetails'
import Error from './Components/Error'
const App = () => {

  const router = createBrowserRouter(
    createRoutesFromElements(
      <Route path='/' element={<RootLayout />}>
        <Route index element={<Home />} />
        <Route path='product' element={<Product />} />
        <Route path='about' element={<About />} />
        <Route path='contact' element={<ContactLayout />} >
          <Route path='info' element={<ContactInfo />}/>
          <Route path='form' element={<ContactForm />}/>
        </Route>
        <Route path='jobs' element={<JobsLayout />} errorElement={<Error/>}>
          <Route index element={<Jobs/>} loader={JobsLoader}/>
          <Route path=':id' element={<JobDetails />} loader={JobDetailsLoader} />
        </Route>
        <Route path='*' element={<NotFound />} />
      </Route>
    )
  )

  return (
    <RouterProvider router={router}>

    </RouterProvider>
  )
}

export default App
