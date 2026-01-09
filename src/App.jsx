import React from 'react';
import Card from './assets/components/Card.jsx';


const App = () => {

  const jobOpenings = [
 
  {
    "company": "Amazon",
    "job_title": "Product Designer",
    "employment_type": "Full Time",
    "level": "Mid Level",
    "location": "New York",
    "salary": "$95/h",
    "posted": "3 Days Ago",
    "description": "Amazon is hiring a Product Designer to design scalable and user-friendly digital products while collaborating with cross-functional teams.",
    "logo": "https://search.brave.com/images?q=amazon+logo&context=W3sic3JjIjoiaHR0cHM6Ly9jb21wYW55bG9nb3Mub3JnL3dwLWNvbnRlbnQvdXBsb2Fkcy8yMDI0LzEwL0FtYXpvbi0yMDI1LTMwMHgxNTEucG5nIiwidGV4dCI6IkFtYXpvbiBMb2dvIDIwMjUgT253YXJkcyIsInBhZ2VfdXJsIjoiaHR0cHM6Ly9jb21wYW55bG9nb3Mub3JnL2FtYXpvbi1sb2dvLyJ9XQ%3D%3D&sig=8b7a273eced5f81b6229586d403675e463f03986ef3c3e39a960bbe785696100&nonce=d7c1ebaba28495300a88132d56e7ee51"
  },
  {
    "company": "Microsoft",
    "job_title": "UX Researcher",
    "employment_type": "Full Time",
    "level": "Senior Level",
    "location": "Seattle",
    "salary": "$110/h",
    "posted": "2 Days Ago",
    "description": "Microsoft is looking for a Senior UX Researcher to lead user research initiatives and translate insights into product improvements.",
    "logo": "https://imgs.search.brave.com/VEl3aMS074IZQQkN2i77qZvWyDRkzm3riKRj0GW7tCI/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjAv/MTkwLzU5OC9zbWFs/bC9taWNyb3NvZnQt/bG9nby1taWNyb3Nv/ZnQtaWNvbi1mcmVl/LWZyZWUtdmVjdG9y/LmpwZw"
  },
  {
    "company": "Meta",
    "job_title": "UI Designer",
    "employment_type": "Contract",
    "level": "Mid Level",
    "location": "Remote",
    "salary": "$85/h",
    "posted": "1 Day Ago",
    "description": "Meta is seeking a UI Designer to create visually engaging interfaces for web and mobile platforms.",
    "logo": "https://imgs.search.brave.com/Z3dK0FGR-slM1PhVb81cPN2ad8wtipBh62Z76_innC4/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9jZG4u/cG5nZ2FsbGVyeS5j/b20vd3AtY29udGVu/dC91cGxvYWRzL21l/dGEtbG9nby0wNC5w/bmc"
  },
  {
    "company": "Netflix",
    "job_title": "Senior Product Designer",
    "employment_type": "Full Time",
    "level": "Senior Level",
    "location": "Los Angeles",
    "salary": "$125/h",
    "posted": "6 Days Ago",
    "description": "Netflix is hiring a Senior Product Designer to lead design strategy for consumer-facing streaming products.",
    "logo": "https://imgs.search.brave.com/AMx_c4tNho27N-37p9tddtla2auqEAkiLa3P9uqpqxo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMjAv/MTkwLzYwNi9zbWFs/bC9uZXRmbGl4LWxv/Z28tbmV0ZmxpeC1p/Y29uLWZyZWUtZnJl/ZS12ZWN0b3IuanBn"
  },
  {
    "company": "Apple",
    "job_title": "Interaction Designer",
    "employment_type": "Full Time",
    "level": "Senior Level",
    "location": "Cupertino",
    "salary": "$130/h",
    "posted": "4 Days Ago",
    "description": "Apple is seeking an Interaction Designer to craft intuitive user interactions across its ecosystem.",
    "logo": "https://imgs.search.brave.com/6z7h7MZPQ-6enjL01QY0A3bw2yVS37Akdf5rnqcETbo/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9zdGF0/aWMudmVjdGVlenku/Y29tL3N5c3RlbS9y/ZXNvdXJjZXMvdGh1/bWJuYWlscy8wMTkv/NzY2LzIwNi9zbWFs/bC9hcHBsZS1sb2dv/LWFwcGxlLWljb24t/dHJhbnNwYXJlbnQt/ZnJlZS1wbmcucG5n"
  },
  {
    "company": "Adobe",
    "job_title": "Visual Designer",
    "employment_type": "Part Time",
    "level": "Mid Level",
    "location": "San Jose",
    "salary": "$70/h",
    "posted": "5 Days Ago",
    "description": "Adobe is looking for a Visual Designer to enhance branding and digital visuals across creative products.",
    "logo": "https://imgs.search.brave.com/26ahKGn5zFKUZ6qMkuUy4d_pJ_aFZyNTJgHUTj1nZsA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjAv/MDYvQWRvYmUtTG9n/by0xOTkzLTIwMTQt/NzAweDM5NC5wbmc"
  },
  {
    "company": "Spotify",
    "job_title": "UX Designer",
    "employment_type": "Full Time",
    "level": "Mid Level",
    "location": "Stockholm",
    "salary": "$90/h",
    "posted": "2 Days Ago",
    "description": "Spotify is hiring a UX Designer to improve listening experiences through user-centered design.",
    "logo": "https://imgs.search.brave.com/e7rVGxZQNeyfir2G5X0e17r-QqIk_qv0ULvHcud6PAc/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9pbWFn/ZXMuc2Vla2xvZ28u/Y29tL2xvZ28tcG5n/LzMxLzIvc3BvdGlm/eS1sb2dvLXBuZ19z/ZWVrbG9nby0zMTU5/MjkucG5n"
  },
  {
    "company": "Airbnb",
    "job_title": "Design Lead",
    "employment_type": "Full Time",
    "level": "Senior Level",
    "location": "San Francisco",
    "salary": "$140/h",
    "posted": "7 Days Ago",
    "description": "Airbnb is seeking a Design Lead to oversee product design and mentor design teams.",
    "logo": "https://imgs.search.brave.com/4KbXZENT7jtzU6OXRgbq30T4-JTt83xoYyxVMtixORA/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly9sb2dv/cy13b3JsZC5uZXQv/d3AtY29udGVudC91/cGxvYWRzLzIwMjAv/MDcvQWlyYm5iLVN5/bWJvbC03MDB4Mzk0/LmpwZw"
  },
  {
    "company": "Tesla",
    "job_title": "UX Engineer",
    "employment_type": "Full Time",
    "level": "Mid Level",
    "location": "Austin",
    "salary": "$105/h",
    "posted": "3 Days Ago",
    "description": "Tesla is hiring a UX Engineer to bridge design and development for next-generation vehicle interfaces.",
    "logo": "https://imgs.search.brave.com/A0sjjjAkXq7KIBPwcB37k8PiNo0JA7e0H2H-ZcKUo6w/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93YWxs/cGFwZXJhY2Nlc3Mu/Y29tL2Z1bGwvODQ2/NTc5LmpwZw"
  },
  {
    "company": "Shopify",
    "job_title": "Senior UI Designer",
    "employment_type": "Remote",
    "level": "Senior Level",
    "location": "Remote",
    "salary": "$115/h",
    "posted": "1 Day Ago",
    "description": "Shopify is looking for a Senior UI Designer to design clean and scalable interfaces for e-commerce tools.",
    "logo": "https://imgs.search.brave.com/IkjU2IAwCW7AeTQXk1iUvtUxqQKaszTVD7fK10R9lu0/rs:fit:500:0:1:0/g:ce/aHR0cHM6Ly93d3cu/cG5nYWxsLmNvbS93/cC1jb250ZW50L3Vw/bG9hZHMvMTMvU2hv/cGlmeS1Mb2dvLVBO/Ry1JbWFnZS5wbmc"
  }
]


  return (
 <div className='parent'>
  {jobOpenings.map(function(elem){
    return <Card company={elem.company} job_title={elem.job_title} employment_type={elem.employment_type} level={elem.level} location={elem.location} salary={elem.salary} posted={elem.posted} />
  })}

  </div>
  )
}

export default App