import './App.css'
import Navbar from './components/Navbar'
// import Nav from '/'components/Nav'
// import Card from './components/Card'
// import Props from './components/Props'
import { BrowserRouter,Route,Routes } from 'react-router-dom';


function App() {
  
  return (
    <>
      {/* { <App /> } */}
  <Navbar/>
  {/* <Props/>
  <div className='app-container'>
    <Card title="iPhone 16" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://m.media-amazon.com/images/I/712Pyq1hPfL._UF1000,1000_QL80_.jpg"/>
    <Card title="Dove Sampoo" product="Dove Hairfall reducer shampootranslated word. Translate.com Need," price="Rs.206"
    img="https://m.media-amazon.com/images/I/61yD6YdyJBL._UF1000,1000_QL80_.jpg"/>
    <Card title="Airpod" product="TKick Phantom Buds X Neo | 50H Playtime | 10mm Dynamic Bass Boom," price="Rs.1299"
    img="https://static-01.daraz.com.np/p/e1339aa0a78535f612e47762001e33a6.png"/>
    <Card title="Headphones" product="ONIKUMA K20 Professional Wired Gaming Headsets With Microphone &RGB Light" price="Rs.1411"
    img="https://fourtechservices.com/wp-content/uploads/2025/04/ONIKUMA-K19-Professional-Game-Headphone-with-MIC-RGB-LED-Backlight-Wired-Gamer-Headset-Noise-Canceling-ForPCPS4XBOX_1024x1024.webp"/>
    <Card title="Shoes" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://housershoes.com/cdn/shop/files/tommys.jpg?crop=region&crop_height=4000&crop_left=0&crop_top=1000&crop_width=4000&v=1741787900&width=4000"/>
    <Card title="Watch" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://m.media-amazon.com/images/I/81JFYcaawZL._AC_SL1500_.jpg"/>
    <Card title="tshirts" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://i5.walmartimages.com/seo/BILLIONHATS-12-Pack-Plus-Size-Men-s-Cotton-T-Shirt-Bulk-Big-Tall-Short-Sleeve-Lightweight-Premium-Fitted-Classic-Tees-Size-Large_7e01825c-c055-4e8b-a04a-0cf295f5eb84.1a5d6741ae25c118a293db9220d3e144.jpeg"/>
    <Card title="Mini desk fan" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://m.media-amazon.com/images/I/71XuYOythnL.jpg"/>
    <Card title="Vase" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://thenymelrosefamily.com/wp-content/uploads/2024/06/painted-vase-ideas-1-700x1050.jpg"/>
    <Card title="VR Box" product="The iPhone 16 features a redesigned vertical camera module," price="Rs.130,000"
    img="https://www.hdtventertainment.co.uk/wp-content/uploads/2017/03/VR-set-3.png  "/>
    
  </div>  */}
  {/* <Conditional/> */}
  
  <BrowserRouter>
   <Routes>
    <Route path="/" element={<Home/>}>
    </Route>
   </Routes>
  </BrowserRouter>

    
    </>
  )
}

export default App;