<div align="center">

<img width="100%" alt="Signalpost" src="https://capsule-render.vercel.app/api?type=waving&color=0:14233b,100:c4123c&height=220&section=header&text=Signalpost&fontSize=48&fontColor=ffffff&animation=fadeIn&fontAlignY=36&desc=Norwegian%20company%20research%20where%20every%20fact%20has%20a%20source&descSize=17&descAlignY=58"/>

<img alt="Facts you can trace / Official registry first / No silent drops" src="https://readme-typing-svg.demolab.com?font=Fira+Code&size=20&pause=900&color=c4123c&center=true&vCenter=true&width=700&lines=Facts+you+can+trace;Official+registry+first;No+silent+drops"/>

![Python](https://img.shields.io/badge/Python-3776AB?style=for-the-badge&logo=python&logoColor=white) ![Bronnoysund API](https://img.shields.io/badge/Bronnoysund%20API-C4123C?style=for-the-badge&logo=databricks&logoColor=white) ![JSONL](https://img.shields.io/badge/JSONL-334155?style=for-the-badge&logo=json&logoColor=white)

### [🚀 Open the live demo](https://signalpost-showcase.vercel.app)

<a href="https://signalpost-showcase.vercel.app"><img width="92%" alt="Screenshot of the Signalpost web demo" src="docs/showcase/hero.jpg"/></a>

</div>

---

## ✨ What it does

Give it Norwegian organisation numbers and it returns company profiles stamped with where and when each fact was read. The web demo covers the live registry step.

| | Feature | Detail |
|:-:|---|---|
| 🏛️ | **Registry anchored** | Identity comes from the Brønnøysund registry |
| 🧾 | **Evidence kept** | Sources, retrieval times and content hashes |
| 🔁 | **Refresh** | Replays show what changed between runs |

## 🧭 How it works

```mermaid
flowchart LR
  A[Organisation numbers] --> B[Official registry]
  B --> C[Financials, roles, workplaces]
  B --> D[Company website check]
  C --> E[Identity gate]
  D --> E
  E --> F[JSONL with sources]
```



## ⚡ Run it

```bash
git clone https://github.com/rohithsuresh21/BuilderAI-signalpost-Hackathon.git
cd BuilderAI-signalpost-Hackathon
python3 scripts/run_refresh_replay.py \
  --manifest tests/fixtures/refresh-snapshots.json \
  --output out/refresh-demo.json
```

## 🔍 Good to know

- Built on the Signalpost challenge reference agent.
- Registry data: Enhetsregisteret, NLOD licence.
- The web demo code is on the `showcase-v2` branch.

📚 The earlier, longer notes are in [docs/README_original.md](docs/README_original.md).

---

<div align="center">

Built by **[Rohith M S](https://github.com/rohithsuresh21)** · IIT Indore

<img width="100%" alt="" src="https://capsule-render.vercel.app/api?type=waving&color=0:c4123c,100:14233b&height=100&section=footer"/>

</div>
