import React, { useEffect, useState } from 'react';
import { BrowserRouter as Router, Route, Routes, useLocation } from 'react-router-dom';
import { Link } from 'react-router-dom';
import Login from "./sections/Login";
import Performance from "./sections/Performance";
import Homepage from "./sections/Homepage";
import AdminPage from "./sections/AdminPage";
import { Navbar } from './components/Navbar'; // Import as a named import
import config from '../config.js';


const App = () => {
  const vmIpAddress = config.vmIpAddress;
  const [serverUrl, setServerUrl] = useState(`http://${vmIpAddress}:5000`); //10.10.1.38:5000 has to be changed to the VM's ip address(localhost won't work)
  const [returnData, setReturnData] = useState(['hiii there']);
  const [returnData2, setReturnData2] = useState([]);
  const [DailyMileage, setDailyMileage] = useState([]);
  const [MonthlyMileage, setMonthlyMileage] = useState([]);
  const [TotalMileage, setTotalMileage] = useState([]);
  const [Dataurl, setDataurl] = useState('/api');
  const [username, setUsername] = useState(localStorage.getItem('username') || ''); // Check local storage

  const getData = async (Data) => {
    const newData = await fetch(Data, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json'
      }
    }).then(res => res.json());
    {/*console.log(newData);*/}
    setReturnData(newData);
  };

  const getData2 = async (Data2) => {
    const newData2 = await fetch(Data2, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    }).then(res => res.json());
    {/*console.log(newData2);*/}
    setReturnData2(newData2);
  };

const getDailyMileage = async (Data) => {
  const response = await fetch(Data, {
    method: 'GET',
    headers: {
      'Accept': 'application/json'
    }
  });

  const DailyMileage = await response.json();
  //console.log("Raw Response: ", response);
  //console.log("DailyMileage start: ", DailyMileage);

  // Add one day to each Entry_Date
  const adjustedMileage = DailyMileage.map(item => ({
    ...item,
    Entry_Date: new Date(new Date(item.Entry_Date).getTime() + 24 * 60 * 60 * 1000).toISOString()
  }));
  //console.log("adjusted Daily Mileage:", adjustedMileage); 
  setDailyMileage(adjustedMileage);
};

  const getMonthlyMileage = async (Data) => {
    const MonthlyMileage = await fetch(Data, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    }).then(res => res.json());
    {/*console.log("MonthlyMileage", MonthlyMileage);*/}
    setMonthlyMileage(MonthlyMileage);
  };

  const getTotalMileage = async (Data) => {
    const TotalMileage = await fetch(Data, {
      method: 'GET',
      headers: {
        'Accept': 'application/json'
      }
    }).then(res => res.json());
    {/*.log("TotalMileage", TotalMileage);*/}
    setTotalMileage(TotalMileage);
  };

  useEffect(() => {
    getData(String(serverUrl + Dataurl));
  }, [serverUrl, Dataurl]);

  useEffect(() => {
    getData2(serverUrl + '/students');
  }, []);

  useEffect(() => {
    {/*console.log('useEffect is running for DailyMileage');*/}
    getDailyMileage(`${serverUrl}/mileage/daily`);
    {/*console.log(DailyMileage);*/}
  }, []);

  useEffect(() => {
    {/*console.log('useEffect is running for MonthlyMileage');*/}
    getMonthlyMileage(`${serverUrl}/mileage/monthly`);
    {/*console.log(MonthlyMileage);*/}
  }, []);

  useEffect(() => {
    {/*console.log('useEffect is running for TotalMileage');*/}
    getTotalMileage(`${serverUrl}/mileage/total`);
    {/*console.log(TotalMileage);*/}
  }, []);

  return (
    <Router>
  <main className="relative">
    <ConditionalNavbar username={username} setUsername={setUsername} />
    <div className="App">
      <button onClick={() => { setDataurl('/quit'); getData(String(serverUrl + Dataurl)); }}>
        {/*Click*/}
      </button>
      {/*returnData.message*/} {/*for testing purpose displays api call*/}
    </div>
    <div className="App2">
      {/*returnData2.length*/} {/* for testing purpose usernumber */}
    </div>
    <Routes>
      <Route path='/' element={<Login setUsername={setUsername} username={username} returnData2={returnData2} />} />
      <Route path='/homepage' element={<Homepage username={username} DailyMileage={DailyMileage} MonthlyMileage={MonthlyMileage} TotalMileage={TotalMileage} returnData2={returnData2} />} />
      <Route path='/homepage/performance' element={<Performance username={username} returnData2={returnData2} />} />
      
      {/* Conditionally add the admin page route */}
      {username === "admin" && (
        <Route path='/admin' element={<AdminPage />} />
      )}
    </Routes>
  </main>
</Router>
  );
};

const ConditionalNavbar = ({ username, setUsername }) => {
  const location = useLocation();
  const showNavbar = location.pathname !== '/'; // Hide Navbar on the login page
  return showNavbar ? <Navbar username={username} setUsername={setUsername} /> : null;
};

export default App;
