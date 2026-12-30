---
title: "React components"
url: "https://erw.one/apps/pmd-demo/demo-lab/pages/react/"
updated: "2026-12-29"
lang: "en"
---

# React components

A `tsx run` cell draws a component, types included.

```tsx run echo
interface Props { name: string; hours: number }

function Day({name, hours}: Props) {
  const [turns, setTurns] = React.useState(1);
  return (
    <p>
      {name} turns {turns === 1 ? "once" : `${turns} times`} in <strong>{(turns * hours).toFixed(1)} hours</strong>.{" "}
      <button onClick={() => setTurns(turns + 1)}>Once more</button>
    </p>
  );
}

display(<>
  <Day name="Jupiter" hours={9.9} />
  <Day name="Mars" hours={24.6} />
</>);
```

The two components count apart from each other.
