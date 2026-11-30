/* Local reference catalog. No real-time quotes and no ranking or investment advice. */
export const marketCatalog=Object.freeze([
 {name:'Apple',ticker:'NASDAQ:AAPL',type:'Azioni',market:'NASDAQ'},
 {name:'Microsoft',ticker:'NASDAQ:MSFT',type:'Azioni',market:'NASDAQ'},
 {name:'Alphabet (classe A)',ticker:'NASDAQ:GOOGL',type:'Azioni',market:'NASDAQ'},
 {name:'Amazon',ticker:'NASDAQ:AMZN',type:'Azioni',market:'NASDAQ'},
 {name:'NVIDIA',ticker:'NASDAQ:NVDA',type:'Azioni',market:'NASDAQ'},
 {name:'Enel',ticker:'MIL:ENEL',type:'Azioni',market:'Borsa Italiana'},
 {name:'Intesa Sanpaolo',ticker:'MIL:ISP',type:'Azioni',market:'Borsa Italiana'},
 {name:'Vanguard FTSE All-World UCITS ETF',ticker:'XETR:VWCE',type:'ETF',market:'Xetra'},
 {name:'iShares Core MSCI World UCITS ETF',ticker:'XETR:EUNL',type:'ETF',market:'Xetra'},
 {name:'iShares Core S&P 500 UCITS ETF',ticker:'XETR:SXR8',type:'ETF',market:'Xetra'},
 {name:'iShares Core Global Aggregate Bond UCITS ETF',ticker:'XETR:EUNA',type:'ETF',market:'Xetra'},
 {name:'Oro spot (USD)',ticker:'OANDA:XAUUSD',type:'Materie prime',market:'OANDA'},
 {name:'Argento spot (USD)',ticker:'OANDA:XAGUSD',type:'Materie prime',market:'OANDA'},
 {name:'Bitcoin / USD',ticker:'COINBASE:BTCUSD',type:'Criptovalute',market:'Coinbase'},
 {name:'Ethereum / USD',ticker:'COINBASE:ETHUSD',type:'Criptovalute',market:'Coinbase'},
]);
export function searchCatalog(query='',type=''){let q=String(query).trim().toLowerCase();return marketCatalog.filter(x=>(!type||x.type===type)&&[x.name,x.ticker,x.market].some(v=>v.toLowerCase().includes(q)));}
