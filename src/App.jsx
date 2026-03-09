import Card from "./components/Card.jsx";

const App = () => {
  
  const jobs = [
  {
    logo: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
    company: "Amazon",
    time: "5 days ago",
    title: "Senior UI/UX Designer",
    type: "Part Time",
    level: "Senior Level",
    salary: "$120/hr",
    location: "Mumbai, India"
  },
  {
    logo: "https://mailmeteor.com/logos/assets/PNG/Microsoft_Logo_512px.png",
    company: "Microsoft",
    time: "2 days ago",
    title: "Frontend Developer",
    type: "Full Time",
    level: "Mid Level",
    salary: "$100/hr",
    location: "Bangalore, India"
  },
  {
    logo: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c1/Google_%22G%22_logo.svg/3840px-Google_%22G%22_logo.svg.png",
    company: "Google",
    time: "1 day ago",
    title: "React Developer",
    type: "Full Time",
    level: "Junior Level",
    salary: "$110/hr",
    location: "Hyderabad, India"
  },
  {
    logo: "https://thumbs.dreamstime.com/b/amazon-logo-editorial-illustrative-white-background-eps-download-vector-jpeg-banner-ai-amazon-logo-editorial-illustrative-208329107.jpg",
    company: "Amazon",
    time: "3 days ago",
    title: "Product Designer",
    type: "Part Time",
    level: "Mid Level",
    salary: "$95/hr",
    location: "Delhi, India"
  },
  {
    logo: "https://www.freeiconspng.com/thumbs/apple-logo-icon/apple-icon-27.png",
    company: "Apple",
    time: "4 days ago",
    title: "UI Designer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$130/hr",
    location: "Pune, India"
  },
  {
    logo: "https://platform.theverge.com/wp-content/uploads/sites/2/chorus/uploads/chorus_asset/file/15844974/netflixlogo.0.0.1466448626.png?quality=90&strip=all&crop=1.2535702951444%2C0%2C97.492859409711%2C100&w=2400",
    company: "Netflix",
    time: "6 days ago",
    title: "Frontend Engineer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$140/hr",
    location: "Chennai, India"
  },
  {
    logo: "https://substackcdn.com/image/fetch/$s_!1XDp!,f_auto,q_auto:good,fl_progressive:steep/https%3A%2F%2Fsubstack-post-media.s3.amazonaws.com%2Fpublic%2Fimages%2Fb162f2d8-7878-4f8c-9b3f-6184293024dc_1000x1000.jpeg",
    company: "IBM",
    time: "2 days ago",
    title: "Web Developer",
    type: "Part Time",
    level: "Junior Level",
    salary: "$80/hr",
    location: "Kolkata, India"
  },
  {
    logo: "https://www.logo.wine/a/logo/Tesla%2C_Inc./Tesla%2C_Inc.-Logomark-Black-Logo.wine.svg",
    company: "Tesla",
    time: "7 days ago",
    title: "UI Engineer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$150/hr",
    location: "Remote"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/previews/020/975/545/non_2x/samsung-logo-samsung-icon-transparent-free-png.png",
    company: "Samsung",
    time: "3 days ago",
    title: "UX Researcher",
    type: "Full Time",
    level: "Mid Level",
    salary: "$105/hr",
    location: "Noida, India"
  },
  {
    logo: "https://static.vecteezy.com/system/resources/thumbnails/004/201/564/small/meta-social-network-emblem-blue-stylish-letter-m-or-mobius-band-vector.jpg",
    company: "Meta",
    time: "1 week ago",
    title: "React UI Developer",
    type: "Full Time",
    level: "Senior Level",
    salary: "$135/hr",
    location: "Gurgaon, India"
  }
];

console.log(jobs)

  return (
    <div className="parent">
      {jobs.map((function(elem, idx){
        console.log(idx)
        return <div key={idx}>
          <Card company={elem.company} logo={elem.logo} time={elem.time} title={elem.title} type={elem.type} level={elem.level} salary={elem.salary} location ={elem.location}  />
        </div>
      }))}
    </div>
  );
};

export default App;
