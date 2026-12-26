
import { useEffect, useState } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [apiStatus, setApiStatus] = useState('Checking...');
  const [message, setMessage] = useState('');

  useEffect(() => {
    axios.get('/api')
      .then(res => {
        setApiStatus('Healthy');
        setMessage(res.data.message);
      })
      .catch(() => {
        setApiStatus('Unavailable');
        setMessage('Backend connection failed');
      });
  }, []);

  const services = [
    { name: 'Frontend', status: 'Running', detail: 'React + Nginx' },
    { name: 'Backend API', status: apiStatus, detail: 'Express.js' },
    { name: 'MongoDB', status: 'Running', detail: 'Kubernetes Pod' },
    { name: 'Kubernetes', status: 'Running', detail: 'Kind Cluster' }
  ];

  return (
    <div className="dashboard">
      <aside className="sidebar">
        <h2>DevOps<span>Panel</span></h2>
        <p>OVERVIEW</p>
        <div className="active">Dashboard</div>
        <div>Services</div>
        <div>Infrastructure</div>
        <div>Monitoring</div>
      </aside>

      <main className="main">
        <header>
          <div>
            <h1>Infrastructure Dashboard</h1>
            <p>Monitor your application and services</p>
          </div>
          <span className="online">● System Overview</span>
        </header>

        <section className="cards">
          {services.map(service => (
            <article className="card" key={service.name}>
              <p>{service.name}</p>
              <h2>{service.status}</h2>
              <small>{service.detail}</small>
            </article>
          ))}
        </section>

        <section className="panel">
          <h2>Backend API Health</h2>
          <p>Response: {message || 'Waiting for API...'}</p>
          <span className={apiStatus === 'Healthy' ? 'healthy' : 'failed'}>
            ● {apiStatus}
          </span>
        </section>

        <footer>
          DevOps Monitoring Project | Powered by Kubernetes
        </footer>
      </main>
    </div>
  );
}

export default App;
