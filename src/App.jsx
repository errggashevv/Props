import './App.css'
import Footer from './components/Footer'
import Main from './components/Main'

function App() {

  let data = [
    {
      id: 1,
      img: "./foto1.png",
      name: "Emily Johnson",
      occupation: "Product Manager",
      work: "Product Development"
    },
        {
      id: 2,
      img: "./foto2.png",
      name: "Arjun Patel",
      occupation: "Software Engineer",
      work: "Technology"
    },
        {
      id: 3,
      img: "./foto3.png",
      name: "Carlos Hernández",
      occupation: "UI Designer",
      work: "Design"
    },
        {
      id: 4,
      img: "./foto4.png",
      name: "Amina Idris",
      occupation: "Marketing Specialist",
      work: "Marketing"
    },
        {
      id: 5,
      img: "./foto5.png",
      name: "Takumi Sato",
      occupation: "HR Specialist",
      work: "Human Resources"
    },
        {
      id: 6,
      img: "./foto6.png",
      name: "Chen Wei",
      occupation: "Data Analyst",
      work: "Data Science"
    },
        {
      id: 7,
      img: "./foto7.png",
      name: "Emma Dubois",
      occupation: "Sales Manager",
      work: "Sales"
    },
        {
      id: 8,
      img: "./foto8.png",
      name: "Igor Sokolov",
      occupation: "Quality Assurance",
      work: "Quality Control"
    }
  ]

  return (
    <>

    
      <h1 className='hhhh'>User Card</h1>

    <Main data={data} />

    <Footer></Footer>



    </>
  )
}

export default App
