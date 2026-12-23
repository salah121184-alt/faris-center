var q=new URLSearchParams(location.search);if(!(Date.now()-(Number(q.get('v'))||0)<60000)){q.set('v',Date.now());location.replace(location.pathname+'?'+q+location.hash)}
