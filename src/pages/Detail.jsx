import Navbar from "../components/Navbar"
import Footer from "../components/Footer"

export default function Detail(){

const current = "Getting back into graphic design after a long hiatus while continuing to improve my Java programming skills and learning more about software development."

return(
<>
<Navbar/>

<section className="container">

<div className="card">
<h2>Education</h2>

<ul className="education-list">
<li>Mandau 8th State Elementary School</li>
<li>State Junior High School 1 Mandau</li>
<li>Mandau 2 Senior High School</li>
<li>Sultan Syarif Kasim State Islamic University of Riau</li>
</ul>

</div>

<div className="card">
<h2>Achievements</h2>

<table>
<tr>
<th>Year</th>
<th>Achievement</th>
</tr>

<tr>
<td>2026</td>
<td>-</td>
</tr>

<tr>
<td>2025</td>
<td>Simple Java Desktop Application</td>
</tr>

<tr>
<td>2024</td>
<td>-</td>
</tr>

<tr>
<td>2023</td>
<td>Top 5 Valorant Tournaments</td>
</tr>

<tr>
<td>2022</td>
<td>4th Place Graphic Design Competition</td>
</tr>

<tr>
<td>2021</td>
<td>Graphic Design Contest Runner-up</td>
</tr>

</table>
</div>

<div className="card">
<h2>Currently Working On</h2>
<p>{current}</p>
</div>

</section>

<Footer/>
</>
)
}