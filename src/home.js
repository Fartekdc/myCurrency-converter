import React, { useState, useEffect } from 'react';
import './navbar.css';
import CurrencyConverter from './currencyConverter';
import LengthConverter from './lengthConverter';
import WeightConverter from './weightConverter';
import TemperatureConverter from './temperatureConverter';
import TimeConverter from './timeConverter';
import VolumeConverter from './volumeConverter';


const Home = () => {
    const [category, setCategory] = useState('Currency');
    const categories = [
  { label: 'Currency 💰', value: 'Currency' },
  { label: 'Length 📏', value: 'Length' },
  { label: 'Weight ⚖️', value: 'Weight' },
  { label: 'Temperature 🌡️', value: 'Temperature' },
  { label: 'Time ⏰', value: 'Time' },
  { label: 'Volume 🧪', value: 'Volume' },
];
const renderConverter = () => {
  switch (category) {
    case 'Currency':
      return <CurrencyConverter />;
    case 'Length':
      return <LengthConverter />;
    case 'Weight':
      return <WeightConverter />;
    case 'Temperature':
      return <TemperatureConverter />;
    case 'Time':
      return <TimeConverter />;
    case 'Volume':
      return <VolumeConverter />;
    default:
      return null;
  }
};
{renderConverter()};

  const [amount, setAmount] = useState('');
  const [fromCurrency, setFromCurrency] = useState('USD');
  const [toCurrency, setToCurrency] = useState('EUR');
  const [converted, setConverted] = useState('');
  const [error, setError] = useState('');
   const convertCurrency = async () => {
    if (!amount) {
      setError('Enter amount to convert');
      return;
    }
    setError('');
    try {
      const res = await fetch(`https://api.exchangerate-api.com/v4/latest/${fromCurrency}`);
      const data = await res.json();
      const rate = data.rates[toCurrency];
      setConverted((amount * rate).toFixed(2));
    } catch (err) {
      setError('Conversion failed');
    }
  };
  const generateDownloadContent = () =>{
    return `Converted ${amount} ${fromCurrency} to ${converted} ${toCurrency}`;
  };
  const handleDownload = () => {
    const content = generateDownloadContent();
    const blob = new Blob([content], {type: 'text/plain'});
    const url = URL.createObjectURL(blob);
    const a  = document.createElement('a');
    a.href = url;
    a.download = 'conversion_result.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }


    return ( 
        <div className="container-converter">
            <div className="ppl">👩🏻‍🤝‍👩🏻👩🏼‍🤝‍👩🏻👩🏼‍🤝‍🧑🏿👩‍👧👨‍🦰👨‍🦱<p>over 3k+ visit convertly daily</p></div>
            <div className="converter">
                <h1>Universal Converter</h1>
                <p>Convert anything to anything. From currency to measurements, time to <br /> temperature - all in one beautoful place</p>
            </div>
            <div className="converter-container" id='converter-container'>
                <select value={category} onChange={e => setCategory(e.target.value)} className='h2'>
                 {categories.map(cat => (
                 <option key={cat.value} value={cat.value}>{cat.label}</option>
                  ))}
                </select>
                <div className="converter-inputs">
                    <input type="number" placeholder='Enter amount'value={amount} onChange={e => setAmount(e.target.value)}/>
                    <select value={fromCurrency} onChange={e => setFromCurrency(e.target.value)}>
                        <option value="USD">USD</option>
                         <option value="NGN">NGN</option>
                          <option value="EUR">EUR</option>
                           <option value="JPY">JPY</option>
                            <option value="GBP">GBP</option>
                             <option value="AUD">AUD</option>
                              <option value="CAD">CAD</option>
                    </select>
                     <button onClick={convertCurrency}>➡</button>
                     <input type="number" placeholder='Convert amount' value={converted} readOnly/>
                     <select value={toCurrency} onChange={e => setToCurrency(e.target.value)}>
                         <option value="USD">USD</option>
                         <option value="NGN">NGN</option>
                          <option value="EUR">EUR</option>
                           <option value="JPY">JPY</option>
                            <option value="GBP">GBP</option>
                             <option value="AUD">AUD</option>
                              <option value="CAD">CAD</option>
                     </select>
                </div>
                {error && <p className="warning">{error}</p>}
                <button className="download-btn" onClick={handleDownload}>Download Result</button>

            </div>
            <div className="how">
              <h1>How it works</h1>
              <p>Converting units has ever been easier. Follow these simple steps</p>
            </div>
            <div className="main">
              <div id="step-1">
                <div className="child">
                 <button>1</button>
                  <h2>Choose Category</h2>
                </div>
                <div className="pee">
                  <p>select the type of conversion you need from our six categories: <br /> Currency, Length, Weight, Temperature, Volume and Time</p>
                </div>
                <div className="img">
                  <img src="/images/choose.png" alt="" />
                </div>
              </div>

               <div id="step-2">
                <div className="child">
                 <button>2</button>
                  <h2>Enter Value</h2>
                </div>
                <div className="pee">
                  <p>Type the value you want to convert in the input field. The conversion <br /> happens automatically as you type</p>
                </div>
                <div className="img">
                  <img src="/images/enter.png" alt="" />
                </div>
              </div>

               <div id="step-3">
                <div className="child">
                 <button>3</button>
                  <h2>Select Units</h2>
                </div>
                <div className="pee">
                  <p>Choose your source and target unit from the dropdown menus, Use <br /> the swaps button to quickly exchange units.</p>
                </div>
                <div className="img">
                  <img src="/images/select.png" alt="" />
                </div>
              </div>

               <div id="step-4">
                <div className="child">
                  <button>4</button>
                  <h2>Get Results</h2>
                </div>
                <div className="pee">
                  <p>Download and view your converted results instantly and detailed <br /> information displayed in an easy to read format</p>
                </div>
                <div className="img">
                  <img src="/images/download.png" alt="" />
                </div>
              </div>
            </div>
            <div className="know">
              <p>Now that you know how it works, embark on <br /> your conversion journey</p>
              <button className='start-btn' onClick={() => setCategory('Currency')}><a href='#converter-container'>Start Conversion</a> </button>
            </div>
        </div>
     );
}
 
export default Home;