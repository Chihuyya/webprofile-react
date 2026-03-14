import Navbar from "../components/Navbar"
import Footer from "../components/Footer"
import foto from "/foto.webp"

export default function Home(){

const nama = "Tengku Said Khaisan Syahmerza"

return(
<>
<Navbar/>

<section className="hero text-center space-y-4">

<img 
src={foto}
className="w-44 mx-auto rounded-full border-4 border-white mb-6"
/>

<h1 className="text-6xl font-bold">{nama}</h1>

<p className="tagline">
Informatics Student 2ND Year • Web Developer
</p>

</section>

<section className="card">
<h2>About Me</h2>
<p>
Informatics Engineering student focused on coding, with strong interest in software development, editing, and digital design. 
Experienced in building simple web and application projects while improving programming and creative skills.
</p>
</section>

<section className="card">
<h2>Skills on Coding</h2>
<ul className="skill-list">
<li>HTML</li>
<li>JavaScript</li>
<li>Java</li>
<li>MySQL</li>
</ul>
</section>

<section className="card">
<h2>Other Skills</h2>
<ul className="skill-list">
<li>Editing</li>
<li>Graphic Design</li>
<li>Elo Boosting</li>
</ul>
</section>

<Footer/>
</>
)
}