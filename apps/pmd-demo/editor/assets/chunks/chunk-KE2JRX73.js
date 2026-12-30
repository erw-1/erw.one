import{oh as e}from"./chunk-H2SK5LAS.js";var c=4,p=80,t=o=>`## ${e(o)}`,s=(o,a="")=>`**${e(o)}:** ${a}`,i=(...o)=>["# {{page.title}}",...o].join(`

`),m=()=>[{name:e("Daily note"),title:"{{today}}",tags:e("daily"),presentation:"",body:i(t("Plan"),"- ",t("Notes"),t("Done"),"- [ ] ")},{name:e("Meeting notes"),title:`${e("Meeting")} {{today}}`,tags:e("meetings"),presentation:"",body:i(`${s("Date","{{today}}")}  
${s("People")}`,t("Agenda"),"1. ",t("Decisions"),t("Actions"),"- [ ] ")},{name:e("Decision record"),title:e("Decision"),tags:e("decisions"),presentation:"",body:i(s("Status",`${e("proposed")}, {{today}}`),t("Context"),t("Decision"),t("Consequences"))},{name:e("Person"),title:e("New person"),tags:e("people"),presentation:"",body:i(`${s("Role")}
${s("Contact")}`,t("About"),t("Notes"))},{name:e("API endpoint"),title:"GET /resource",tags:"api",presentation:"",body:i(e("What it does."),t("Request"),"```http\nGET /resource HTTP/1.1\n```",t("Response"),"```json\n{}\n```",t("Errors"),`| ${e("Code")} | ${e("Meaning")} |
| --- | --- |
| 404 | ${e("Not found")} |`)}];function g({body:o=""}){let a=o.split(`
`).map(n=>n.trim()),r=a.filter(n=>/^##\s+\S/.test(n)).map(n=>n.replace(/^##\s+/,""));return r.length?r.slice(0,c).join(" | "):(a.find(n=>n&&!/^#\s/.test(n))??"").slice(0,p)}export{m as a,g as b};
