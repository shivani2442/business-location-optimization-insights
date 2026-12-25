import '../../stylesheets/about.css';
const About = () => (
    <div className="mt-28 mb-16 px-10">
        <h1 className="text-4xl text-center">Business Location Optimization Insights</h1>
        <p className="mt-8">A personal project exploring restaurant site selection through nearby venues, competition, maps, and review sentiment.</p>
        <p className="mt-4">Choose a restaurant category and candidate areas in Mumbai, then explore the location results and review analysis returned by the configured backend.</p>
        <p className="mt-4">The Python analysis scripts collect nearby restaurant details and calculate aspect sentiment and frequently used review terms.</p>
    </div>
);
export default About;
