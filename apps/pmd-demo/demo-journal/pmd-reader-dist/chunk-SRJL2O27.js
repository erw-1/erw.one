function l(e){let t=e.length;for(;t&&e[t-1]===`
`;)t--;return e.slice(0,t)}function i(e){let t=l(e.replace(/\r\n/g,`
`)),n=2166136261;for(let r=0;r<t.length;r++)n=Math.imul(n^t.charCodeAt(r),16777619);return(n>>>0).toString(16).padStart(8,"0")}export{l as a,i as b};
