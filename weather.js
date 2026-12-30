// Pure model and network operations, shared by the UI and regression tests.
export function condition(code, isDay = true) {
  const codes = {0:['Clear sky',isDay?'sun':'moon'],1:['Mostly clear',isDay?'sun':'moon'],2:['Partly cloudy','partly'],3:['Overcast','cloud'],45:['Fog','fog'],48:['Freezing fog','fog'],51:['Light drizzle','rain'],53:['Drizzle','rain'],55:['Heavy drizzle','rain'],56:['Freezing drizzle','rain'],57:['Freezing drizzle','rain'],61:['Light rain','rain'],63:['Rain','rain'],65:['Heavy rain','rain'],66:['Freezing rain','rain'],67:['Heavy freezing rain','rain'],71:['Light snow','snow'],73:['Snow','snow'],75:['Heavy snow','snow'],77:['Snow grains','snow'],80:['Light showers','rain'],81:['Rain showers','rain'],82:['Heavy showers','rain'],85:['Snow showers','snow'],86:['Heavy snow showers','snow'],95:['Thunderstorm','storm'],96:['Thunderstorm with hail','storm'],99:['Severe thunderstorm','storm']};
  return codes[code] || ['Unknown conditions','cloud'];
}
export function temperature(value, unit='C') {return Number.isFinite(value)?Math.round(unit==='F'?value*9/5+32:value):null;}
export function formatTemperature(value, unit='C') {const t=temperature(value,unit);return t===null?'—':t+'°';}
export function locationLabel(location) {return [...new Set([location.name,location.admin1,location.country].filter(Boolean))].join(', ');}
export function dayName(date,index) {if(index===0)return 'Today';return new Intl.DateTimeFormat('en',{weekday:'short',timeZone:'UTC'}).format(new Date(date+'T12:00:00Z'));}
export function timeLabel(date) {if(typeof date!=='string'||!date.includes('T'))return '—';return date.split('T')[1].slice(0,5);}
async function getJSON(url,{signal,fetcher=fetch}={}){const response=await fetcher(url,{signal});if(!response.ok)throw new Error(response.status===429?'Weather service is busy. Please try again in a moment.':'Weather service is temporarily unavailable.');return response.json();}
export async function searchCities(query,{signal,fetcher=fetch}={}) {
  query=query.trim(); if(query.length<2)throw new Error('Enter at least two characters to find a city.');
  const url=new URL('https://geocoding-api.open-meteo.com/v1/search');url.search=new URLSearchParams({name:query,count:'5',language:'en',format:'json'});
  const data=await getJSON(url,{signal,fetcher});return (data.results||[]).filter(x=>Number.isFinite(x.latitude)&&Number.isFinite(x.longitude)&&x.name);
}
export async function getForecast(location,{signal,fetcher=fetch}={}) {
  const url=new URL('https://api.open-meteo.com/v1/forecast');url.search=new URLSearchParams({latitude:String(location.latitude),longitude:String(location.longitude),current:'temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m',daily:'weather_code,temperature_2m_max,temperature_2m_min,sunrise,sunset',timezone:'auto',forecast_days:'5',temperature_unit:'celsius',wind_speed_unit:'kmh'});
  const data=await getJSON(url,{signal,fetcher});if(!data.current||!Number.isFinite(data.current.temperature_2m)||!Array.isArray(data.daily?.time)||!data.daily.time.length)throw new Error('Weather data could not be loaded for this location.');
  return data;
}
