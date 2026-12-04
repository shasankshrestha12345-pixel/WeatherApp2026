export default function About() {
  return (
    <main style={{ padding: "30px 20px", textAlign: "center" }}>
      <h1>About This Application</h1>
      <p>
        This is a responsive, client-side multi-page weather application. It
        shows live temperature, humidity and weather conditions for several
        cities.
      </p>

      <h2>Build Stack</h2>
      <ul style={{ display: "inline-block", textAlign: "left", lineHeight: 1.8 }}>
        <li>React 19 for building the user interface</li>
        <li>Vite for fast development and bundling</li>
        <li>React Router for client-side navigation between pages</li>
        <li>Axios for asynchronous requests to the REST API</li>
        <li>OpenWeatherMap API as the third-party weather data source</li>
        <li>Browser Local Storage for saving user preferences</li>
      </ul>
    </main>
  );
}