const FAQ = () => (
    <div className="mt-28 mb-16 px-10">
        <h1 className="text-4xl">Frequently asked questions</h1>
        <h2 className="text-xl mt-8">Which businesses are supported?</h2>
        <p>The current location selection flow supports restaurants in the listed Mumbai areas.</p>
        <h2 className="text-xl mt-8">What is needed to fetch results?</h2>
        <p>A compatible location-analysis backend and configured Google Maps access are required. See the repository README for setup and current limitations.</p>
        <h2 className="text-xl mt-8">What does review analysis show?</h2>
        <p>The interface displays aspect sentiment, common review terms, and popularity data when returned by the backend.</p>
    </div>
);
export default FAQ;
